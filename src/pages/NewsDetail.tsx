import { useEffect, useState } from "react";
import { Link, useLocation, useParams, useNavigate } from "react-router-dom";
import { fetchArticle } from "../services/articleApi";
import type { ArticleDetail } from "../services/articleApi";
import { fetchFootballNews } from "../services/rssAPI";
import type { NewsItem } from "../types/news";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleFavorite } from "../store/favoritesSlice";
import { useNews } from "../hooks/useNews";
import NewsCard from "../components/NewsCard";

interface LocationState {
  article?: NewsItem;
}

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const { news: allNews } = useNews();

  let fromState: NewsItem | null = null;
  if (location.state) {
    const state = location.state as LocationState;
    if (state.article) {
      fromState = state.article;
    }
  }

  const [prevId, setPrevId] = useState(id);
  const [news, setNews] = useState<NewsItem | null>(fromState);
  const [loading, setLoading] = useState<boolean>(!fromState);
  const [detail, setDetail] = useState<ArticleDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  // reset lai state khi bam sang bai viet khac
  if (id !== prevId) {
    setPrevId(id);
    setNews(fromState);
    setLoading(!fromState);
    setDetail(null);
    setLoadingDetail(true);
  }

  const isFav = useAppSelector((state) =>
      news ? state.favorites.items.some((fav) => fav.id === news.id) : false
  );

  const handleToggleFavorite = () => {
    if (!isAuthenticated) {
      alert("Vui lòng đăng nhập để lưu bài viết vào danh sách yêu thích!");
      navigate("/dang-nhap", {
        state: {
          from: location,
          message: "Vui lòng đăng nhập để lưu bài viết vào danh sách yêu thích.",
        },
      });
      return;
    }
    if (news) {
      dispatch(toggleFavorite(news));
    }
  };

  // Neu reload hoac truy cap truc tiep bang id ma chua co news
  useEffect(() => {
    if (news || !id) return;

    let cancelled = false;
    fetchFootballNews()
        .then((items) => {
          if (cancelled) return;
          const found = items.find((item) => item.id === id);
          setNews(found || null);
        })
        .catch(() => {
          if (!cancelled) setNews(null);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });

    return () => {
      cancelled = true;
    };
  }, [news, id]);

  // Lay anh va noi dung bai viet tu link goc
  useEffect(() => {
    if (!news) return;

    window.scrollTo({ top: 0, behavior: "smooth" });
    let cancelled = false;
    fetchArticle(news.link)
        .then((d) => {
          if (!cancelled) setDetail(d);
        })
        .catch((err) => {
          console.error("Không lấy được chi tiết bài viết:", err);
          if (!cancelled) setDetail(null);
        })
        .finally(() => {
          if (!cancelled) setLoadingDetail(false);
        });

    return () => {
      cancelled = true;
    };
  }, [news]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
        <div className="container py-5 text-center">
          <div className="spinner-border text-primary" role="status" />
        </div>
    );
  }

  if (!news) {
    return (
        <div className="container py-5 text-center">
          <h4 className="fw-bold mb-2">Không tìm thấy bài viết</h4>
          <p className="text-secondary small mb-4">
            Bài viết có thể đã bị xóa hoặc liên kết không đúng.
          </p>
          <Link to="/" className="btn btn-primary btn-sm">
            Về trang chủ
          </Link>
        </div>
    );
  }

  const formattedDate = new Date(news.pubDate).toLocaleString("vi-VN");
  const paragraphs = detail ? detail.paragraphs : [];
  const image = news.thumbnail || (detail ? detail.image : "") || "";

  // lay 3 bai viet khac de hien thi tin lien quan
  const relatedNews = allNews
      .filter((item) => item.id !== news.id)
      .slice(0, 3);

  return (
      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <Link
                  to="/tin-tuc"
                  className="text-decoration-none small text-secondary d-inline-flex align-items-center"
              >
                <i className="bi bi-arrow-left me-1" />
                Quay lại danh sách tin
              </Link>

              <div className="d-flex gap-2">
                <button
                    type="button"
                    className={`btn btn-sm d-inline-flex align-items-center gap-1 ${
                        isFav ? "btn-danger" : "btn-outline-danger"
                    }`}
                    onClick={handleToggleFavorite}
                    title={
                      !isAuthenticated
                          ? "Đăng nhập để lưu bài viết"
                          : isFav
                              ? "Bỏ lưu bài viết"
                              : "Lưu vào yêu thích"
                    }
                >
                  <i className={`bi ${isFav ? "bi-heart-fill" : "bi-heart"}`} />
                  <span>{isFav ? "Đã lưu" : "Yêu thích"}</span>
                </button>

                <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
                    onClick={handleShare}
                    title="Sao chép liên kết"
                >
                  <i
                      className={`bi ${copied ? "bi-check2 text-success" : "bi-share"}`}
                  />
                  <span>{copied ? "Đã chép link!" : "Chia sẻ"}</span>
                </button>
              </div>
            </div>

            <div className="text-success fw-semibold small mb-1">
              {news.author || "Bóng đá"}
            </div>
            <h1 className="fs-2 fw-bold mb-2">{news.title}</h1>
            <p className="text-secondary small mb-3">
              <i className="bi bi-clock me-1" />
              {formattedDate}
            </p>

            {image && (
                <img
                    src={image}
                    alt={news.title}
                    className="img-fluid rounded-3 w-100 mb-3 shadow-sm"
                />
            )}

            <p className="lead fs-6 fw-semibold mb-4 text-dark bg-light p-3 rounded-2 border-start border-success border-4">
              {news.description}
            </p>

            {/* Hien thi than bai news */}
            {loadingDetail ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-success" role="status">
                    <span className="visually-hidden">Đang tải nội dung...</span>
                  </div>
                  <p className="text-secondary small mt-2">
                    Đang tải bài viết đầy đủ...
                  </p>
                </div>
            ) : paragraphs.length > 0 ? (
                <div className="article-body lh-lg fs-6 text-dark">
                  {paragraphs.map((p, i) => (
                      <p key={i} className="mb-3">
                        {p}
                      </p>
                  ))}
                </div>
            ) : (
                <p className="text-secondary">
                  Không lấy được nội dung đầy đủ của bài này từ nguồn cấp.
                </p>
            )}

            {/* Footer bai viet */}
            <div className="border-top pt-3 mt-4 d-flex justify-content-between align-items-center">
            <span className="small text-secondary">
              Nguồn tin:{" "}
              <a
                  href={news.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-decoration-none"
              >
                bongda.com.vn
              </a>
            </span>
              <button
                  type="button"
                  className={`btn btn-sm ${
                      isFav ? "btn-danger" : "btn-outline-danger"
                  } d-inline-flex align-items-center gap-1`}
                  onClick={handleToggleFavorite}
                  title={
                    !isAuthenticated ? "Đăng nhập để lưu bài viết" : undefined
                  }
              >
                <i className={`bi ${isFav ? "bi-heart-fill" : "bi-heart"}`} />
                <span>
                {isFav
                    ? "Đã lưu vào bài viết yêu thích"
                    : "Thêm vào danh sách yêu thích"}
              </span>
              </button>
            </div>

            {/* Tin lien quan */}
            {relatedNews.length > 0 && (
                <div className="mt-5 pt-4 border-top">
                  <h4 className="h5 fw-bold mb-3">Tin liên quan</h4>
                  <div className="row row-cols-1 row-cols-md-3 g-3">
                    {relatedNews.map((item) => (
                        <div className="col" key={item.id}>
                          <NewsCard item={item} />
                        </div>
                    ))}
                  </div>
                </div>
            )}
          </div>
        </div>
      </div>
  );
}