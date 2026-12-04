import { Link } from "react-router-dom";
import NewsCard from "./NewsCard";
import type { NewsItem } from "../types/news";

interface CategorySectionProps {
  title: string;
  id: string;
  items: NewsItem[];
}

export default function CategorySection({ title, id, items }: CategorySectionProps) {
  // danh muc khong co bai thi khong hien
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="mt-5">
      <div className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
        <h2 className="h4 fw-bold mb-0">{title}</h2>
        <Link to={"/danh-muc/" + id} className="text-decoration-none small text-secondary d-inline-flex align-items-center" >
          <i className="bi bi-arrow-right me-1" /> Xem thêm
        </Link>
      </div>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
        {items.map((n) => (
          <div className="col" key={n.id}>
            <NewsCard item={n} />
          </div>
        ))}
      </div>
    </section>
  );
}