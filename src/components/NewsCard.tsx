import React from "react";
import { Link, useLocation } from "react-router-dom";
import type { NewsItem } from "../types/news";
import { useArticleImage } from "../hooks/useArticleImage";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleFavorite } from "../store/favoritesSlice";
import { openAuthPrompt } from "../store/authSlice";

interface NewsCardProps {
  item: NewsItem;
}

export default function NewsCard({ item }: NewsCardProps) {
  const dispatch = useAppDispatch();
  const location = useLocation();

  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const isFav = useAppSelector(
    (state) =>
      isAuthenticated && state.favorites.items.some((fav) => fav.id === item.id)
  );

  const dynamicImage = useArticleImage(item.link);
  const image = dynamicImage || item.thumbnail;

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Nếu chưa đăng nhập, hiện thông báo để người dùng chọn Đăng nhập hoặc Xem tiếp
    if (!isAuthenticated) {
      dispatch(
        openAuthPrompt({
          message:
            "Bạn cần đăng nhập tài khoản để lưu bài viết vào danh sách yêu thích.",
          redirectFrom: `${location.pathname}${location.search}`,
        })
      );
      return;
    }

    dispatch(toggleFavorite(item));
  };

  return (
    <div className="news-card card h-100 shadow-sm border-0 rounded-3 overflow-hidden bg-white position-relative">
      <div className="ratio ratio-16x9 bg-light position-relative">
        {image ? (
          <img
            src={image}
            alt={item.title}
            className="w-100 h-100 object-fit-cover"
            loading="lazy"
          />
        ) : (
          <div className="d-flex flex-column align-items-center justify-content-center text-muted h-100 bg-secondary-subtle">
            <i className="bi bi-newspaper fs-1 text-secondary opacity-50" />
            <span className="small text-secondary mt-1">Tin Bóng Đá</span>
          </div>
        )}

        {/* Nút yêu thích nổi trên góc ảnh */}
        <button
          type="button"
          className={`btn btn-sm position-absolute top-0 end-0 m-2 rounded-circle shadow-sm d-flex align-items-center justify-content-center ${
            isFav
              ? "btn-light text-danger"
              : "btn-dark bg-opacity-50 text-white border-0"
          }`}
          style={{ width: 34, height: 34, zIndex: 2 }}
          onClick={handleToggleFavorite}
          title={
            !isAuthenticated
              ? "Đăng nhập để lưu bài viết"
              : isFav
              ? "Bỏ lưu bài viết"
              : "Lưu vào yêu thích"
          }
          aria-label={isFav ? "Bỏ lưu bài viết" : "Lưu vào yêu thích"}
        >
          <i className={`bi ${isFav ? "bi-heart-fill" : "bi-heart"} fs-6`} />
        </button>
      </div>

      <div className="card-body d-flex flex-column p-3">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <span className="badge bg-success-subtle text-success border border-success-subtle fw-semibold">
            {item.author || "Bóng đá"}
          </span>
          <small className="text-secondary">
            <i className="bi bi-clock me-1" />
            {new Date(item.pubDate).toLocaleDateString("vi-VN")}
          </small>
        </div>

        <h3 className="h6 card-title fw-bold line-clamp-2 mb-2">
          <Link
            to={`/tin-tuc/${item.id}`}
            state={{ article: item }}
            className="text-decoration-none text-dark hover-link"
          >
            {item.title}
          </Link>
        </h3>

        {item.description && (
          <p className="card-text text-secondary small line-clamp-2 mb-3">
            {item.description}
          </p>
        )}

        <div className="mt-auto pt-2 border-top d-flex justify-content-between align-items-center">
          <span className="small text-muted">
            <i className="bi bi-tag me-1" />
            {item.author || "Tin tức"}
          </span>
          <Link
            to={`/tin-tuc/${item.id}`}
            state={{ article: item }}
            className="btn btn-sm btn-outline-success border-0 fw-semibold p-0"
          >
            Đọc tiếp <i className="bi bi-arrow-right ms-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
