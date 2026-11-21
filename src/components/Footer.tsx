import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

export function Footer() {
  return (
    <footer className="bg-light border-top pt-4 mt-auto">
      <div className="container">

        <div className="row row-cols-2 row-cols-md-4">
          <div className="col">
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="link-dark text-decoration-none">Trang chủ</Link></li>
              <li className="mb-2"><Link to="/tin-tuc" className="link-dark text-decoration-none">Tin tức</Link></li>
              <li className="mb-2"><Link to="/lich-thi-dau" className="link-dark text-decoration-none">Lịch thi đấu</Link></li>
              <li className="mb-2"><Link to="/dang-nhap" className="link-dark text-decoration-none">Đăng nhập</Link></li>
            </ul>
          </div>

          <div className="col">
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#" className="link-dark text-decoration-none">Trong nước</a></li>
              <li className="mb-2"><a href="#" className="link-dark text-decoration-none">Ngoài nuoc</a></li>
              <li className="mb-2"><a href="#" className="link-dark text-decoration-none">Đội tuyển</a></li>
              <li className="mb-2"><a href="#" className="link-dark text-decoration-none">Chuyển nhượng</a></li>
            </ul>
          </div>

          <div className="col">
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#" className="link-dark text-decoration-none">Ngoại hạng Anh</a></li>
              <li className="mb-2"><a href="#" className="link-dark text-decoration-none">Quỷ đỏ (MU)</a></li>
              <li className="mb-2"><a href="#" className="link-dark text-decoration-none">Lukaku</a></li>
              <li className="mb-2"><a href="#" className="link-dark text-decoration-none">World Cup</a></li>
            </ul>
          </div>

          <div className="col">
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#" className="link-dark text-decoration-none">Giới thiệu</a></li>
              <li className="mb-2"><a href="#" className="link-dark text-decoration-none">Liên hệ</a></li>
              <li className="mb-2"><a href="#" className="link-dark text-decoration-none">Điều khoản</a></li>
              <li className="mb-2"><a href="#" className="link-dark text-decoration-none">Chính sách bảo mật</a></li>
            </ul>
          </div>
        </div>

        <hr />


        <div className="row g-3 pb-4">
          <div className="col-md-2 mb-3 mb-md-0">
           <Link className="navbar-brand d-flex align-items-center py-1" to="/">
             <img src={logo} alt="Tin Bóng Đá" height="120" />
           </Link>
          </div>
          

          <div className="col-md-6 small">
            <p className="mb-1">Trường Đại học Nông Lâm TP.HCM</p>
            <p className="mb-1">Lập trình Frontend</p>
            <p className="mb-1">Email: lienhe@tinbongda.vn</p>
            <p className="mb-1">SĐT: 0123 456 789</p>
            <p className="mb-0 text-secondary">&copy; 2026 Tin Bóng Đá.</p>
          </div>

          <div className="col-md-4 text-md-end">
            <p className="small mb-2">Theo dõi mạng xã hội khác qua</p>
            <a href="https://nlu.edu.vn" target="_blank" rel="noreferrer" className=" fs-3 me-2 text-dark" aria-label="Facebook">
              <i className="bi bi-facebook" />
            </a>
            <a href="https://nlu.edu.vn" target="_blank" rel="noreferrer" className=" fs-3 me-2 text-dark" aria-label="YouTube">
              <i className="bi bi-youtube" />
            </a>
            <a href="https://nlu.edu.vn" target="_blank" rel="noreferrer" className=" fs-3 me-2 text-dark" aria-label="TikTok">
              <i className="bi bi-tiktok" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}