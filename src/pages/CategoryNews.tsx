import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import NewsCard from "../components/NewsCard";
import { CATEGORIES } from "../data/categories";
import { fetchFootballNews } from "../services/rssAPI";
import type { NewsItem } from "../types/news";

// moi lan bam Xem them hien them 9 bai
const STEP = 9;

export default function CategoryNews() {
  // lay id tu duong dan /danh-muc/:id
  const { id } = useParams();

  // tim danh muc co id trung khop
  const category = CATEGORIES.find((c) => c.id === id);

  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(STEP);

  // tai tin moi khi doi danh muc
  useEffect(() => {
    if (!category) return;

    const loadNews = async () => {
      setLoading(true);
      setCount(STEP);
      const data = await fetchFootballNews(category.feed);
      setNews(data);
      setLoading(false);
    };

    loadNews();
  }, [category]);

  // khong tim thay danh muc
  if (!category) {
    return (
      <div className="container py-4">
        <p>Không tìm thấy danh mục này.</p>
        <Link to="/danh-muc">Về trang Danh mục</Link>
      </div>
    );
  }

  // chi hien count bai dau tien
  const shown = news.slice(0, count);

  return (
    <div className="container py-4">
          <div className="bg-success text-white p-4 rounded mb-4">
        <Link to="/danh-muc" className="text-white small">
          ← Tất cả danh mục
        </Link>
        <h1 className="fw-bold mt-2 mb-1">{category.name}</h1>
        {!loading && <p className="mb-0">{news.length} bài viết</p>}
      </div>

      {/* nut chuyen nhanh giua cac danh muc */}
      <div className="d-flex flex-wrap gap-2 mb-4">
        {CATEGORIES.map((c) => (
          <Link
            key={c.id}
            to={"/danh-muc/" + c.id}
            className={
              c.id === id
                ? "btn btn-sm btn-success"
                : "btn btn-sm btn-outline-secondary"
            }
          >
            {c.name}
          </Link>
        ))}
      </div>

      {loading && <p>Đang tải tin...</p>}
      {!loading && news.length === 0 && <p>Chưa có bài viết.</p>}

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {shown.map((n) => (
          <div className="col" key={n.id}>
            <NewsCard item={n} />
          </div>
        ))}
      </div>

      {/* nut xem them */}
      {count < news.length && (
        <div className="text-center mt-4">
          <button
            className="btn btn-outline-success px-4"
            onClick={() => setCount(count + STEP)}
          >
            Xem thêm
          </button>
        </div>
      )}
    </div>
  );
}