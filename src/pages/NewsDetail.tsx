import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { fetchArticle } from "../services/articleApi";
import type { ArticleDetail } from "../services/articleApi";
import { fetchFootballNews } from "../services/rssAPI";
import type { NewsItem } from "../types/news";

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

  const [news, setNews] = useState<NewsItem | null>(fromState);
  const [loading, setLoading] = useState<boolean>(!fromState);
  const [detail, setDetail] = useState<ArticleDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState<boolean>(true);

  // Neu reload hoac truy cap truc tiep bang id ma chua co news
  useEffect(() => {
    if (!news && id) {
      setLoading(true);
      fetchFootballNews()
          .then((items) => {
            const found = items.find((item) => item.id === id);
            setNews(found || null);
          })
          .catch(() => {
            setNews(null);
          })
          .finally(() => {
            setLoading(false);
          });
    }
  }, [news, id]);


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
            <Link to="/" className="small"> Quay lại</Link>
            <div className="kick mt-2 text-primary fw-semibold">{news.author}</div>
            <h1 className="fs-2">{news.title}</h1>
            <p className="text-secondary small">{formattedDate}</p>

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
