import { Link } from "react-router-dom";
import { useFavorites } from "../hooks/useFavorites";
import NewsCard from "../components/NewsCard";

export default function Favorites() {
  const { favorites } = useFavorites();


  if (favorites.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h1 className="h3 mb-3">Bài viết yêu thích</h1>
        <p className="text-secondary">Bạn chưa lưu bài viết nào.</p>
        <Link to="/tin-tuc" className="btn btn-success">
          Xem tin tức
        </Link>
      </div>
    );
  }


  return (
    <div className="container py-4">
      <h1 className="h3 mb-1">Bài viết yêu thích</h1>
      <p className="text-secondary mb-4">Bạn đã lưu {favorites.length} bài viết.</p>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {favorites.map((item) => (
          <div className="col" key={item.id}>
            <NewsCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}