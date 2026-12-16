import { useState, useEffect, type FormEvent, type ChangeEvent, type FocusEvent } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loginThunk, clearAuthStatus, logout } from "../store/authSlice";

interface LocationState {
  from?: { pathname: string; search?: string };
  registeredEmail?: string;
  message?: string;
}

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { isAuthenticated, currentUser, loading, error, successMessage } = useAppSelector(
    (state) => state.auth
  );

  const locState = (location.state as LocationState) || {};
  const redirectPath = locState.from
    ? `${locState.from.pathname}${locState.from.search || ""}`
    : "/";

  // Form State
  const [formData, setFormData] = useState({
    identifier: locState.registeredEmail || "",
    password: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});
  const [touched, setTouched] = useState<{ identifier?: boolean; password?: boolean }>({});
  const [showPassword, setShowPassword] = useState(false);
  const [justLoggedIn, setJustLoggedIn] = useState(false);

  // Clear auth status khi mount hoặc unmount
  useEffect(() => {
    dispatch(clearAuthStatus());
    return () => {
      dispatch(clearAuthStatus());
    };
  }, [dispatch]);

  // Chỉ tự động chuyển hướng khi người dùng vừa đăng nhập thành công tại trang này
  useEffect(() => {
    if (justLoggedIn && isAuthenticated && !loading) {
      const timer = setTimeout(() => {
        navigate(redirectPath, { replace: true });
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [justLoggedIn, isAuthenticated, loading, navigate, redirectPath]);

  // Validation function
  const validateField = (field: "identifier" | "password", value: string): string | undefined => {
    if (field === "identifier") {
      const trimmed = value.trim();
      if (!trimmed) return "Vui lòng nhập email hoặc tên tài khoản.";
      if (trimmed.length < 3) return "Tài khoản phải có ít nhất 3 ký tự.";
      if (trimmed.includes("@")) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmed)) {
          return "Địa chỉ email không đúng định dạng.";
        }
      }
    }

    if (field === "password") {
      if (!value) return "Vui lòng nhập mật khẩu.";
      if (value.length < 6) return "Mật khẩu phải có tối thiểu 6 ký tự.";
    }

    return undefined;
  };

  const validateAll = (): boolean => {
    const errs: { identifier?: string; password?: string } = {};
    const idErr = validateField("identifier", formData.identifier);
    const passErr = validateField("password", formData.password);

    if (idErr) errs.identifier = idErr;
    if (passErr) errs.password = passErr;

    setErrors(errs);
    setTouched({ identifier: true, password: true });
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name as "identifier" | "password"]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    const field = e.target.name as "identifier" | "password";
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateAll()) return;

    const result = await dispatch(
      loginThunk({
        identifier: formData.identifier,
        password: formData.password,
      })
    );

    if (loginThunk.fulfilled.match(result)) {
      setJustLoggedIn(true);
    }
  };

  // Điền nhanh tài khoản mẫu
  const handleQuickFill = (identifier: string, pass: string) => {
    setFormData({
      identifier,
      password: pass,
      rememberMe: true,
    });
    setErrors({});
  };

  // Nếu người dùng vừa đăng nhập thành công -> hiển thị trạng thái đang chuyển hướng
  if (justLoggedIn && isAuthenticated && currentUser) {
    return (
      <div className="container min-vh-100 d-flex flex-column justify-content-center align-items-center py-4">
        <div className="card shadow-sm border-0 p-4 w-100 text-center" style={{ maxWidth: 420 }}>
          <div className="text-success mb-3">
            <i className="bi bi-check-circle-fill fs-1" />
          </div>
          <h4 className="fw-bold mb-2">Đăng Nhập Thành Công!</h4>
          <p className="text-secondary small mb-3">
            Xin chào <strong className="text-dark">{currentUser.name}</strong>, đang chuyển hướng...
          </p>
          <div className="d-flex justify-content-center">
            <div className="spinner-border spinner-border-sm text-success" role="status" />
          </div>
        </div>
      </div>
    );
  }

  // Nếu người dùng đã đăng nhập sẵn trước khi vào trang /dang-nhap (không tự chuyển hướng)
  if (isAuthenticated && currentUser) {
    return (
      <div className="container min-vh-100 d-flex flex-column justify-content-center align-items-center py-4">
        <div className="card shadow-sm border-0 p-4 w-100 text-center" style={{ maxWidth: 420 }}>
          <div className="text-success mb-3">
            <i className="bi bi-check-circle-fill fs-1" />
          </div>
          <h4 className="fw-bold mb-2">Đã Đăng Nhập</h4>
          <p className="text-secondary small mb-4">
            Bạn hiện đang đăng nhập với tài khoản:{" "}
            <strong className="text-dark">{currentUser.name}</strong> ({currentUser.email})
          </p>
          <div className="d-grid gap-2">
            <Link to="/" className="btn btn-primary">
              <i className="bi bi-house me-1" />
              Về trang chủ
            </Link>
            <Link to="/ho-so" className="btn btn-outline-success">
              <i className="bi bi-person-circle me-1" />
              Hồ sơ cá nhân
            </Link>
            <button
              className="btn btn-outline-danger"
              onClick={() => {
                setJustLoggedIn(false);
                dispatch(logout());
              }}
            >
              <i className="bi bi-box-arrow-right me-1" />
              Đăng xuất
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container min-vh-100 d-flex flex-column justify-content-center align-items-center py-4">
      <div className="card shadow-sm border-0 p-4 w-100" style={{ maxWidth: 420 }}>
        <div className="text-center mb-3">
          <i className="bi bi-shield-lock-fill text-primary fs-1" />
          <h2 className="h4 fw-bold mt-2 mb-1">Đăng Nhập Hệ Thống</h2>
          <p className="text-secondary small mb-0">Cập nhật tin tức bóng đá và thảo luận sôi nổi</p>
        </div>

        {/* Thông báo lỗi */}
        {error && (
          <div className="alert alert-danger d-flex align-items-center py-2 px-3 small mb-3" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2 fs-6 flex-shrink-0" />
            <div>{error}</div>
          </div>
        )}

        {/* Nhắc nhở đăng nhập từ các chức năng yêu cầu xác thực */}
        {locState.message && !error && !successMessage && (
          <div className="alert alert-warning d-flex align-items-center py-2 px-3 small mb-3" role="alert">
            <i className="bi bi-shield-exclamation me-2 fs-6 flex-shrink-0 text-warning" />
            <div>{locState.message}</div>
          </div>
        )}

        {/* Thông báo thành công */}
        {successMessage && (
          <div className="alert alert-success d-flex align-items-center py-2 px-3 small mb-3" role="alert">
            <i className="bi bi-check-circle-fill me-2 fs-6 flex-shrink-0" />
            <div>{successMessage}</div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Tài khoản / Email */}
          <div className="mb-3">
            <label className="form-label small fw-semibold text-secondary">
              Tài khoản hoặc Email <span className="text-danger">*</span>
            </label>
            <div className="input-group has-validation">
              <span className="input-group-text bg-light text-secondary">
                <i className="bi bi-person" />
              </span>
              <input
                name="identifier"
                className={`form-control ${
                  touched.identifier && errors.identifier
                    ? "is-invalid"
                    : touched.identifier && !errors.identifier && formData.identifier
                    ? "is-valid"
                    : ""
                }`}
                type="text"
                placeholder="Nhập email hoặc tên tài khoản"
                value={formData.identifier}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={loading}
                autoComplete="username"
              />
              {touched.identifier && errors.identifier && (
                <div className="invalid-feedback">{errors.identifier}</div>
              )}
            </div>
          </div>

          {/* Mật khẩu */}
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <label className="form-label small fw-semibold text-secondary mb-0">
                Mật khẩu <span className="text-danger">*</span>
              </label>
            </div>
            <div className="input-group has-validation">
              <span className="input-group-text bg-light text-secondary">
                <i className="bi bi-key" />
              </span>
              <input
                name="password"
                className={`form-control ${
                  touched.password && errors.password
                    ? "is-invalid"
                    : touched.password && !errors.password && formData.password
                    ? "is-valid"
                    : ""
                }`}
                type={showPassword ? "text" : "password"}
                placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={loading}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                title={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              >
                <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`} />
              </button>
              {touched.password && errors.password && (
                <div className="invalid-feedback">{errors.password}</div>
              )}
            </div>
          </div>

          {/* Ghi nhớ đăng nhập */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="rememberMe"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                disabled={loading}
              />
              <label className="form-check-label small text-secondary" htmlFor="rememberMe">
                Ghi nhớ đăng nhập
              </label>
            </div>
          </div>

          {/* Nút Submit */}
          <button
            className="btn btn-primary w-100 mb-3 fw-semibold py-2 shadow-sm"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" />
                Đang xác thực...
              </>
            ) : (
              <>
                <i className="bi bi-box-arrow-in-right me-1" />
                Đăng nhập
              </>
            )}
          </button>
        </form>

        {/* Tài khoản dùng thử / Demo Quick Fill */}
        <div className="bg-light p-2 rounded mb-3 border">
          <div className="small fw-semibold text-secondary mb-1">
            <i className="bi bi-info-circle me-1" />
            Tài khoản mẫu để thử nghiệm:
          </div>
          <div className="d-flex gap-2 flex-wrap">
            <button
              type="button"
              className="btn btn-sm btn-outline-primary py-0 px-2 small"
              onClick={() => handleQuickFill("admin@example.com", "password123")}
              disabled={loading}
            >
              Admin (password123)
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary py-0 px-2 small"
              onClick={() => handleQuickFill("demo@gmail.com", "123456")}
              disabled={loading}
            >
              Demo (123456)
            </button>
          </div>
        </div>

        <div className="text-center small text-secondary">
          Chưa có tài khoản?{" "}
          <Link to="/dang-ky" className="text-decoration-none fw-semibold">
            Đăng ký ngay
          </Link>
        </div>

        <hr className="my-3" />

        <div className="text-center">
          <Link to="/" className="text-secondary small text-decoration-none d-inline-flex align-items-center">
            <i className="bi bi-arrow-left me-1" />
            Về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
