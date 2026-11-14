import { useLocation, useNavigate } from "react-router-dom";
import { useFavorites } from "../hooks/useFavorites";
import type { NewsItem } from "../types/news";

export default function SaveButton({ item }: { item: NewsItem }) {
  const { user, isFavorite, toggle } = useFavorites();
  const navigate = useNavigate();
  const location = useLocation(); // vi tri trang hien tai, de khi chua dang nhap thi quay ve trang nay sau khi dang nhap xong

  const saved = isFavorite(item.id);

  // set up nut luu va da luu
  let buttonClass = "btn btn-sm btn-outline-success";
  let iconClass = "bi bi-bookmark me-1";
  let label = "Lưu";

  if (saved) {
    buttonClass = "btn btn-sm btn-success";
    iconClass = "bi bi-bookmark-fill me-1";
    label = "Đã lưu";
  }

  function handleClick() {
    // check dang nhap
    if (!user) {
      navigate("/dang-nhap", { state: { from: location } });
      return;
    }
    // luu va bo luu
    toggle(item);
  }

  return (
    <button type="button" className={buttonClass} onClick={handleClick}>
      <i className={iconClass} />
      {label}
    </button>
  );
}