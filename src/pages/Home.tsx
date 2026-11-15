import { useState } from "react";
import { Link } from "react-router-dom";
import { useNews } from "../hooks/useNews";
import { useArticleImage } from "../hooks/useArticleImage";
import NewsCard from "../components/NewsCard";
import SideBar from "../components/SideBar";

const STEP = 4; // 4 bai viet

export default function Home() {
  const { news, loading } = useNews();
  const [count, setCount] = useState<number>(STEP);

  // hero anh
  const heroImage = useArticleImage(news[0]?.link);

  if (loading) {
    return (
        <div className="container py-5 text-center">
          <div className="spinner-border text-primary" role="status">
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
  const grid = news.slice(1, 1 + count); // luoi bai viet se tang dan khi bam "xem them"
  const side = news.slice(0, 8);         // cot ben phai: 8 bai doc nhieu nhat
  const hasMore = 1 + count < news.length;

  return (
      <div className="container py-4">
        <div className="row g-4">
          {/* ben trai */}
          <div className="col-lg-8">

            {/* bai moi nhat */}
            <div className="news-card card shadow-sm overflow-hidden mb-4">
              <div className="ratio ratio-21x9 bg-success-subtle">
                {heroImage && (
                    <img src={heroImage} alt={hero.title} className="object-fit-cover" />
                )}
              </div>
              <div className="card-body p-4">
                <div className="mb-2 text-danger fw-bold">MỚI NHẤT</div>
                <h1 className="display-6 mb-2">
                  <Link
                      to={`/tin-tuc/${hero.id}`}
                      state={{ article: hero }}
                      className="text-decoration-none text-dark"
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

            {/* luot bai viet */}
            <div className="row row-cols-1 row-cols-sm-2 g-4">
              {grid.map((n) => (
                  <div className="col" key={n.id}>
                    <NewsCard item={n} />
                  </div>
              ))}
            </div>

            {/* xem them */}
            {hasMore && (
                <div className="text-center mt-4">
                  <button
                      className="btn btn-outline-success mb-4 border-2 mt-4"
                      onClick={() => setCount(count + STEP)}
                  >
                    Xem thêm
                  </button>
                </div>
            )}
          </div>

          {/* cot ben phai: sidebar */}
          <aside className="col-lg-4">
            <SideBar items={side} />
          </aside>
        </div>
      </div>
  );
}