import { useState, useEffect, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
    updateProfileThunk,
    changePasswordThunk,
    clearAuthStatus,
    logout,
} from "../store/authSlice";

// Danh sách biểu tượng Avatar chủ đề thể thao/bóng đá
const AVATAR_OPTIONS = [
    { id: "bi-person-circle", label: "Mặc định", icon: "bi-person-circle", color: "text-primary" },
    { id: "bi-trophy-fill", label: "Cúp Vàng", icon: "bi-trophy-fill", color: "text-warning" },
    { id: "bi-lightning-charge-fill", label: "Tốc Độ", icon: "bi-lightning-charge-fill", color: "text-danger" },
    { id: "bi-shield-shaded", label: "CLB", icon: "bi-shield-shaded", color: "text-info" },
    { id: "bi-star-fill", label: "Ngôi Sao", icon: "bi-star-fill", color: "text-warning" },
    { id: "bi-fire", label: "Đam Mê", icon: "bi-fire", color: "text-danger" },
];

export default function Profile() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const { currentUser, isAuthenticated, loading, error, successMessage } = useAppSelector(
        (state) => state.auth
    );
    const favorites = useAppSelector((state) => state.favorites.items);

    const [activeTab, setActiveTab] = useState<"info" | "password" | "favorites">("info");

    // State form Thông tin
    const [name, setName] = useState(currentUser?.name || "");
    const [selectedAvatar, setSelectedAvatar] = useState(
        currentUser?.avatar || "bi-person-circle"
    );
    const [nameError, setNameError] = useState("");
    const [prevUser, setPrevUser] = useState(currentUser);

    // Điều chỉnh state khi currentUser thay đổi (Render-time adjustment theo chuẩn React)
    if (currentUser && currentUser !== prevUser) {
        setPrevUser(currentUser);
        setName(currentUser.name);
        setSelectedAvatar(currentUser.avatar || "bi-person-circle");
    }

    // State form Đổi mật khẩu
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [showCurrentPass, setShowCurrentPass] = useState(false);
    const [showNewPass, setShowNewPass] = useState(false);

    // Xóa status khi unmount
    useEffect(() => {
        return () => {
            dispatch(clearAuthStatus());
        };
    }, [dispatch]);

    const handleTabChange = (tab: "info" | "password" | "favorites") => {
        setActiveTab(tab);
        dispatch(clearAuthStatus());
        setNameError("");
        setPasswordError("");
    };

    // Cập nhật thông tin hồ sơ
    const handleUpdateProfile = async (e: FormEvent) => {
        e.preventDefault();
        setNameError("");
        if (!name.trim()) {
            setNameError("Họ và tên không được để trống.");
            return;
        }
        if (name.trim().length < 2) {
            setNameError("Họ và tên phải có tối thiểu 2 ký tự.");
            return;
        }

        await dispatch(
            updateProfileThunk({
                name: name.trim(),
                avatar: selectedAvatar,
            })
        );
    };

    // Đổi mật khẩu
    const handleChangePassword = async (e: FormEvent) => {
        e.preventDefault();
        setPasswordError("");

        if (!currentPassword) {
            setPasswordError("Vui lòng nhập mật khẩu hiện tại.");
            return;
        }
        if (!newPassword) {
            setPasswordError("Vui lòng nhập mật khẩu mới.");
            return;
        }
        if (newPassword.length < 6) {
            setPasswordError("Mật khẩu mới phải có tối thiểu 6 ký tự.");
            return;
        }
        if (newPassword !== confirmPassword) {
            setPasswordError("Mật khẩu xác nhận không khớp với mật khẩu mới.");
            return;
        }

        const result = await dispatch(
            changePasswordThunk({
                currentPassword,
                newPassword,
            })
        );

        if (changePasswordThunk.fulfilled.match(result)) {
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
        }
    };

    const handleLogout = () => {
        dispatch(logout());
        navigate("/");
    };

    // Nếu chưa đăng nhập
    if (!isAuthenticated || !currentUser) {
        return (
            <div className="container py-5 text-center">
                <div className="card shadow-sm border-0 p-5 mx-auto" style={{ maxWidth: 450 }}>
                    <div className="text-secondary mb-3">
                        <i className="bi bi-shield-lock fs-1 text-danger opacity-75" />
                    </div>
                    <h3 className="h5 fw-bold mb-2">Yêu Cầu Đăng Nhập</h3>
                    <p className="text-secondary small mb-4">
                        Bạn cần đăng nhập tài khoản để truy cập và quản lý hồ sơ cá nhân.
                    </p>
                    <div className="d-grid gap-2">
                        <Link to="/dang-nhap" className="btn btn-primary">
                            <i className="bi bi-box-arrow-in-right me-1" />
                            Đăng nhập ngay
                        </Link>
                        <Link to="/" className="btn btn-outline-secondary">
                            Về trang chủ
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const joinDate = currentUser.createdAt
        ? new Date(currentUser.createdAt).toLocaleDateString("vi-VN", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        })
        : "Gần đây";

    return (
        <div className="container py-4">
            {/* Banner & User Card Header */}
            <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4 bg-white">
                <div
                    className="p-4 p-md-5 text-white position-relative"
                    style={{
                        background: "linear-gradient(135deg, #198754 0%, #0d5a36 100%)",
                    }}
                >
                    <div className="d-flex flex-column flex-md-row align-items-center gap-4 position-relative">
                        {/* Avatar Icon lớn */}
                        <div
                            className="rounded-circle bg-white text-dark d-flex align-items-center justify-content-center shadow-lg border border-3 border-white flex-shrink-0"
                            style={{ width: 90, height: 90 }}
                        >
                            <i className={`bi ${currentUser.avatar || "bi-person-circle"} fs-1 text-success`} />
                        </div>

                        {/* Thông tin chính */}
                        <div className="text-center text-md-start flex-grow-1">
                            <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-start gap-2 mb-1">
                                <h1 className="h3 fw-bold mb-0 text-white">{currentUser.name}</h1>
                                <span className="badge bg-warning text-dark fw-semibold px-2 py-1 small">
                  <i className="bi bi-patch-check-fill me-1" />
                                    {currentUser.role || "Thành viên"}
                </span>
                            </div>
                            <p className="text-white-50 mb-2 small">
                                <i className="bi bi-envelope me-1" />
                                {currentUser.email}
                            </p>
                            <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-start gap-3 small text-white-50">
                <span>
                  <i className="bi bi-calendar-check me-1" />
                  Tham gia từ: {joinDate}
                </span>
                                <span>•</span>
                                <span>
                  <i className="bi bi-heart-fill text-danger me-1" />
                                    {favorites.length} bài viết đã lưu
                </span>
                            </div>
                        </div>

                        {/* Nút Đăng xuất */}
                        <div>
                            <button
                                className="btn btn-outline-light btn-sm px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1 shadow-sm"
                                onClick={handleLogout}
                                title="Đăng xuất khỏi thiết bị"
                            >
                                <i className="bi bi-box-arrow-right" />
                                Đăng xuất
                            </button>
                        </div>
                    </div>
                </div>

                {/* Thống kê nhanh Dashboard */}
                <div className="row g-0 text-center border-top bg-light">
                    <div className="col-4 py-3 border-end">
                        <div className="small text-secondary mb-1">Bài viết đã lưu</div>
                        <div className="h4 fw-bold text-success mb-0">{favorites.length}</div>
                    </div>
                    <div className="col-4 py-3 border-end">
                        <div className="small text-secondary mb-1">Cấp độ tài khoản</div>
                        <div className="h4 fw-bold text-dark mb-0">{currentUser.role ? "VIP" : "Chuẩn"}</div>
                    </div>
                    <div className="col-4 py-3">
                        <div className="small text-secondary mb-1">Trạng thái</div>
                        <div className="h4 fw-bold text-primary mb-0">
              <span className="badge bg-success-subtle text-success border border-success-subtle">
                Hoạt động
              </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Thông báo Alert */}
            {error && (
                <div className="alert alert-danger d-flex align-items-center py-2 px-3 small mb-4" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2 fs-6 flex-shrink-0" />
                    <div>{error}</div>
                </div>
            )}

            {successMessage && (
                <div className="alert alert-success d-flex align-items-center py-2 px-3 small mb-4" role="alert">
                    <i className="bi bi-check-circle-fill me-2 fs-6 flex-shrink-0 text-success" />
                    <div>{successMessage}</div>
                </div>
            )}

            {/* Tabs điều hướng */}
            <div className="card shadow-sm border-0 rounded-4 overflow-hidden bg-white mb-4">
                <div className="card-header bg-white border-bottom p-0">
                    <ul className="nav nav-tabs border-0 px-3 pt-2">
                        <li className="nav-item">
                            <button
                                className={`nav-link fw-semibold px-3 py-2 d-flex align-items-center gap-2 ${
                                    activeTab === "info" ? "active text-success border-success border-bottom-0" : "text-secondary"
                                }`}
                                onClick={() => handleTabChange("info")}
                            >
                                <i className="bi bi-person-gear" />
                                Thông Tin Cá Nhân
                            </button>
                        </li>
                        <li className="nav-item">
                            <button
                                className={`nav-link fw-semibold px-3 py-2 d-flex align-items-center gap-2 ${
                                    activeTab === "password" ? "active text-success border-success border-bottom-0" : "text-secondary"
                                }`}
                                onClick={() => handleTabChange("password")}
                            >
                                <i className="bi bi-key" />
                                Đổi Mật Khẩu
                            </button>
                        </li>
                        <li className="nav-item">
                            <button
                                className={`nav-link fw-semibold px-3 py-2 d-flex align-items-center gap-2 ${
                                    activeTab === "favorites" ? "active text-success border-success border-bottom-0" : "text-secondary"
                                }`}
                                onClick={() => handleTabChange("favorites")}
                            >
                                <i className="bi bi-heart" />
                                Tin Đã Lưu ({favorites.length})
                            </button>
                        </li>
                    </ul>
                </div>

                <div className="card-body p-4">
                    {/* TAB 1: THÔNG TIN CÁ NHÂN */}
                    {activeTab === "info" && (
                        <form onSubmit={handleUpdateProfile} style={{ maxWidth: 600 }}>
                            <h2 className="h5 fw-bold mb-3">Chỉnh Sửa Thông Tin</h2>

                            {/* Chọn Avatar biểu trưng */}
                            <div className="mb-4">
                                <label className="form-label small fw-semibold text-secondary mb-2">
                                    Biểu tượng đại diện (Avatar)
                                </label>
                                <div className="d-flex flex-wrap gap-2">
                                    {AVATAR_OPTIONS.map((opt) => (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            className={`btn p-2 d-flex flex-column align-items-center rounded-3 border ${
                                                selectedAvatar === opt.id
                                                    ? "border-success bg-success-subtle shadow-sm"
                                                    : "border-light-subtle bg-light"
                                            }`}
                                            style={{ width: 75 }}
                                            onClick={() => setSelectedAvatar(opt.id)}
                                        >
                                            <i className={`bi ${opt.icon} fs-4 ${opt.color}`} />
                                            <span className="small text-secondary mt-1" style={{ fontSize: "0.75rem" }}>
                        {opt.label}
                      </span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Họ và tên */}
                            <div className="mb-3">
                                <label className="form-label small fw-semibold text-secondary">
                                    Họ và tên hiển thị <span className="text-danger">*</span>
                                </label>
                                <div className="input-group has-validation">
                  <span className="input-group-text bg-light text-secondary">
                    <i className="bi bi-person" />
                  </span>
                                    <input
                                        type="text"
                                        className={`form-control ${nameError ? "is-invalid" : ""}`}
                                        placeholder="Nhập họ và tên mới"
                                        value={name}
                                        onChange={(e) => {
                                            setName(e.target.value);
                                            if (nameError) setNameError("");
                                        }}
                                        disabled={loading}
                                    />
                                    {nameError && <div className="invalid-feedback">{nameError}</div>}
                                </div>
                            </div>

                            {/* Địa chỉ Email (Chỉ đọc) */}
                            <div className="mb-4">
                                <label className="form-label small fw-semibold text-secondary">
                                    Địa chỉ Email (Định danh tài khoản)
                                </label>
                                <div className="input-group">
                  <span className="input-group-text bg-light text-secondary">
                    <i className="bi bi-envelope" />
                  </span>
                                    <input
                                        type="email"
                                        className="form-control bg-light"
                                        value={currentUser.email}
                                        disabled
                                        readOnly
                                    />
                                    <span className="input-group-text bg-light text-success small">
                    <i className="bi bi-shield-check me-1" /> Đã xác thực
                  </span>
                                </div>
                                <div className="form-text small text-secondary">
                                    Địa chỉ email được sử dụng để đăng nhập và không thể thay đổi.
                                </div>
                            </div>

                            {/* Nút Submit */}
                            <button
                                type="submit"
                                className="btn btn-success fw-semibold px-4 py-2"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" role="status" />
                                        Đang lưu thay đổi...
                                    </>
                                ) : (
                                    <>
                                        <i className="bi bi-check2-circle me-1" />
                                        Lưu Thay Đổi
                                    </>
                                )}
                            </button>
                        </form>
                    )}

                    {/* TAB 2: ĐỔI MẬT KHẨU */}
                    {activeTab === "password" && (
                        <form onSubmit={handleChangePassword} style={{ maxWidth: 500 }}>
                            <h2 className="h5 fw-bold mb-3">Thay Đổi Mật Khẩu</h2>

                            {passwordError && (
                                <div className="alert alert-danger py-2 px-3 small mb-3">
                                    <i className="bi bi-exclamation-circle me-1" />
                                    {passwordError}
                                </div>
                            )}

                            {/* Mật khẩu hiện tại */}
                            <div className="mb-3">
                                <label className="form-label small fw-semibold text-secondary">
                                    Mật khẩu hiện tại <span className="text-danger">*</span>
                                </label>
                                <div className="input-group">
                  <span className="input-group-text bg-light text-secondary">
                    <i className="bi bi-lock" />
                  </span>
                                    <input
                                        type={showCurrentPass ? "text" : "password"}
                                        className="form-control"
                                        placeholder="Nhập mật khẩu hiện tại"
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                        disabled={loading}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={() => setShowCurrentPass(!showCurrentPass)}
                                        tabIndex={-1}
                                    >
                                        <i className={`bi ${showCurrentPass ? "bi-eye-slash" : "bi-eye"}`} />
                                    </button>
                                </div>
                            </div>

                            {/* Mật khẩu mới */}
                            <div className="mb-3">
                                <label className="form-label small fw-semibold text-secondary">
                                    Mật khẩu mới <span className="text-danger">*</span>
                                </label>
                                <div className="input-group">
                  <span className="input-group-text bg-light text-secondary">
                    <i className="bi bi-key" />
                  </span>
                                    <input
                                        type={showNewPass ? "text" : "password"}
                                        className="form-control"
                                        placeholder="Tối thiểu 6 ký tự"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        disabled={loading}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={() => setShowNewPass(!showNewPass)}
                                        tabIndex={-1}
                                    >
                                        <i className={`bi ${showNewPass ? "bi-eye-slash" : "bi-eye"}`} />
                                    </button>
                                </div>
                            </div>

                            {/* Xác nhận mật khẩu mới */}
                            <div className="mb-4">
                                <label className="form-label small fw-semibold text-secondary">
                                    Xác nhận lại mật khẩu mới <span className="text-danger">*</span>
                                </label>
                                <div className="input-group">
                  <span className="input-group-text bg-light text-secondary">
                    <i className="bi bi-shield-check" />
                  </span>
                                    <input
                                        type={showNewPass ? "text" : "password"}
                                        className="form-control"
                                        placeholder="Nhập lại mật khẩu mới"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-danger fw-semibold px-4 py-2"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" role="status" />
                                        Đang cập nhật...
                                    </>
                                ) : (
                                    <>
                                        <i className="bi bi-shield-lock me-1" />
                                        Cập Nhật Mật Khẩu
                                    </>
                                )}
                            </button>
                        </form>
                    )}

                    {/* TAB 3: BÀI VIẾT ĐÃ LƯU GẦN ĐÂY */}
                    {activeTab === "favorites" && (
                        <div>
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h2 className="h5 fw-bold mb-0">Bài Viết Đã Lưu ({favorites.length})</h2>
                                <Link to="/yeu-thich" className="btn btn-outline-success btn-sm fw-semibold">
                                    Xem tất cả trên trang Yêu thích <i className="bi bi-arrow-right ms-1" />
                                </Link>
                            </div>

                            {favorites.length === 0 ? (
                                <div className="text-center py-4 bg-light rounded-3 p-4">
                                    <i className="bi bi-heart text-secondary fs-2 opacity-50 d-block mb-2" />
                                    <p className="text-secondary small mb-3">Bạn chưa lưu bài viết nào.</p>
                                    <Link to="/tin-tuc" className="btn btn-sm btn-success">
                                        Khám phá tin tức ngay
                                    </Link>
                                </div>
                            ) : (
                                <div className="list-group list-group-flush border rounded-3 overflow-hidden">
                                    {favorites.slice(0, 5).map((item) => (
                                        <div
                                            key={item.id}
                                            className="list-group-item list-group-item-action d-flex justify-content-between align-items-center p-3"
                                        >
                                            <div className="pe-3">
                        <span className="badge bg-success-subtle text-success small mb-1">
                          {item.author || "Tin tức"}
                        </span>
                                                <h3 className="h6 mb-1 fw-bold">
                                                    <Link
                                                        to={`/tin-tuc/${item.id}`}
                                                        state={{ article: item }}
                                                        className="text-decoration-none text-dark hover-link"
                                                    >
                                                        {item.title}
                                                    </Link>
                                                </h3>
                                                <small className="text-secondary">
                                                    <i className="bi bi-clock me-1" />
                                                    {new Date(item.pubDate).toLocaleDateString("vi-VN")}
                                                </small>
                                            </div>

                                            <Link
                                                to={`/tin-tuc/${item.id}`}
                                                state={{ article: item }}
                                                className="btn btn-sm btn-outline-primary flex-shrink-0"
                                            >
                                                Đọc tin
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
