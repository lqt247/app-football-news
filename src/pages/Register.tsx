import { useState, useEffect, type FormEvent, type ChangeEvent, type FocusEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { registerThunk, clearAuthStatus } from "../store/authSlice";

export default function Register() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const { loading, error, successMessage } = useAppSelector((state) => state.auth);

    // Form state
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        agreeTerms: true,
    });

    const [errors, setErrors] = useState<{
        name?: string;
        email?: string;
        password?: string;
        confirmPassword?: string;
        agreeTerms?: string;
    }>({});

    const [touched, setTouched] = useState<{
        name?: boolean;
        email?: boolean;
        password?: boolean;
        confirmPassword?: boolean;
        agreeTerms?: boolean;
    }>({});

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [registeredSuccessfully, setRegisteredSuccessfully] = useState(false);

    useEffect(() => {
        dispatch(clearAuthStatus());
        return () => {
            dispatch(clearAuthStatus());
        };
    }, [dispatch]);

    // Validation function
    const validateField = (field: keyof typeof formData, value: string | boolean): string | undefined => {
        switch (field) {
            case "name": {
                const val = String(value).trim();
                if (!val) return "Vui lòng nhập họ và tên.";
                if (val.length < 2) return "Họ và tên phải có tối thiểu 2 ký tự.";
                return undefined;
            }
            case "email": {
                const val = String(value).trim();
                if (!val) return "Vui lòng nhập địa chỉ email.";
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(val)) return "Email không hợp lệ (ví dụ: user@example.com).";
                return undefined;
            }
            case "password": {
                const val = String(value);
                if (!val) return "Vui lòng nhập mật khẩu.";
                if (val.length < 6) return "Mật khẩu phải có tối thiểu 6 ký tự.";
                return undefined;
            }
            case "confirmPassword": {
                const val = String(value);
                if (!val) return "Vui lòng xác nhận lại mật khẩu.";
                if (val !== formData.password) return "Mật khẩu xác nhận không khớp.";
                return undefined;
            }
            case "agreeTerms": {
                if (!value) return "Bạn cần đồng ý với điều khoản sử dụng để tiếp tục.";
                return undefined;
            }
            default:
                return undefined;
        }
    };

    const validateAll = (): boolean => {
        const errs: typeof errors = {};
        const nameErr = validateField("name", formData.name);
        const emailErr = validateField("email", formData.email);
        const passErr = validateField("password", formData.password);
        const confirmErr = validateField("confirmPassword", formData.confirmPassword);
        const termsErr = validateField("agreeTerms", formData.agreeTerms);

        if (nameErr) errs.name = nameErr;
        if (emailErr) errs.email = emailErr;
        if (passErr) errs.password = passErr;
        if (confirmErr) errs.confirmPassword = confirmErr;
        if (termsErr) errs.agreeTerms = termsErr;

        setErrors(errs);
        setTouched({
            name: true,
            email: true,
            password: true,
            confirmPassword: true,
            agreeTerms: true,
        });

        return Object.keys(errs).length === 0;
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        const val = type === "checkbox" ? checked : value;

        setFormData((prev) => {
            const updated = {
                ...prev,
                [name]: val,
            };

            // Neu sua password thi can kiem tra lai confirmPassword
            if (name === "password" && prev.confirmPassword) {
                if (updated.confirmPassword && updated.confirmPassword !== value) {
                    setErrors((err) => ({ ...err, confirmPassword: "Mật khẩu xác nhận không khớp." }));
                } else {
                    setErrors((err) => ({ ...err, confirmPassword: undefined }));
                }
            }

            return updated;
        });

        if (errors[name as keyof typeof errors]) {
            setErrors((prev) => ({
                ...prev,
                [name]: undefined,
            }));
        }
    };

    const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
        const field = e.target.name as keyof typeof formData;
        setTouched((prev) => ({ ...prev, [field]: true }));
        const err = validateField(field, formData[field]);
        setErrors((prev) => ({ ...prev, [field]: err }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!validateAll()) return;

        const result = await dispatch(
            registerThunk({
                name: formData.name,
                email: formData.email,
                password: formData.password,
            })
        );

        if (registerThunk.fulfilled.match(result)) {
            setRegisteredSuccessfully(true);
        }
    };

    return (
        <div className="container min-vh-100 d-flex flex-column justify-content-center align-items-center py-4">
            <div className="card shadow-sm border-0 p-4 w-100" style={{ maxWidth: 420 }}>
                <div className="text-center mb-3">
                    <i className="bi bi-person-plus-fill text-success fs-1" />
                    <h2 className="h4 fw-bold mt-2 mb-1">Tạo Tài Khoản Mới</h2>
                    <p className="text-secondary small mb-0">Tham gia cộng đồng người yêu thích tin tức bóng đá</p>
                </div>

                {/* Thông báo lỗi */}
                {error && (
                    <div className="alert alert-danger d-flex align-items-center py-2 px-3 small mb-3" role="alert">
                        <i className="bi bi-exclamation-triangle-fill me-2 fs-6 flex-shrink-0" />
                        <div>{error}</div>
                    </div>
                )}

                {/* Màn hình thông báo đăng ký thành công */}
                {registeredSuccessfully ? (
                    <div className="text-center py-3">
                        <div className="alert alert-success py-3 px-3 mb-3" role="alert">
                            <i className="bi bi-check-circle-fill text-success fs-2 d-block mb-2" />
                            <div className="fw-semibold mb-1">Đăng ký thành công!</div>
                            <div className="small text-secondary">{successMessage}</div>
                        </div>
                        <button
                            className="btn btn-primary w-100 fw-semibold py-2 mb-3"
                            onClick={() =>
                                navigate("/dang-nhap", {
                                    state: { registeredEmail: formData.email },
                                })
                            }
                        >
                            <i className="bi bi-box-arrow-in-right me-1" />
                            Chuyển đến trang Đăng nhập
                        </button>
                        <Link to="/" className="text-secondary small text-decoration-none">
                            <i className="bi bi-arrow-left me-1" />
                            Về trang chủ
                        </Link>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} noValidate>
                        {/* Họ và tên */}
                        <div className="mb-3">
                            <label className="form-label small fw-semibold text-secondary">
                                Họ và tên <span className="text-danger">*</span>
                            </label>
                            <div className="input-group has-validation">
                <span className="input-group-text bg-light text-secondary">
                  <i className="bi bi-person" />
                </span>
                                <input
                                    name="name"
                                    className={`form-control ${
                                        touched.name && errors.name
                                            ? "is-invalid"
                                            : touched.name && !errors.name && formData.name
                                                ? "is-valid"
                                                : ""
                                    }`}
                                    type="text"
                                    placeholder="Ví dụ: Nguyễn Văn A"
                                    value={formData.name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    disabled={loading}
                                    autoComplete="name"
                                />
                                {touched.name && errors.name && (
                                    <div className="invalid-feedback">{errors.name}</div>
                                )}
                            </div>
                        </div>

                        {/* Email */}
                        <div className="mb-3">
                            <label className="form-label small fw-semibold text-secondary">
                                Địa chỉ Email <span className="text-danger">*</span>
                            </label>
                            <div className="input-group has-validation">
                <span className="input-group-text bg-light text-secondary">
                  <i className="bi bi-envelope" />
                </span>
                                <input
                                    name="email"
                                    className={`form-control ${
                                        touched.email && errors.email
                                            ? "is-invalid"
                                            : touched.email && !errors.email && formData.email
                                                ? "is-valid"
                                                : ""
                                    }`}
                                    type="email"
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    disabled={loading}
                                    autoComplete="email"
                                />
                                {touched.email && errors.email && (
                                    <div className="invalid-feedback">{errors.email}</div>
                                )}
                            </div>
                        </div>

                        {/* Mật khẩu */}
                        <div className="mb-3">
                            <label className="form-label small fw-semibold text-secondary">
                                Mật khẩu <span className="text-danger">*</span>
                            </label>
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
                                    placeholder="Tối thiểu 6 ký tự"
                                    value={formData.password}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    disabled={loading}
                                    autoComplete="new-password"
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

                        {/* Xác nhận mật khẩu */}
                        <div className="mb-3">
                            <label className="form-label small fw-semibold text-secondary">
                                Xác nhận lại mật khẩu <span className="text-danger">*</span>
                            </label>
                            <div className="input-group has-validation">
                <span className="input-group-text bg-light text-secondary">
                  <i className="bi bi-shield-check" />
                </span>
                                <input
                                    name="confirmPassword"
                                    className={`form-control ${
                                        touched.confirmPassword && errors.confirmPassword
                                            ? "is-invalid"
                                            : touched.confirmPassword &&
                                            !errors.confirmPassword &&
                                            formData.confirmPassword
                                                ? "is-valid"
                                                : ""
                                    }`}
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Nhập lại mật khẩu vừa nhập"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    disabled={loading}
                                    autoComplete="new-password"
                                />
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    tabIndex={-1}
                                    title={showConfirmPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                                >
                                    <i className={`bi ${showConfirmPassword ? "bi-eye-slash" : "bi-eye"}`} />
                                </button>
                                {touched.confirmPassword && errors.confirmPassword && (
                                    <div className="invalid-feedback">{errors.confirmPassword}</div>
                                )}
                            </div>
                        </div>

                        {/* Đồng ý điều khoản */}
                        <div className="mb-3">
                            <div className="form-check has-validation">
                                <input
                                    className={`form-check-input ${
                                        touched.agreeTerms && errors.agreeTerms ? "is-invalid" : ""
                                    }`}
                                    type="checkbox"
                                    id="agreeTerms"
                                    name="agreeTerms"
                                    checked={formData.agreeTerms}
                                    onChange={handleChange}
                                    disabled={loading}
                                />
                                <label className="form-check-label small text-secondary" htmlFor="agreeTerms">
                                    Tôi đồng ý với{" "}
                                    <span className="text-primary text-decoration-underline" role="button">
                    Điều khoản sử dụng
                  </span>{" "}
                                    &{" "}
                                    <span className="text-primary text-decoration-underline" role="button">
                    Chính sách bảo mật
                  </span>
                                </label>
                                {touched.agreeTerms && errors.agreeTerms && (
                                    <div className="invalid-feedback d-block">{errors.agreeTerms}</div>
                                )}
                            </div>
                        </div>

                        {/* Nút Submit */}
                        <button
                            className="btn btn-success w-100 mb-3 fw-semibold py-2 shadow-sm"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" />
                                    Đang xử lý đăng ký...
                                </>
                            ) : (
                                <>
                                    <i className="bi bi-person-check me-1" />
                                    Đăng ký tài khoản
                                </>
                            )}
                        </button>

                        <div className="text-center small text-secondary">
                            Đã có tài khoản?{" "}
                            <Link to="/dang-nhap" className="text-decoration-none fw-semibold">
                                Đăng nhập
                            </Link>
                        </div>

                        <hr className="my-3" />

                        <div className="text-center">
                            <Link to="/" className="text-secondary small text-decoration-none d-inline-flex align-items-center">
                                <i className="bi bi-arrow-left me-1" />
                                Về trang chủ
                            </Link>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
