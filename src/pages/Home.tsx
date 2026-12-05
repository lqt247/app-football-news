import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchFootballNews } from "../services/rssAPI";
import { useArticleImage } from "../hooks/useArticleImage";
import type { NewsItem } from "../types/news";
import { NEWS as FALLBACK_NEWS } from "../data/new";
import NewsCard from "../components/NewsCard";
import SideBar from "../components/SideBar";
import CategorySection from "../components/CategorySection";
import { CATEGORIES } from "../data/categories";
import type { Category } from "../data/categories";

const STEP = 4; // 4 bai viet

// moi khoi tin theo danh muc gom danh muc va vai bai viet
interface SectionData {
  category: Category;
  items: NewsItem[];
}

export default function Home() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isFallback, setIsFallback] = useState<boolean>(false);
  const [count, setCount] = useState<number>(STEP);
  const [sections, setSections] = useState<SectionData[]>([]);

  // Tải danh sách news từ RSS (bongda.vn) kèm fallback an toàn
  useEffect(() => {
    let cancelled = false;

    const loadData = async () => {
      try {
        const data = await fetchFootballNews();
        if (cancelled) return;

        if (data && data.length > 0) {
          setNews(data);
          setIsFallback(false);
        } else {
          setNews(FALLBACK_NEWS);
          setIsFallback(true);
        }
      } catch (error) {
        if (cancelled) return;
        console.error("Lỗi tải RSS trang chủ:", error);
        setNews(FALLBACK_NEWS);
        setIsFallback(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  // lay tin cua 2 danh muc dau tien
  useEffect(() => {
    const loadSections = async () => {
      const picked = CATEGORIES.slice(0, 2);
      const list: SectionData[] = [];
      for (let i = 0; i < picked.length; i++) {
        const data = await fetchFootballNews(picked[i].feed);
        list.push({ category: picked[i], items: data.slice(0, 4) });
      }
      setSections(list);
    };

    loadSections();
  }, []);

  // Ảnh đại diện cho bài tiêu điểm (Hero)
  const dynamicHeroImage = useArticleImage(news[0]?.link);
  const heroImage = dynamicHeroImage || news[0]?.thumbnail;

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Đang tải tin tức...</span>
        </div>
      </div>
    );
  }

  if (news.length === 0) {
    return (
      <div className="container py-5 text-center">
        <p className="text-muted">Không thể tải dữ liệu bóng đá vào lúc này.</p>
      </div>
    );
  }

  const hero = news[0];
  const grid = news.slice(1, 1 + count); // Lưới bài viết tăng dần khi bấm "Xem thêm"
  const side = news.slice(0, 8);         // Cột bên phải: 8 bài đọc nhiều nhất
  const hasMore = 1 + count < news.length;

  return (
    <div className="container py-4">
      {isFallback && (
        <div className="alert alert-warning d-flex align-items-center justify-content-between py-2 px-3 small mb-3 rounded-3" role="alert">
          <div>
            <i className="bi bi-wifi-off me-2" />
            Không kết nối được nguồn RSS trực tiếp — đang hiển thị dữ liệu mẫu nội bộ.
          </div>
          <Link to="/tin-tuc" className="fw-semibold text-decoration-none">
            Trang tin tức <i className="bi bi-arrow-right" />
          </Link>
        </div>
      )}

      <div className="row g-4">
        {/* Cột bên trái: Tin tiêu điểm & lưới bài viết */}
        <div className="col-lg-8">
          {/* Bài mới nhất */}
          <div className="news-card card shadow-sm border-0 overflow-hidden mb-4 rounded-3">
            <div className="ratio ratio-21x9 bg-success-subtle">
              {heroImage ? (
                <img src={heroImage} alt={hero.title} className="object-fit-cover w-100 h-100" />
              ) : (
                <div className="d-flex align-items-center justify-content-center text-success opacity-50">
                  <i className="bi bi-newspaper fs-1" />
                </div>
              )}
            </div>
            <div className="card-body p-4">
              <div className="mb-2 text-danger fw-bold small">
                <i className="bi bi-lightning-fill me-1" />
                MỚI NHẤT
              </div>
              <h1 className="h2 fw-bold mb-2">
                <Link
                  to={`/tin-tuc/${hero.id}`}
                  state={{ article: hero }}
                  className="text-decoration-none text-dark hover-link"
                >
                  {hero.title}
                </Link>
              </h1>
              <p className="text-secondary mb-2">{hero.description}</p>
              <small className="text-secondary">
                {hero.author || "Tổng hợp"} · {new Date(hero.pubDate).toLocaleDateString("vi-VN")}
              </small>
            </div>
          </div>

          {/* Lưới bài viết */}
          <div className="row row-cols-1 row-cols-sm-2 g-4">
            {grid.map((n) => (
              <div className="col" key={n.id}>
                <NewsCard item={n} />
              </div>
            ))}
          </div>

          {/* Xem thêm */}
          {hasMore && (
            <div className="text-center mt-4">
              <button
                className="btn btn-outline-success mb-4 border-2 mt-2 px-4 fw-semibold"
                onClick={() => setCount(count + STEP)}
              >
                Xem thêm tin tức
              </button>
            </div>
          )}
        </div>

        {/* Cột bên phải: SideBar dùng chung */}
        <aside className="col-lg-4">
          <SideBar articles={side} />
        </aside>
      </div>

      {/* Tin theo danh mục */}
      {sections.map((s) => (
        <CategorySection
          key={s.category.id}
          title={s.category.name}
          id={s.category.id}
          items={s.items}
        />
      ))}
    </div>
  );
}