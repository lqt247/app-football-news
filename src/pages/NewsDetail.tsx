import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { fetchArticle } from "../services/articleApi";
import type { ArticleDetail } from "../services/articleApi";
import { useNews } from "../hooks/useNews";
import type { NewsItem } from "../types/news";
import SaveButton from "../components/SaveButton";

interface LocationState {
  article?: NewsItem;
}

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();

  let fromState: NewsItem | null = null;
  if (location.state) {
    const state = location.state as LocationState;
    if (state.article) {
      fromState = state.article;
    }
  }

  // Có bài từ trang trước thì dùng, không thì tìm trong kho Redux theo id (khi F5)
  const { news: allNews, loading: loadingList } = useNews();
  const news = fromState ?? allNews.find((item) => item.id === id) ?? null;
  const loading = !fromState && loadingList;

  const [detail, setDetail] = useState<ArticleDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState<boolean>(true);

  // lay anh tu link goc bai viet, lay noi dung bai viet tu link goc
  useEffect(() => {
    if (!news) return;

    let cancelled = false;
    setLoadingDetail(true);

    fetchArticle(news.link)
        .then((d) => {
          if (!cancelled) setDetail(d);
        })
        .catch((err) => {
          console.error("khong lay dc:", err);
          if (!cancelled) setDetail(null);
        })
        .finally(() => {
          if (!cancelled) setLoadingDetail(false);
        });

    return () => {
      cancelled = true;
    };
  }, [news]);

  if (loading) {
    return (
        <div className="container py-5 text-center">
          <div className="spinner-border text-primary" role="status" />
        </div>
    );
  }

  if (!news) {
    return (
        <div className="container py-4">
          <p>Không tìm thấy bài viết.</p>
          <Link to="/">Về trang chủ</Link>
        </div>
    );
  }

  // tao bien de hien ti ngay thang
  const formattedDate = new Date(news.pubDate).toLocaleString("vi-VN");
  const paragraphs = detail ? detail.paragraphs : [];
  const image = news.thumbnail || (detail ? detail.image : "") || "";

  return (
      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <Link to="/" className="small">← Quay lại</Link>
            <div className="kick mt-2 text-primary fw-semibold">{news.author}</div>
            <h1 className="fs-2">{news.title}</h1>
            <div className="d-flex align-items-center justify-content-between mb-3">
  <span className="text-secondary small">{formattedDate}</span>
  <SaveButton item={news} />
</div>
            {image && (
                <img src={image} alt={news.title} className="img-fluid rounded w-100 mb-3" />
            )}

            <p className="fw-bold">{news.description}</p>

            {/* hien thi than bai news */}
            {loadingDetail ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Đang tải nội dung...</span>
                  </div>
                </div>
            ) : paragraphs.length > 0 ? (
                paragraphs.map((p, i) => <p key={i}>{p}</p>)
            ) : (
                <p className="text-secondary">Không lấy được nội dung đầy đủ của bài này.</p>
            )}
          </div>
        </div>
      </div>
  );
}