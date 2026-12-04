import type { CommentItem } from "../types/comment";
import type { User } from "../types/auth";

const COMMENTS_STORAGE_KEY = "football_news_comments";

function loadAllComments(): CommentItem[] {
    try {
        const raw = localStorage.getItem(COMMENTS_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveAllComments(comments: CommentItem[]): void {
    try {
        localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(comments));
    } catch (err) {
        console.error("Lỗi khi lưu bình luận:", err);
    }
}

export function getCommentsByArticle(articleId: string): CommentItem[] {
    return loadAllComments()
        .filter((c) => c.articleId === articleId)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function addArticleComment(
    articleId: string,
    user: User,
    content: string
): CommentItem {
    const newComment: CommentItem = {
        id: `cmt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        articleId,
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        userRole: user.role,
        content: content.trim(),
        createdAt: new Date().toISOString(),
    };

    const all = loadAllComments();
    saveAllComments([newComment, ...all]);
    return newComment;
}

export function deleteArticleComment(commentId: string): void {
    const all = loadAllComments().filter((c) => c.id !== commentId);
    saveAllComments(all);
}

