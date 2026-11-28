import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import NewsCard from "../components/NewsCard";

import { CATEGORIES } from "../data/categories";
import { fetchFootballNews } from "../services/rssAPI";
import type { NewsItem } from "../types/news";

export default function CategoryNews() {
  // lay id tu duong dan /danh-muc/:id
  const { id } = useParams();

  // tim danh muc co id trung khop
  const category = CATEGORIES.find((c) => c.id === id);

  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  // tai tin moi khi doi danh muc
  useEffect(() => {
    if (!category) return;

    const loadNews = async () => {
      setLoading(true);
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

        <Link to="/danh-muc" className="text-decoration-none small text-secondary d-inline-flex align-items-center" >
          <i className="bi bi-arrow-left me-1" /> Về trang Danh mục
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <Link to="/danh-muc" className="text-decoration-none small text-secondary d-inline-flex align-items-center" >
        <i className="bi bi-arrow-left me-1" /> Tất cả danh mục
      </Link>
      <h1 className="my-3">{category.name}</h1>

      {loading && <p>Đang tải tin...</p>}
      {!loading && news.length === 0 && <p>Chưa có bài viết.</p>}

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {news.map((n) => (
          <div className="col" key={n.id}>
            <NewsCard item={n} />
          </div>
        ))}
      </div>
    </div>
  );
}