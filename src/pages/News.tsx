import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { fetchFootballNews } from "../services/rssAPI";
import { useArticleImage } from "../hooks/useArticleImage";
import type { NewsItem } from "../types/news";
import { NEWS as FALLBACK_NEWS } from "../data/new";
import NewsCard from "../components/NewsCard";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleFavorite } from "../store/favoritesSlice";

// Component hiển thị dạng hàng ngang (List View)
function NewsListItem({ item }: { item: NewsItem }) {
    const dispatch = useAppDispatch();
    const isFav = useAppSelector((state) =>
        state.favorites.items.some((fav) => fav.id === item.id)
    );

    const dynamicImage = useArticleImage(item.link);
    const image = dynamicImage || item.thumbnail;

    return (
        <div className="card shadow-sm border-0 mb-3 overflow-hidden news-card bg-white">
            <div className="row g-0 align-items-center">
                <div className="col-md-4 col-lg-3">
                    <div className="ratio ratio-16x9 bg-light h-100 position-relative">
                        {image ? (
                            <img
                                src={image}
                                alt={item.title}
                                className="w-100 h-100 object-fit-cover"
                                loading="lazy"
                            />
                        ) : (
                            <div className="d-flex flex-column align-items-center justify-content-center text-muted h-100 bg-secondary-subtle">
                                <i className="bi bi-newspaper fs-2 text-secondary opacity-50" />
                            </div>
                        )}
                    </div>
                </div>
                <div className="col-md-8 col-lg-9">
                    <div className="card-body p-3 p-md-4">
                        <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="badge bg-success-subtle text-success border border-success-subtle fw-semibold">
                {item.author || "Bóng đá"}
              </span>
                            <small className="text-secondary">
                                <i className="bi bi-calendar3 me-1" />
                                {new Date(item.pubDate).toLocaleDateString("vi-VN", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                })}
                            </small>
                        </div>
                        <h3 className="h5 card-title fw-bold mb-2">
                            <Link
                                to={`/tin-tuc/${item.id}`}
                                state={{ article: item }}
                                className="text-decoration-none text-dark hover-link"
                            >
                                {item.title}
                            </Link>
                        </h3>
                        <p className="card-text text-secondary small line-clamp-2 mb-3">
                            {item.description}
                        </p>
                        <div className="d-flex justify-content-between align-items-center">
                            <button
                                type="button"
                                className={`btn btn-sm ${
                                    isFav ? "btn-outline-danger" : "btn-outline-secondary"
                                } d-flex align-items-center gap-1`}
                                onClick={() => dispatch(toggleFavorite(item))}
                                title={isFav ? "Bỏ lưu bài viết" : "Lưu vào yêu thích"}
                            >
                                <i className={`bi ${isFav ? "bi-heart-fill text-danger" : "bi-heart"}`} />
                                <span>{isFav ? "Đã lưu" : "Lưu tin"}</span>
                            </button>

                            <Link
                                to={`/tin-tuc/${item.id}`}
                                state={{ article: item }}
                                className="btn btn-sm btn-outline-success fw-semibold"
                            >
                                Đọc toàn bộ bài viết <i className="bi bi-arrow-right ms-1" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function News() {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [isFallback, setIsFallback] = useState<boolean>(false);

    // Bộ lọc & tìm kiếm
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [selectedCategory, setSelectedCategory] = useState<string>("all");
    const [sortBy, setSortBy] = useState<"newest" | "oldest" | "title">("newest");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

    // Phân trang
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [itemsPerPage, setItemsPerPage] = useState<number>(9);

    // Tải tin tức từ RSS
    useEffect(() => {
        let cancelled = false;

        const loadData = async () => {
            setLoading(true);
            try {
                const data = await fetchFootballNews();
                if (cancelled) return;

                if (data && data.length > 0) {
                    setNews(data);
                    setIsFallback(false);
                } else {
                    // Dùng mock fallback nếu RSS không phản hồi
                    setNews(FALLBACK_NEWS);
                    setIsFallback(true);
                }
            } catch (err) {
                if (!cancelled) {
                    console.error("Lỗi khi tải RSS:", err);
                    setNews(FALLBACK_NEWS);
                    setIsFallback(true);
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        loadData();

        return () => {
            cancelled = true;
        };
    }, []);

    // Trích xuất danh sách chuyên mục thực tế từ dữ liệu
    const categories = useMemo(() => {
        const catMap = new Map<string, number>();
        news.forEach((item) => {
            const cat = item.author?.trim() || "Tin tổng hợp";
            catMap.set(cat, (catMap.get(cat) || 0) + 1);
        });

        return Array.from(catMap.entries()).map(([name, count]) => ({
            name,
            count,
        }));
    }, [news]);

    // Lọc và sắp xếp tin tức
    const filteredAndSortedNews = useMemo(() => {
        let result = [...news];

        // Lọc theo từ khóa tìm kiếm
        if (searchTerm.trim()) {
            const term = searchTerm.trim().toLowerCase();
            result = result.filter(
                (item) =>
                    item.title.toLowerCase().includes(term) ||
                    item.description.toLowerCase().includes(term) ||
                    (item.author && item.author.toLowerCase().includes(term))
            );
        }

        // Lọc theo chuyên mục
        if (selectedCategory !== "all") {
            result = result.filter(
                (item) => (item.author?.trim() || "Tin tổng hợp") === selectedCategory
            );
        }

        // Sắp xếp
        result.sort((a, b) => {
            if (sortBy === "newest") {
                return new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime();
            }
            if (sortBy === "oldest") {
                return new Date(a.pubDate).getTime() - new Date(b.pubDate).getTime();
            }
            if (sortBy === "title") {
                return a.title.localeCompare(b.title, "vi");
            }
            return 0;
        });

        return result;
    }, [news, searchTerm, selectedCategory, sortBy]);

    // Reset trang về 1 khi đổi bộ lọc qua các handlers
    const handleSearchChange = (val: string) => {
        setSearchTerm(val);
        setCurrentPage(1);
    };

    const handleCategoryChange = (cat: string) => {
        setSelectedCategory(cat);
        setCurrentPage(1);
    };

    const handleSortChange = (sort: "newest" | "oldest" | "title") => {
        setSortBy(sort);
        setCurrentPage(1);
    };

    const handleItemsPerPageChange = (count: number) => {
        setItemsPerPage(count);
        setCurrentPage(1);
    };

    // Phân trang
    const totalPages = Math.ceil(filteredAndSortedNews.length / itemsPerPage) || 1;
    const paginatedNews = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredAndSortedNews.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredAndSortedNews, currentPage, itemsPerPage]);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
            window.scrollTo({ top: 220, behavior: "smooth" });
        }
    };

    const handleResetFilters = () => {
        setSearchTerm("");
        setSelectedCategory("all");
        setSortBy("newest");
        setCurrentPage(1);
    };

    return (
        <div className="container py-4">
            {/* Banner đầu trang */}
            <div className="bg-success text-white p-4 p-md-5 rounded-4 shadow-sm mb-4 position-relative overflow-hidden">
                <div className="position-absolute end-0 top-50 translate-middle-y opacity-25 pe-4 d-none d-md-block">
                    <i className="bi bi-newspaper" style={{ fontSize: "10rem" }} />
                </div>
                <div className="position-relative" style={{ maxWidth: 700 }}>
          <span className="badge bg-white text-success fw-bold mb-2 px-3 py-2 rounded-pill">
            <i className="bi bi-lightning-charge-fill me-1 text-warning" />
            Cập nhật liên tục 24/7
          </span>
                    <h1 className="display-6 fw-bold mb-2">Bản Tin Bóng Đá</h1>
                    <p className="lead fs-6 mb-3 text-white-50">
                        Tin nóng sốt nhất từ V-League, Ngoại Hạng Anh, Cúp C1, La Liga cùng diễn biến thị trường chuyển nhượng toàn cầu.
                    </p>
                    <div className="d-flex align-items-center gap-2 small">
            <span className="badge bg-dark bg-opacity-25 px-3 py-2 rounded-pill">
              <i className="bi bi-collection me-1" />
              Tổng cộng {news.length} bài viết
            </span>
                        {isFallback && (
                            <span className="badge bg-warning text-dark px-3 py-2 rounded-pill">
                <i className="bi bi-info-circle me-1" /> Dữ liệu mẫu nội bộ
              </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Thanh công cụ tìm kiếm và lọc */}
            <div className="card shadow-sm border-0 p-3 mb-4 bg-white rounded-3">
                <div className="row g-3 align-items-center">
                    {/* Ô tìm kiếm */}
                    <div className="col-12 col-md-5">
                        <div className="input-group">
              <span className="input-group-text bg-light border-end-0 text-secondary">
                <i className="bi bi-search" />
              </span>
                            <input
                                type="text"
                                className="form-control bg-light border-start-0 border-end-0 ps-0"
                                placeholder="Tìm kiếm bài viết, cầu thủ, giải đấu..."
                                value={searchTerm}
                                onChange={(e) => handleSearchChange(e.target.value)}
                            />
                            {searchTerm && (
                                <button
                                    className="btn bg-light border-start-0 text-secondary"
                                    type="button"
                                    onClick={() => handleSearchChange("")}
                                    title="Xóa tìm kiếm"
                                >
                                    <i className="bi bi-x-circle-fill" />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Sắp xếp */}
                    <div className="col-6 col-md-4">
                        <div className="input-group">
              <span className="input-group-text bg-light text-secondary">
                <i className="bi bi-sort-down" />
              </span>
                            <select
                                className="form-select"
                                value={sortBy}
                                onChange={(e) => handleSortChange(e.target.value as "newest" | "oldest" | "title")}
                                aria-label="Sắp xếp bài viết"
                            >
                                <option value="newest">Mới nhất trước</option>
                                <option value="oldest">Cũ nhất trước</option>
                                <option value="title">Theo tiêu đề (A - Z)</option>
                            </select>
                        </div>
                    </div>

                    {/* Chọn số bài / trang & Chế độ xem */}
                    <div className="col-6 col-md-3 d-flex justify-content-end align-items-center gap-2">
                        <select
                            className="form-select form-select-sm w-auto"
                            value={itemsPerPage}
                            onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                            aria-label="Số bài trên trang"
                            title="Số bài trên mỗi trang"
                        >
                            <option value={6}>6 bài / trang</option>
                            <option value={9}>9 bài / trang</option>
                            <option value={15}>15 bài / trang</option>
                        </select>

                        <div className="btn-group btn-group-sm" role="group" aria-label="Chế độ hiển thị">
                            <button
                                type="button"
                                className={`btn ${viewMode === "grid" ? "btn-success" : "btn-outline-secondary"}`}
                                onClick={() => setViewMode("grid")}
                                title="Dạng lưới"
                            >
                                <i className="bi bi-grid-fill" />
                            </button>
                            <button
                                type="button"
                                className={`btn ${viewMode === "list" ? "btn-success" : "btn-outline-secondary"}`}
                                onClick={() => setViewMode("list")}
                                title="Dạng danh sách"
                            >
                                <i className="bi bi-list-task" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Thanh cuộn chuyên mục (Categories Pills) */}
                <div className="mt-3 pt-3 border-top d-flex gap-2 overflow-x-auto pb-1 align-items-center">
          <span className="small text-secondary fw-semibold text-nowrap me-1">
            <i className="bi bi-funnel me-1" /> Chuyên mục:
          </span>

                    <button
                        type="button"
                        className={`btn btn-sm text-nowrap rounded-pill px-3 py-1 ${
                            selectedCategory === "all"
                                ? "btn-success"
                                : "btn-outline-secondary border-0 bg-light text-dark"
                        }`}
                        onClick={() => handleCategoryChange("all")}
                    >
                        Tất cả <span className="badge bg-white text-dark ms-1">{news.length}</span>
                    </button>

                    {categories.map((cat) => (
                        <button
                            key={cat.name}
                            type="button"
                            className={`btn btn-sm text-nowrap rounded-pill px-3 py-1 ${
                                selectedCategory === cat.name
                                    ? "btn-success"
                                    : "btn-outline-secondary border-0 bg-light text-dark"
                            }`}
                            onClick={() => handleCategoryChange(cat.name)}
                        >
                            {cat.name} <span className="badge bg-white text-dark ms-1">{cat.count}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Thông tin kết quả tìm kiếm */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="small text-secondary">
                    {searchTerm || selectedCategory !== "all" ? (
                        <>
                            Tìm thấy <strong className="text-dark">{filteredAndSortedNews.length}</strong> bài viết
                            {searchTerm && (
                                <> cho từ khóa "<strong>{searchTerm}</strong>"</>
                            )}
                            {selectedCategory !== "all" && (
                                <> trong chuyên mục "<strong>{selectedCategory}</strong>"</>
                            )}
                        </>
                    ) : (
                        <>
                            Hiển thị <strong className="text-dark">{paginatedNews.length}</strong> /{" "}
                            {filteredAndSortedNews.length} bài viết
                        </>
                    )}
                </div>

                {(searchTerm || selectedCategory !== "all" || sortBy !== "newest") && (
                    <button
                        onClick={handleResetFilters}
                        className="btn btn-sm btn-link text-decoration-none text-danger p-0"
                    >
                        <i className="bi bi-arrow-counterclockwise me-1" />
                        Đặt lại bộ lọc
                    </button>
                )}
            </div>

            {/* Trạng thái Loading */}
            {loading ? (
                <div className="text-center py-5 my-5">
                    <div className="spinner-border text-success mb-3" style={{ width: "3rem", height: "3rem" }} role="status">
                        <span className="visually-hidden">Đang tải tin tức...</span>
                    </div>
                    <p className="text-secondary">Đang nạp nguồn cấp dữ liệu bóng đá mới nhất...</p>
                </div>
            ) : filteredAndSortedNews.length === 0 ? (
                /* Trạng thái không có kết quả */
                <div className="card shadow-sm border-0 p-5 text-center my-4">
                    <div className="text-secondary mb-3">
                        <i className="bi bi-search fs-1 opacity-50" />
                    </div>
                    <h3 className="h5 fw-bold mb-2">Không tìm thấy bài viết nào</h3>
                    <p className="text-secondary small mb-4">
                        Rất tiếc, không có bài viết nào khớp với tiêu chí tìm kiếm của bạn. Hãy thử từ khóa khác hoặc xóa bộ lọc.
                    </p>
                    <div>
                        <button className="btn btn-success" onClick={handleResetFilters}>
                            <i className="bi bi-arrow-clockwise me-1" />
                            Xem tất cả bài viết
                        </button>
                    </div>
                </div>
            ) : (
                /* Danh sách bài viết */
                <>
                    {viewMode === "grid" ? (
                        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                            {paginatedNews.map((item) => (
                                <div className="col" key={item.id}>
                                    <NewsCard item={item} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="d-flex flex-column">
                            {paginatedNews.map((item) => (
                                <NewsListItem key={item.id} item={item} />
                            ))}
                        </div>
                    )}

                    {/* Phân trang (Pagination) */}
                    {totalPages > 1 && (
                        <nav className="mt-5 d-flex justify-content-center" aria-label="Điều hướng trang bài viết">
                            <ul className="pagination shadow-sm">
                                {/* Trang đầu */}
                                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                                    <button
                                        className="page-link"
                                        onClick={() => handlePageChange(1)}
                                        disabled={currentPage === 1}
                                        title="Trang đầu"
                                    >
                                        <i className="bi bi-chevron-double-left" />
                                    </button>
                                </li>

                                {/* Trang trước */}
                                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                                    <button
                                        className="page-link"
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                    >
                                        Trước
                                    </button>
                                </li>

                                {/* Các số trang */}
                                {Array.from({ length: totalPages }, (_, i) => i + 1)
                                    .filter((page) => {
                                        // Chỉ hiển thị các trang quanh currentPage để không bị tràn
                                        return (
                                            page === 1 ||
                                            page === totalPages ||
                                            Math.abs(page - currentPage) <= 2
                                        );
                                    })
                                    .map((page, idx, arr) => {
                                        const prev = arr[idx - 1];
                                        const hasGap = prev && page - prev > 1;

                                        return (
                                            <span key={page} className="d-flex">
                        {hasGap && (
                            <li className="page-item disabled">
                                <span className="page-link">...</span>
                            </li>
                        )}
                                                <li className={`page-item ${currentPage === page ? "active" : ""}`}>
                          <button
                              className="page-link"
                              onClick={() => handlePageChange(page)}
                          >
                            {page}
                          </button>
                        </li>
                      </span>
                                        );
                                    })}

                                {/* Trang sau */}
                                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                                    <button
                                        className="page-link"
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                    >
                                        Sau
                                    </button>
                                </li>

                                {/* Trang cuối */}
                                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                                    <button
                                        className="page-link"
                                        onClick={() => handlePageChange(totalPages)}
                                        disabled={currentPage === totalPages}
                                        title="Trang cuối"
                                    >
                                        <i className="bi bi-chevron-double-right" />
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    )}
                </>
            )}
        </div>
    );
}
