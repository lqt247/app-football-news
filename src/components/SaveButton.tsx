import { useLocation } from "react-router-dom";
import { useFavorites } from "../hooks/useFavorites";
import { useAppDispatch } from "../store/hooks";
import { openAuthPrompt } from "../store/authSlice";
import type { NewsItem } from "../types/news";

export default function SaveButton({ item }: { item: NewsItem }) {
  const { user, isFavorite, toggle } = useFavorites();
  const dispatch = useAppDispatch();
  const location = useLocation();

  const saved = Boolean(user) && isFavorite(item.id);

  let buttonClass = "btn btn-sm btn-outline-success";
  let iconClass = "bi bi-bookmark me-1";
  let label = "Lưu";

  if (saved) {
    buttonClass = "btn btn-sm btn-success";
    iconClass = "bi bi-bookmark-fill me-1";
    label = "Đã lưu";
  }

  function handleClick() {
    if (!user) {
      dispatch(
        openAuthPrompt({
          message:
            "Bạn cần đăng nhập tài khoản để lưu bài viết vào danh sách yêu thích.",
          redirectFrom: `${location.pathname}${location.search}`,
        })
      );
      return;
    }
    toggle(item);
  }

  return (
    <button type="button" className={buttonClass} onClick={handleClick}>
      <i className={iconClass} />
      {label}
    </button>
  );
}
