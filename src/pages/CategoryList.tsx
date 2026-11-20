import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/categories";

export default function CategoryList() {
  return (
    <div className="container py-4">
      <h1 className="h3 fw-bold mb-1">Danh mục tin tức</h1>
      <p className="text-secondary mb-4">
        Chọn một danh mục để xem tin mới nhất
      </p>

      <div className="row row-cols-1 row-cols-md-2 mb-4 g-4">
        {CATEGORIES.map((c) => (
          <div className="col" key={c.id}>
            <Link to={"/danh-muc/" + c.id} className="text-decoration-none">
              <div className="card shadow-sm ">
                <div className="card-body d-flex justify-content-between ">
                  <h2 className="h5 mb-0 text-dark">{c.name}</h2>
                  <i className="bi bi-chevron-right text-success" />
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}