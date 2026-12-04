import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { closeAuthPrompt } from "../store/authSlice";

export default function AuthPromptModal() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authPrompt = useAppSelector((state) => state.auth.authPrompt);

  if (!authPrompt.isOpen) return null;

  const handleClose = () => {
    dispatch(closeAuthPrompt());
  };

  const handleGoToLogin = () => {
    const redirectFrom = authPrompt.redirectFrom || "/";
    const message = authPrompt.message;
    dispatch(closeAuthPrompt());
    navigate("/dang-nhap", {
      state: {
        from: { pathname: redirectFrom },
        message,
      },
    });
  };

  return (
    <>
      <div
        className="modal fade show d-block"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        onClick={handleClose}
        style={{ backgroundColor: "rgba(0, 0, 0, 0.55)", zIndex: 1055 }}
      >
        <div
          className="modal-dialog modal-dialog-centered"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
            <div className="modal-header border-bottom-0 pb-0">
              <h5 className="modal-title fw-bold d-flex align-items-center gap-2">
                <i className="bi bi-shield-lock-fill text-warning" />
                Yêu cầu đăng nhập
              </h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Đóng"
                onClick={handleClose}
              />
            </div>
            <div className="modal-body py-3">
              <p className="mb-0 text-secondary">{authPrompt.message}</p>
            </div>
            <div className="modal-footer border-top-0 pt-0 gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary px-3"
                onClick={handleClose}
              >
                Để sau, xem tiếp
              </button>
              <button
                type="button"
                className="btn btn-primary fw-semibold px-3"
                onClick={handleGoToLogin}
              >
                <i className="bi bi-box-arrow-in-right me-1" />
                Đăng nhập ngay
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
