import { Link, NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/images/logo.png";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { logout } from "../store/authSlice";

export default function Header() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { isAuthenticated, currentUser } = useAppSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/");
    };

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
                                <NavLink className="nav-link" to="/yeu-thich">
                                    Yêu thích
                                </NavLink>
                        </li>

                        {isAuthenticated && currentUser ? (
                            <li className="nav-item dropdown d-flex align-items-center ms-md-2">
                                <div className="d-flex align-items-center gap-2 bg-light py-1 px-3 rounded-pill border">
                                    <i className="bi bi-person-circle text-primary fs-5" />
                                    <span className="fw-semibold small text-dark text-truncate" style={{ maxWidth: 140 }}>
                                        {currentUser.name}
                                    </span>
                                    <button
                                        onClick={handleLogout}
                                        className="btn btn-sm btn-link text-danger p-0 ms-1 text-decoration-none"
                                        title="Đăng xuất"
                                    >
                                        <i className="bi bi-box-arrow-right fs-6" />
                                    </button>
                                </div>
                            </li>
                        ) : (
                            <>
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
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}
