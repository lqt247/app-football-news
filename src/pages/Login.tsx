import { Link } from "react-router-dom";

export default function Login() {
  return (
      <div className="container min-vh-100 d-flex flex-column justify-content-center align-items-center py-4">
        <div className="card shadow-sm border-0 p-4 w-100" style={{ maxWidth: 380 }}>
          <h2 className="h4 text-center mb-3">Đăng Nhập Hệ Thống</h2>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="mb-3">
              <label className="form-label small text-secondary">Tài khoản</label>
              <input className="form-control" type="text" placeholder="Nhập tài khoản hoặc email" />
            </div>
            <div className="mb-3">
              <label className="form-label small text-secondary">Mật khẩu</label>
              <input className="form-control" type="password" placeholder="Nhập mật khẩu" />
            </div>
            <button className="btn btn-primary w-100 mb-3" type="submit">
              Đăng nhập
            </button>
          </form>
          <div className="text-center small text-secondary">
            Chưa có tài khoản?{" "}
            <Link to="/dang-ky" className="text-decoration-none fw-semibold">
              Đăng ký ngay
            </Link>
          </div>
          <hr className="my-3" />
          <div className="text-center">
            <Link to="/" className="text-secondary small text-decoration-none">
              <i className="bi bi-arrow-left me-1" />
              Về trang chủ
            </Link>
          </div>
        </div>
      </div>
  );
}
