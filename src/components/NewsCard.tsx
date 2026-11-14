import { Link } from "react-router-dom";
import type { NewsItem } from "../types/news";
import { useArticleImage } from "../hooks/useArticleImage";
import SaveButton from "./SaveButton";

interface NewsCardProps {
    item: NewsItem;
}

export default function NewsCard({ item }: NewsCardProps) {
    const dynamicImage = useArticleImage(item.link);
    const image = dynamicImage || item.thumbnail;

    return (
        <div className="news-card card h-100 shadow-sm border-0 rounded-3 overflow-hidden bg-white">
            <div className="ratio ratio-16x9 bg-light">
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
                            <SaveButton item={item} />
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
