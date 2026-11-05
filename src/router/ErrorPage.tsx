import { Link } from "react-router-dom";

export default function ErrorPage() {
    return (
        <div className="container py-5 text-center min-vh-50 d-flex flex-column justify-content-center align-items-center">
            <div className="display-1 fw-bold text-success mb-2">404</div>
            <h1 className="h3 mb-3">Không tìm thấy trang</h1>
            <p className="text-secondary mb-4" style={{ maxWidth: "480px" }}>
                Trang bạn đang tìm kiếm không tồn tại, đã bị xóa hoặc đường dẫn đã thay đổi.
            </p>
            <Link to="/" className="btn btn-success px-4 py-2">
                <i className="bi bi-house-door me-2" />
                Về trang chủ
            </Link>
        </div>
    );
}

