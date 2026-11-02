import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
   <nav className="navbar navbar-expand-md navbar-dark bg-dark shadow-sm">
  <div className="container">
    <Link className="navbar-brand fw-bold text-success" to="/">⚽ Tin Bóng Đá</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
            data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Mở menu">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="menu">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item"><NavLink className="nav-link" to="/" end>Trang chủ</NavLink></li>
        <li className="nav-item"><NavLink className="nav-link" to="/tin-tuc">Tin tức</NavLink></li>
        <li className="nav-item"><NavLink className="nav-link" to="/lich-thi-dau">Lịch thi đấu</NavLink></li>
        <li className="nav-item"><NavLink className="nav-link" to="/login">Đăng nhập</NavLink></li>
      </ul>
    </div>
  </div>
</nav>
  );
}
