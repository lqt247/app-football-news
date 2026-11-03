import { Link, NavLink } from "react-router-dom";
import logo from "../assets/images/logo.png";
export default function Header() {
  return (
     <nav className="navbar navbar-expand-md bg-white border-bottom sticky-top">
  <div className="container">
<Link className="navbar-brand d-flex align-items-center py-1" to="/">
  <img src={logo} alt="Tin Bóng Đá" height="64" />
</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
            data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Mở menu">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="menu">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item"><NavLink className="nav-link" to="/" end>Trang chủ</NavLink></li>
        <li className="nav-item"><NavLink className="nav-link" to="/tin-tuc">Tin tức</NavLink></li>
        <li className="nav-item"><NavLink className="nav-link" to="/lich-thi-dau">Lịch thi đấu</NavLink></li>
        <li className="nav-item">
          <NavLink className="nav-link d-flex align-items-center gap-1" to="/login">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
              <path fillRule="evenodd" d="M10 3.5a.5.5 0 0 0-.5-.5h-8a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5h8a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 1 1 0v2A1.5 1.5 0 0 1 9.5 14h-8A1.5 1.5 0 0 1 0 12.5v-9A1.5 1.5 0 0 1 1.5 2h8A1.5 1.5 0 0 1 11 3.5v2a.5.5 0 0 1-1 0z" />
              <path fillRule="evenodd" d="M4.146 8.354a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H14.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708z" />
            </svg>
            Đăng nhập
          </NavLink>
         </li>
        <NavLink className="nav-link d-flex align-items-center gap-1" to="/register">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H1s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C9.516 10.68 8.289 10 6 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
              <path fillRule="evenodd" d="M13.5 5a.5.5 0 0 1 .5.5V7h1.5a.5.5 0 0 1 0 1H14v1.5a.5.5 0 0 1-1 0V8h-1.5a.5.5 0 0 1 0-1H13V5.5a.5.5 0 0 1 .5-.5" />
            </svg>
            Đăng ký
        </NavLink>
      </ul>
    </div>
  </div>
</nav>
  );
}


