import { Link } from "react-router-dom";
import type { NewsItem } from "../types/news";
import { useArticleImage } from "../hooks/useArticleImage";

interface NewsCardProps {
  item: NewsItem;
}

export default function NewsCard({ item }: NewsCardProps) {
  const image = useArticleImage(item.link);

  return (
    <div className="news-card card h-100 shadow-sm ">
      <div className="ratio ratio-16x9">
        {image && <img src={image} alt={item.title} className="news-card-img" />}
      </div>

      <div className="card-body">
        <div className=" text-primary fw-semibold">{item.author}</div>
        <h3 className="h5 card-title">
          <Link
            to={`/tin-tuc/${item.id}`}
            state={{ article: item }}
            className="text-decoration-none text-dark m-100"
          >
            {item.title}
          </Link>
        </h3>
        <small className="text-secondary">
          {new Date(item.pubDate).toLocaleDateString("vi-VN")}
        </small>
      </div>
    </div>
  );
}