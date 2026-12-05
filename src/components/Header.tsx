import {Link, NavLink, useNavigate} from "react-router-dom";
import logo from "../assets/images/logo.png";
import {useAppDispatch, useAppSelector} from "../store/hooks";
import {logout, openAuthPrompt} from "../store/authSlice";
import {toggleTheme} from "../store/themeSlice";

export default function Header() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const {isAuthenticated, currentUser} = useAppSelector((state) => state.auth);
    const favoritesCount = useAppSelector((state) =>
        isAuthenticated ? state.favorites.items.length : 0
    );
    const themeMode = useAppSelector((state) => state.theme.mode);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/");
    };

    const handleFavoritesClick = (e: React.MouseEvent) => {
        if (!isAuthenticated) {
            e.preventDefault();
            dispatch(
                openAuthPrompt({
                    message: "Bạn cần đăng nhập tài khoản để xem danh sách bài viết yêu thích.",
                    redirectFrom: "/yeu-thich",
                })
            );
        }
    };

    return (
        <nav className="navbar navbar-expand-md bg-white border-bottom sticky-top">
            <div className="container">
                <Link className="navbar-brand d-flex align-items-center py-1" to="/">
                    <img src={logo} alt="Tin Bóng Đá" height="64"/>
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
                    <span className="navbar-toggler-icon"/>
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
                            <NavLink className="nav-link" to="/danh-muc">
                                Danh mục
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/lich-su">
                                Lịch sử đọc báo
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/lich-thi-dau">
                                Lịch thi đấu
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/du-doan">
                                Dự đoán
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink
                                className="nav-link d-flex align-items-center gap-1"
                                to="/yeu-thich"
                                onClick={handleFavoritesClick}
                            >
                                <i className="bi bi-heart text-danger"/>
                                Yêu thích
                                {favoritesCount > 0 && (
                                    <span className="badge bg-danger rounded-pill px-2 py-0 ms-1 small"
                                          style={{fontSize: "0.75rem"}}>{favoritesCount}
                                    </span>
                                )}
                            </NavLink>
                        </li>

                        {isAuthenticated && currentUser ? (
                            <li className="nav-item dropdown d-flex align-items-center ms-md-2">
                                <div className="d-flex align-items-center gap-2 bg-light py-1 px-3 rounded-pill border">
                                    <Link
                                        to="/ho-so"
                                        className="d-flex align-items-center gap-2 text-decoration-none text-dark hover-link"
                                        title="Xem và chỉnh sửa hồ sơ cá nhân"
                                    >
                                        <i className={`bi ${currentUser.avatar || "bi-person-circle"} text-success fs-5`}/>
                                        <span className="fw-semibold small text-truncate" style={{maxWidth: 130}}>
                                            {currentUser.name}
                                        </span>
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="btn btn-sm btn-link text-danger p-0 ms-1 text-decoration-none"
                                        title="Đăng xuất"
                                        aria-label="Đăng xuất"
                                    >
                                        <i className="bi bi-box-arrow-right fs-6"/>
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
                                        <i className="bi bi-box-arrow-in-right"/>
                                        Đăng nhập
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink
                                        className="nav-link d-flex align-items-center gap-1"
                                        to="/dang-ky"
                                    >
                                        <i className="bi bi-person-plus"/>
                                        Đăng ký
                                    </NavLink>
                                </li>
                            </>
                        )}

                        {/* Nút chuyển đổi giao diện Sáng / Tối */}
                        <li className="nav-item ms-md-2 d-flex align-items-center">
                            <button
                                type="button"
                                className="theme-toggle-btn"
                                onClick={() => dispatch(toggleTheme())}
                                title={themeMode === "dark" ? "Chuyển sang giao diện Sáng" : "Chuyển sang giao diện Tối"}
                                aria-label="Đổi giao diện Sáng / Tối"
                            >
                                {themeMode === "dark" ? (
                                    <i className="bi bi-sun-fill fs-5"/>
                                ) : (
                                    <i className="bi bi-moon-stars-fill fs-5"/>
                                )}
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
