import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { clearFavorites } from "../store/favoritesSlice";
import NewsCard from "../components/NewsCard";

export default function Favorites() {
    const dispatch = useAppDispatch();
    const favorites = useAppSelector((state) => state.favorites.items);

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    // Danh sách chuyên mục có trong các bài yêu thích
    const categories = useMemo(() => {
        const set = new Set<string>();
        favorites.forEach((item) => {
            if (item.author) set.add(item.author.trim());
        });
        return Array.from(set);
    }, [favorites]);

    // Lọc theo từ khóa và chuyên mục
    const filteredFavorites = useMemo(() => {
        return favorites.filter((item) => {
            const matchSearch =
                !searchTerm.trim() ||
                item.title.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
                item.description.toLowerCase().includes(searchTerm.trim().toLowerCase());

            const matchCategory =
                selectedCategory === "all" || (item.author && item.author.trim() === selectedCategory);

            return matchSearch && matchCategory;
        });
    }, [favorites, searchTerm, selectedCategory]);

    const handleClearAll = () => {
        if (window.confirm("Bạn có chắc chắn muốn xóa toàn bộ danh sách bài viết đã lưu?")) {
            dispatch(clearFavorites());
        }
    };

    return (
        <div className="container py-4">
            {/* Header Banner */}
            <div className="bg-danger text-white p-4 p-md-5 rounded-4 shadow-sm mb-4 position-relative overflow-hidden">
                <div className="position-absolute end-0 top-50 translate-middle-y opacity-25 pe-4 d-none d-md-block">
                    <i className="bi bi-bookmark-heart-fill" style={{ fontSize: "9rem" }} />
                </div>
                <div className="position-relative" style={{ maxWidth: 650 }}>
          <span className="badge bg-white text-danger fw-bold mb-2 px-3 py-2 rounded-pill d-inline-flex align-items-center">
            <i className="bi bi-heart-fill me-1" />
            Bộ sưu tập cá nhân
          </span>
                    <h1 className="display-6 fw-bold mb-2">Bài Viết Yêu Thích</h1>
                    <p className="lead fs-6 mb-3 text-white-50">
                        Xem lại các bài viết bóng đá nổi bật, phân tích chiến thuật và tin chuyển nhượng bạn đã lưu lại để theo dõi.
                    </p>
                    <div className="d-flex align-items-center gap-2">
            <span className="badge bg-dark bg-opacity-25 px-3 py-2 rounded-pill">
              <i className="bi bi-bookmark-check me-1" />
              Đã lưu {favorites.length} bài viết
            </span>
                    </div>
                </div>
            </div>

            {/* Trạng thái chưa có bài viết nào */}
            {favorites.length === 0 ? (
                <div className="card shadow-sm border-0 p-5 text-center my-4 bg-white rounded-4">
                    <div className="mb-3 text-danger">
                        <i className="bi bi-bookmark-heart fs-1 opacity-50" style={{ fontSize: "4rem" }} />
                    </div>
                    <h3 className="h4 fw-bold mb-2">Chưa Có Bài Viết Yêu Thích</h3>
                    <p className="text-secondary small mb-4 mx-auto" style={{ maxWidth: 450 }}>
                        Bạn chưa lưu bài viết nào. Hãy bấm vào biểu tượng <strong>trái tim</strong> trên các thẻ tin tức ở Trang Chủ hoặc Bản Tin để dễ dàng đọc lại sau này!
                    </p>
                    <div className="d-flex justify-content-center gap-2">
                        <Link to="/tin-tuc" className="btn btn-success px-4 py-2 fw-semibold">
                            <i className="bi bi-newspaper me-1" />
                            Khám phá bản tin bóng đá
                        </Link>
                        <Link to="/" className="btn btn-outline-secondary px-3 py-2">
                            <i className="bi bi-house me-1" />
                            Trang chủ
                        </Link>
                    </div>
                </div>
            ) : (
                <>
                    {/* Thanh tìm kiếm và bộ lọc tin đã lưu */}
                    <div className="card shadow-sm border-0 p-3 mb-4 bg-white rounded-3">
                        <div className="row g-3 align-items-center">
                            <div className="col-12 col-md-6">
                                <div className="input-group">
                  <span className="input-group-text bg-light text-secondary border-end-0">
                    <i className="bi bi-search" />
                  </span>
                                    <input
                                        type="text"
                                        className="form-control bg-light border-start-0"
                                        placeholder="Tìm kiếm trong danh sách đã lưu..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                    {searchTerm && (
                                        <button
                                            className="btn btn-light border-start-0"
                                            onClick={() => setSearchTerm("")}
                                            title="Xóa tìm kiếm"
                                        >
                                            <i className="bi bi-x-circle-fill text-secondary" />
                                        </button>
                                    )}
                                </div>
                            </div>

                            {categories.length > 0 && (
                                <div className="col-6 col-md-4">
                                    <select
                                        className="form-select"
                                        value={selectedCategory}
                                        onChange={(e) => setSelectedCategory(e.target.value)}
                                        aria-label="Lọc theo chuyên mục"
                                    >
                                        <option value="all">Tất cả chuyên mục</option>
                                        {categories.map((c) => (
                                            <option key={c} value={c}>
                                                {c}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div className="col-6 col-md d-flex justify-content-end">
                                <button
                                    type="button"
                                    className="btn btn-outline-danger btn-sm d-inline-flex align-items-center gap-1"
                                    onClick={handleClearAll}
                                    title="Xóa toàn bộ danh sách đã lưu"
                                >
                                    <i className="bi bi-trash3" />
                                    <span>Xóa tất cả</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Thông tin số lượng hiển thị */}
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="small text-secondary">
                            Hiển thị <strong>{filteredFavorites.length}</strong> / <strong>{favorites.length}</strong> bài viết đã lưu
                        </div>
                    </div>

                    {/* Lưới danh sách bài viết */}
                    {filteredFavorites.length === 0 ? (
                        <div className="card shadow-sm border-0 p-4 text-center bg-white my-3">
                            <p className="text-secondary mb-2">Không tìm thấy bài viết nào khớp với từ khóa "{searchTerm}".</p>
                            <div>
                                <button
                                    className="btn btn-sm btn-outline-secondary"
                                    onClick={() => {
                                        setSearchTerm("");
                                        setSelectedCategory("all");
                                    }}
                                >
                                    Xóa bộ lọc
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                            {filteredFavorites.map((item) => (
                                <div className="col" key={item.id}>
                                    <NewsCard item={item} />
                                </div>
                            ))}
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
