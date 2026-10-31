import { NavLink } from "react-router-dom";

import "./Header.css";

export default function Header() {
  return (
    <header className="main-header">
      <div className="header-container">
        <span className="header-logo"> </span>
        <nav>
          <ul className="nav-list">
            <li>
              <NavLink to="/" className="nav-link">Trang chủ</NavLink>
            </li>
            <li>
              <NavLink to="/tin-tuc" className="nav-link">Tin tức</NavLink>
            </li>
            <li>
              <NavLink to="/lich-thi-dau" className="nav-link">Lịch thi đấu</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
