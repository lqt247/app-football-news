import { Link, NavLink } from "react-router-dom";
import logo from "../assets/images/logo.png";

export default function Header() {
    return (
        <nav className="navbar navbar-expand-md bg-white border-bottom sticky-top">
            <div className="container">
                <Link className="navbar-brand d-flex align-items-center py-1" to="/">
                    <img src={logo} alt="Tin Bóng Đá" height="64" />
                </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#menu"
                    aria-controls="menu"
                    aria-expanded="false"
                    aria-label="Mở menu"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="menu">
                    <ul className="navbar-nav ms-auto gap-1 align-items-md-center">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/" end>
                                Trang chủ
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/tin-tuc">
                                Tin tức
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/lich-thi-dau">
                                Lịch thi đấu
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink
                                className="nav-link d-flex align-items-center gap-1"
                                to="/dang-nhap"
                            >
                                <i className="bi bi-box-arrow-in-right" />
                                Đăng nhập
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink
                                className="nav-link d-flex align-items-center gap-1"
                                to="/dang-ky"
                            >
                                <i className="bi bi-person-plus" />
                                Đăng ký
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
