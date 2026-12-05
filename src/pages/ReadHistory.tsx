import { Link } from "react-router-dom";
import NewsCard from "../components/NewsCard";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { clearHistory } from "../store/historySlice";

export default function ReadHistory() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const items = useAppSelector((state) => state.history.items);


  const banner = (
       <div className="bg-success text-white p-4  mb-4">
      <div>
        <h1 className="fw-bold mb-1">
          <i className="bi bi-clock-history me-2" />
          Lịch sử đọc báo
        </h1>
        <p className="mb-0">Những bài viết bạn đã xem gần đây</p>
      </div>
      {isAuthenticated && items.length > 0 && (
        <button
          className="btn btn-light btn-sm"
          onClick={() => dispatch(clearHistory())}
        >
          Xóa lịch sử
        </button>
      )}
    </div>
  );
  // chưa đăng nhập thì sẽ nhắc đăng nhập
  if (!isAuthenticated) {
    return (
      <div className="container py-4">
        {banner}
        <div className="bg-light rounded p-5 text-center">
          <i className="bi bi-lock fs-1 text-secondary" />
          <p className="text-secondary my-3">
            Bạn cần đăng nhập để xem lịch sử đọc báo.
          </p>
          <Link
            to="/dang-nhap"
            state={{ from: { pathname: "/lich-su" } }}
            className="btn btn-success"
          >
            Đăng nhập
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {banner}

  
      {items.length === 0 && (
        <div className="bg-light text-center">
          <p className="text-secondary my-3">Bạn chưa đọc bài nào.</p>
          <Link to="/tin-tuc" className="btn btn-success">
            Xem tin tức
          </Link>
        </div>
      )}

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {items.map((n) => (
          <div className="col" key={n.id}>
            <NewsCard item={n} />
          </div>
        ))}
      </div>
    </div>
  );
}