import { Link } from "react-router-dom";
import type { NewsItem } from "../types/news";
import { MATCHES } from "../data/footballData";

interface SideBarProps {
    items: NewsItem[];
}

export default function SideBar({ items }: SideBarProps) {
    // lay 3 tran sap dien ra de hien o cot phai
    const upcomingMatches = MATCHES.filter((m) => m.status === "UPCOMING").slice(0, 3);

    return (
        <div>
            {/* danh sach bai doc nhieu */}
            <section className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                    <h2 className="h4 mb-3 border-bottom fw-bold text-success pb-2">
                        Đọc nhiều
                    </h2>
                    <ol className="list mb-0 ps-0">
                        {items.map((n, i) => (
                            <li key={n.id} className={`d-flex gap-3 py-3 ${i > 0 ? "border-top" : ""}`}>
                <span
                    className="rank fs-4 fw-bold text-muted"
                    aria-hidden="true"
                    style={{ minWidth: "25px" }}
                >
                  {i + 1}
                </span>
                                <div>
                                    <div className="fw-semibold">
                                        <Link
                                            to={`/tin-tuc/${n.id}`}
                                            state={{ article: n }}
                                            className="text-decoration-none text-dark hover-link"
                                        >
                                            {n.title}
                                        </Link>
                                    </div>
                                    <small className="text-secondary">
                                        {new Date(n.pubDate).toLocaleDateString("vi-VN")}
                                    </small>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* lich thi dau sap toi */}
            <section className="card border-0 shadow-sm">
                <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
                        <h2 className="h5 mb-0 fw-bold text-success">Lịch đấu sắp tới</h2>
                        <Link to="/lich-thi-dau" className="small text-decoration-none text-success">
                            Xem hết
                        </Link>
                    </div>

                    {upcomingMatches.map((m) => (
                        <div key={m.id} className="py-2 border-bottom last-border-0">
                            <div className="d-flex justify-content-between small text-secondary mb-1">
                                <span>{m.leagueName}</span>
                                <span>{m.date} - {m.time}</span>
                            </div>
                            <div className="d-flex justify-content-between align-items-center fw-semibold small">
                                <span>{m.homeTeam}</span>
                                <span className="badge bg-light text-dark border">vs</span>
                                <span>{m.awayTeam}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}