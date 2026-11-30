import { useEffect, useState } from "react";
import { Link, useLocation, useParams, useNavigate } from "react-router-dom";
import { fetchArticle } from "../services/articleApi";
import type { ArticleDetail } from "../services/articleApi";
import { fetchFootballNews } from "../services/rssAPI";
import type { NewsItem } from "../types/news";
import { NEWS as FALLBACK_NEWS } from "../data/new";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleFavorite } from "../store/favoritesSlice";
import CommentSection from "../components/CommentSection";
import NewsCard from "../components/NewsCard";

interface LocationState {
  article?: NewsItem;
}

function getRelatedArticles(allItems: NewsItem[], current: NewsItem): NewsItem[] {
  const others = allItems.filter((item) => item.id !== current.id);
  const sameCategory = others.filter(
      (item) =>
          current.author &&
          item.author &&
          item.author.trim().toLowerCase() === current.author.trim().toLowerCase()
  );
  const differentCategory = others.filter(
      (item) => !sameCategory.some((s) => s.id === item.id)
  );
  return [...sameCategory, ...differentCategory].slice(0, 3);
}

function NewsDetailContent({ id }: { id?: string }) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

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
  const [copied, setCopied] = useState<boolean>(false);
  const [relatedNews, setRelatedNews] = useState<NewsItem[]>([]);

  // Kiểm tra bài viết đã được yêu thích chưa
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

  // Cuộn lên đầu trang khi mở bài viết mới
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Tải danh sách bài viết để tìm bài hiện tại (nếu reload) và bài viết liên quan
  useEffect(() => {
    let cancelled = false;

    fetchFootballNews()
        .then((items) => {
          if (cancelled) return;
          const source = items.length > 0 ? items : FALLBACK_NEWS;

          let target = news;
          if (!target && id) {
            target = source.find((item) => item.id === id) || null;
            setNews(target);
          }

          if (target) {
            setRelatedNews(getRelatedArticles(source, target));
          }
        })
        .catch(() => {
          if (cancelled) return;
          let target = news;
          if (!target && id) {
            target = FALLBACK_NEWS.find((item) => item.id === id) || null;
            setNews(target);
          }
          if (target) {
            setRelatedNews(getRelatedArticles(FALLBACK_NEWS, target));
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });

    return () => {
      cancelled = true;
    };
  }, [news, id]);

  // Lấy ảnh và nội dung bài viết từ link gốc
  useEffect(() => {
    if (!news) return;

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

  return (
      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <Link
                  to="/tin-tuc"
                  className="text-decoration-none small text-secondary d-inline-flex align-items-center"
              >
                <i className="bi bi-arrow-left me-1" />
                Quay lại danh sách tin
              </Link>

              <div className="d-flex gap-2">
                {/* Nút yêu thích */}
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

                {/* Nút chia sẻ / Copy link */}
                <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
                    onClick={handleShare}
                    title="Sao chép liên kết"
                >
                  <i className={`bi ${copied ? "bi-check2 text-success" : "bi-share"}`} />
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

            {/* Hiển thị thân bài news */}
            {loadingDetail ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-success" role="status">
                    <span className="visually-hidden">Đang tải nội dung...</span>
                  </div>
                  <p className="text-secondary small mt-2">Đang tải bài viết đầy đủ...</p>
                </div>
            ) : paragraphs.length > 0 ? (
                <div className="article-body lh-lg fs-6 text-dark">
                  {paragraphs.map((p, i) => (
                      <p key={i} className="mb-3">
                        {p}
                      </p>
                  ))}
                </div>
            ) : news.content ? (
                <div className="article-body lh-lg fs-6 text-dark">
                  <p className="mb-3">{news.content}</p>
                </div>
            ) : (
                <p className="text-secondary">
                  Không lấy được nội dung đầy đủ của bài này từ nguồn cấp.
                </p>
            )}

            {/* Footer bài viết */}
            <div className="border-top pt-3 mt-4 d-flex flex-wrap gap-2 justify-content-between align-items-center">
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
                  title={!isAuthenticated ? "Đăng nhập để lưu bài viết" : undefined}
              >
                <i className={`bi ${isFav ? "bi-heart-fill" : "bi-heart"}`} />
                <span>
                {isFav
                    ? "Đã lưu vào bài viết yêu thích"
                    : "Thêm vào danh sách yêu thích"}
              </span>
              </button>
            </div>

            {/* Hệ thống Bình luận */}
            <CommentSection articleId={news.id} />

            {/* Khối Bài viết liên quan */}
            {relatedNews.length > 0 && (
                <section className="mt-5 pt-4 border-top">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2 className="h5 fw-bold mb-0 d-flex align-items-center gap-2">
                      <i className="bi bi-newspaper text-success" />
                      Bài viết liên quan
                    </h2>
                    <Link
                        to="/tin-tuc"
                        className="small text-decoration-none fw-semibold text-success"
                    >
                      Xem thêm <i className="bi bi-arrow-right" />
                    </Link>
                  </div>
                  <div className="row row-cols-1 row-cols-md-3 g-3">
                    {relatedNews.map((item) => (
                        <div className="col" key={item.id}>
                          <NewsCard item={item} />
                        </div>
                    ))}
                  </div>
                </section>
            )}
          </div>
        </div>
      </div>
  );
}

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>();
  return <NewsDetailContent key={id || "default"} id={id} />;
}
