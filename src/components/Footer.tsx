import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";
import { useAppSelector } from "../store/hooks";
import { CATEGORIES } from "../data/categories";

export function Footer() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return (
    <footer className="bg-light border-top pt-4 mt-auto">
      <div className="container">
        <div className="row row-cols-2 row-cols-md-4 g-3">
          <div className="col">
            <h6 className="fw-bold text-success small text-uppercase mb-2">Điều hướng</h6>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <Link to="/" className="link-dark text-decoration-none">Trang chủ</Link>
              </li>
              <li className="mb-2">
                <Link to="/tin-tuc" className="link-dark text-decoration-none">Tin tức</Link>
              </li>
              <li className="mb-2">
                <Link to="/lich-thi-dau" className="link-dark text-decoration-none">Lịch thi đấu & BXH</Link>
              </li>
              <li className="mb-2">
                <Link to="/yeu-thich" className="link-dark text-decoration-none">Bài viết yêu thích</Link>
              </li>
              <li className="mb-2">
                <Link to="/lich-su" className="link-dark text-decoration-none">Lịch sử đọc báo</Link>
              </li>
            </ul>
          </div>

          <div className="col">
            <h6 className="fw-bold text-success small text-uppercase mb-2">Chuyên mục</h6>
            <ul className="list-unstyled small">
              {CATEGORIES.slice(0, 5).map((c) => (
                <li className="mb-2" key={c.id}>
                  <Link to={"/danh-muc/" + c.id} className="link-dark text-decoration-none">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li className="mb-2">
                <Link to="/danh-muc" className="link-dark text-decoration-none fw-semibold">
                  Xem tất cả danh mục →
                </Link>
              </li>
            </ul>
          </div>

          <div className="col">
            <h6 className="fw-bold text-success small text-uppercase mb-2">Giải đấu & CLB</h6>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <Link to="/tin-tuc?q=Ngoại hạng Anh" className="link-dark text-decoration-none">Ngoại hạng Anh</Link>
              </li>
              <li className="mb-2">
                <Link to="/tin-tuc?q=Manchester United" className="link-dark text-decoration-none">Quỷ đỏ (MU)</Link>
              </li>
              <li className="mb-2">
                <Link to="/tin-tuc?q=Champions League" className="link-dark text-decoration-none">Champions League</Link>
              </li>
              <li className="mb-2">
                <Link to="/tin-tuc?q=World Cup" className="link-dark text-decoration-none">World Cup</Link>
              </li>
            </ul>
          </div>

          <div className="col">
            <h6 className="fw-bold text-success small text-uppercase mb-2">Tài khoản & Hỗ trợ</h6>
            <ul className="list-unstyled small">
              <li className="mb-2">
                {isAuthenticated ? (
                  <Link to="/ho-so" className="link-dark text-decoration-none">Hồ sơ cá nhân</Link>
                ) : (
                  <Link to="/dang-nhap" className="link-dark text-decoration-none">Đăng nhập</Link>
                )}
              </li>
              <li className="mb-2">
                <Link to="/dang-ky" className="link-dark text-decoration-none">Đăng ký thành viên</Link>
              </li>
              <li className="mb-2">
                <Link to="/gioi-thieu" className="link-dark text-decoration-none">Giới thiệu</Link>
              </li>
              <li className="mb-2">
                <Link to="/lien-he" className="link-dark text-decoration-none">Liên hệ góp ý</Link>
              </li>
              <li className="mb-2">
                <Link to="/dieu-khoan" className="link-dark text-decoration-none">Điều khoản và chính sách</Link>
              </li>
            </ul>
          </div>
        </div>

        <hr />

        <div className="row g-3 pb-4 align-items-center">
          <div className="col-md-2 mb-3 mb-md-0">
            <Link className="navbar-brand d-flex align-items-center py-1" to="/">
              <img src={logo} alt="Tin Bóng Đá" height="100" />
            </Link>
          </div>

          <div className="col-md-6 small">
            <p className="mb-1 fw-semibold">Trường Đại học Nông Lâm TP.HCM</p>
            <p className="mb-1">Đồ án Lập trình Frontend — Tin Bóng Đá 24/7</p>
            <p className="mb-1">Email: lienhe@tinbongda.vn · SĐT: 0123 456 789</p>
            <p className="mb-0 text-secondary">&copy; 2026 Tin Bóng Đá. All rights reserved.</p>
          </div>

          <div className="col-md-4 text-md-end">
            <p className="small mb-2">Theo dõi mạng xã hội qua</p>
            <a href="https://nlu.edu.vn" target="_blank" rel="noreferrer" className="fs-3 me-3 text-dark" aria-label="Facebook">
              <i className="bi bi-facebook" />
            </a>
            <a href="https://nlu.edu.vn" target="_blank" rel="noreferrer" className="fs-3 me-3 text-dark" aria-label="YouTube">
              <i className="bi bi-youtube" />
            </a>
            <a href="https://nlu.edu.vn" target="_blank" rel="noreferrer" className="fs-3 text-dark" aria-label="TikTok">
              <i className="bi bi-tiktok" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}