import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/categories";

export default function CategoryList() {
  return (
    <div className="container py-4">

      <div className="bg-success text-white p-4  mb-4">
        <h1 className="fw-bold">Danh mục tin tức</h1>
        <p className="mb-0">
          Chọn một danh mục để xem tin mới nhất từ BongDa.com.vn
        </p>
      </div>

      <p className="text-secondary mb-3">
        Có <strong>{CATEGORIES.length}</strong> danh mục
      </p>



        <div className="row row-cols-1 row-cols-2 row-3 g-3 ">
        {CATEGORIES.map((c) => (
          <div className="col" key={c.id}>
            <Link to={"/danh-muc/" + c.id} className="text-decoration-none">
               <div className="card  border-0 h-100 news-card">
                 <div className="card-body d-flex align-items-center gap-3">
                         <i className="bi bi-newspaper text-success" />
                      <h2 className="h6 mb-0 text-dark flex-grow-1">
                            {c.name}
                      </h2>
                        <i className="bi bi-chevron-right text-secondary" />
                    </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}