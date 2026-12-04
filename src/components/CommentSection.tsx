import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import type { CommentItem } from "../types/comment";
import {
    getCommentsByArticle,
    addArticleComment,
    deleteArticleComment,
} from "../services/commentService";

interface CommentSectionProps {
    articleId: string;
}

const MAX_COMMENT_LENGTH = 500;

function formatRelativeTime(isoDate: string): string {
    const diffMs = Date.now() - new Date(isoDate).getTime();
    const diffSec = Math.floor(diffMs / 1000);
    if (diffSec < 60) return "Vừa xong";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin} phút trước`;
    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `${diffHour} giờ trước`;
    return new Date(isoDate).toLocaleString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export default function CommentSection({ articleId }: CommentSectionProps) {
    const location = useLocation();
    const { isAuthenticated, currentUser } = useAppSelector((state) => state.auth);

    const [comments, setComments] = useState<CommentItem[]>(() =>
        getCommentsByArticle(articleId)
    );
    const [content, setContent] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!isAuthenticated || !currentUser) return;

        const trimmed = content.trim();
        if (!trimmed) {
            setError("Vui lòng nhập nội dung bình luận.");
            return;
        }
        if (trimmed.length < 2) {
            setError("Bình luận phải có ít nhất 2 ký tự.");
            return;
        }

        const created = addArticleComment(articleId, currentUser, trimmed);
        setComments((prev) => [created, ...prev]);
        setContent("");
        setError("");
    };

    const handleDelete = (commentId: string) => {
        if (!window.confirm("Bạn có chắc muốn xóa bình luận này?")) return;
        deleteArticleComment(commentId);
        setComments((prev) => prev.filter((c) => c.id !== commentId));
    };

    return (
        <section className="mt-5 pt-4 border-top">
            <div className="d-flex align-items-center justify-content-between mb-3">
                <h2 className="h5 fw-bold mb-0 d-flex align-items-center gap-2">
                    <i className="bi bi-chat-dots-fill text-success" />
                    Bình luận ({comments.length})
                </h2>
            </div>

            {/* Form nhập bình luận hoặc nhắc đăng nhập */}
            {isAuthenticated && currentUser ? (
                <form onSubmit={handleSubmit} className="card border-0 shadow-sm bg-light p-3 mb-4 rounded-3">
                    <div className="d-flex align-items-center gap-2 mb-2">
                        <i className={`bi ${currentUser.avatar || "bi-person-circle"} text-success fs-5`} />
                        <span className="fw-semibold small">{currentUser.name}</span>
                        {currentUser.role && (
                            <span className="badge bg-success-subtle text-success border border-success-subtle small">
                {currentUser.role}
              </span>
                        )}
                    </div>

                    <textarea
                        className={`form-control mb-2 ${error ? "is-invalid" : ""}`}
                        rows={3}
                        maxLength={MAX_COMMENT_LENGTH}
                        placeholder="Chia sẻ nhận định của bạn về bài viết này..."
                        value={content}
                        onChange={(e) => {
                            setContent(e.target.value);
                            if (error) setError("");
                        }}
                    />
                    {error && <div className="invalid-feedback d-block mb-2">{error}</div>}

                    <div className="d-flex justify-content-between align-items-center">
                        <small className="text-secondary">
                            {content.length}/{MAX_COMMENT_LENGTH} ký tự
                        </small>
                        <button
                            type="submit"
                            className="btn btn-success btn-sm px-3 fw-semibold"
                            disabled={!content.trim()}
                        >
                            <i className="bi bi-send-fill me-1" />
                            Gửi bình luận
                        </button>
                    </div>
                </form>
            ) : (
                <div className="card border-0 shadow-sm bg-light p-4 text-center mb-4 rounded-3">
                    <i className="bi bi-chat-square-text fs-2 text-secondary opacity-50 mb-2" />
                    <p className="text-secondary small mb-3">
                        Vui lòng đăng nhập để tham gia bình luận và thảo luận cùng người hâm mộ.
                    </p>
                    <div>
                        <Link
                            to="/dang-nhap"
                            state={{
                                from: location,
                                message: "Vui lòng đăng nhập để tham gia bình luận bài viết.",
                            }}
                            className="btn btn-primary btn-sm fw-semibold px-3"
                        >
                            <i className="bi bi-box-arrow-in-right me-1" />
                            Đăng nhập để bình luận
                        </Link>
                    </div>
                </div>
            )}

            {/* Danh sách bình luận */}
            {comments.length === 0 ? (
                <div className="text-center py-4 text-secondary small">
                    <i className="bi bi-chat-left me-1" />
                    Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ ý kiến!
                </div>
            ) : (
                <div className="d-flex flex-column gap-3">
                    {comments.map((cmt) => {
                        const canDelete =
                            currentUser &&
                            (currentUser.id === cmt.userId || currentUser.role === "Quản trị viên");

                        return (
                            <div
                                key={cmt.id}
                                className="card border-0 shadow-sm p-3 rounded-3 bg-white"
                            >
                                <div className="d-flex justify-content-between align-items-start gap-2">
                                    <div className="d-flex align-items-center gap-2">
                                        <div
                                            className="rounded-circle bg-success-subtle text-success d-flex align-items-center justify-content-center flex-shrink-0"
                                            style={{ width: 36, height: 36 }}
                                        >
                                            <i className={`bi ${cmt.userAvatar || "bi-person-circle"} fs-5`} />
                                        </div>
                                        <div>
                                            <div className="d-flex align-items-center gap-2 flex-wrap">
                                                <span className="fw-bold small">{cmt.userName}</span>
                                                {cmt.userRole && (
                                                    <span className="badge bg-secondary-subtle text-secondary small" style={{ fontSize: "0.7rem" }}>
                            {cmt.userRole}
                          </span>
                                                )}
                                            </div>
                                            <small className="text-secondary" style={{ fontSize: "0.75rem" }}>
                                                <i className="bi bi-clock me-1" />
                                                {formatRelativeTime(cmt.createdAt)}
                                            </small>
                                        </div>
                                    </div>

                                    {canDelete && (
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-link text-danger p-0 text-decoration-none"
                                            onClick={() => handleDelete(cmt.id)}
                                            title="Xóa bình luận"
                                            aria-label="Xóa bình luận"
                                        >
                                            <i className="bi bi-trash3" />
                                        </button>
                                    )}
                                </div>

                                <p className="mb-0 mt-2 small lh-base text-break" style={{ whiteSpace: "pre-line" }}>
                                    {cmt.content}
                                </p>
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
}

