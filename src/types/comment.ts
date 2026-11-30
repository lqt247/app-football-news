export interface CommentItem {
    id: string;
    articleId: string;
    userId: string;
    userName: string;
    userAvatar?: string;
    userRole?: string;
    content: string;
    createdAt: string;
}

