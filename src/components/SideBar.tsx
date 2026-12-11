import { useState } from "react";
import { Link } from "react-router-dom";
import type { NewsItem } from "../types/news";
import { MATCHES, STANDINGS } from "../data/footballData";
import TeamLogo from "./TeamLogo";

interface SideBarProps {
  articles?: NewsItem[];
  showMatches?: boolean;
  showMiniStandings?: boolean;
}

export default function SideBar({
  articles = [],
  showMatches = true,
  showMiniStandings = true,
}: SideBarProps) {
  const [miniLeague, setMiniLeague] = useState<"epl" | "vleague">("epl");

  // Lấy tối đa 3 trận đang Live hoặc Sắp diễn ra
  const spotlightMatches = MATCHES.filter(
    (m) => m.status === "LIVE" || m.status === "UPCOMING"
  ).slice(0, 3);

  // Top 5 Bảng xếp hạng mini
  const topStandings = (STANDINGS[miniLeague] || []).slice(0, 5);

  return (
    <div className="d-flex flex-column gap-4">
      {/* Widget 1: Tin đọc nhiều */}
      {articles.length > 0 && (
        <section className="card border-0 shadow-sm rounded-3 overflow-hidden">
          <div className="card-body">
            <h2 className="h5 mb-3 pb-2 border-bottom fw-bold text-success d-flex align-items-center gap-2">
              <i className="bi bi-fire text-danger" />
              Đọc nhiều
            </h2>
            <ol className="list-unstyled mb-0">
              {articles.map((n, i) => (
                <li
                  key={n.id}
                  className={`d-flex gap-3 py-2 ${i > 0 ? "border-top pt-3" : ""}`}
                >
                  <span
                    className={`fs-4 fw-bold ${
                      i < 3 ? "text-success" : "text-muted"
                    }`}
                    aria-hidden="true"
                    style={{ minWidth: "24px" }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <div className="fw-semibold small lh-sm mb-1">
                      <Link
                        to={`/tin-tuc/${n.id}`}
                        state={{ article: n }}
                        className="text-decoration-none text-dark hover-link line-clamp-2"
                      >
                        {n.title}
                      </Link>
                    </div>
                    <small className="text-secondary" style={{ fontSize: "0.75rem" }}>
                      <i className="bi bi-clock me-1" />
                      {new Date(n.pubDate).toLocaleDateString("vi-VN")}
                    </small>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Widget 2: Trận cầu tâm điểm */}
      {showMatches && spotlightMatches.length > 0 && (
        <section className="card border-0 shadow-sm rounded-3 overflow-hidden">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
              <h2 className="h5 mb-0 fw-bold text-success d-flex align-items-center gap-2">
                <i className="bi bi-calendar-event text-primary" />
                Tâm điểm
              </h2>
              <Link
                to="/lich-thi-dau"
                className="small text-decoration-none fw-semibold text-success"
              >
                Tất cả <i className="bi bi-arrow-right" />
              </Link>
            </div>

            <div className="d-flex flex-column gap-2">
              {spotlightMatches.map((m) => (
                <div
                  key={m.id}
                  className="p-2 rounded-2 bg-light border d-flex flex-column gap-1"
                >
                  <div className="d-flex justify-content-between align-items-center small">
                    <span className="text-secondary fw-semibold" style={{ fontSize: "0.75rem" }}>
                      {m.leagueName}
                    </span>
                    {m.status === "LIVE" ? (
                      <span className="badge bg-danger live-indicator" style={{ fontSize: "0.7rem" }}>
                        LIVE {m.liveMinute}
                      </span>
                    ) : (
                      <span className="text-primary fw-semibold" style={{ fontSize: "0.75rem" }}>
                        {m.time} · {m.date}
                      </span>
                    )}
                  </div>
                  <div className="d-flex justify-content-between align-items-center fw-bold small">
                    <span className="text-truncate" style={{ maxWidth: "40%" }}>
                      <TeamLogo teamName={m.homeTeam} size={18} />
                      {m.homeTeam}
                    </span>
                    <span className="badge bg-dark text-white px-2">
                      {m.status === "LIVE" ? `${m.homeScore} - ${m.awayScore}` : "vs"}
                    </span>
                    <span className="text-truncate text-end" style={{ maxWidth: "40%" }}>
                      <TeamLogo teamName={m.awayTeam} size={18} />
                      {m.awayTeam}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Widget 3: Bảng xếp hạng Mini */}
      {showMiniStandings && topStandings.length > 0 && (
        <section className="card border-0 shadow-sm rounded-3 overflow-hidden">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom">
              <h2 className="h5 mb-0 fw-bold text-success d-flex align-items-center gap-2">
                <i className="bi bi-trophy-fill text-warning" />
                BXH Top 5
              </h2>
              <div className="btn-group btn-group-sm">
                <button
                  type="button"
                  className={`btn py-0 px-2 small ${
                    miniLeague === "epl" ? "btn-success" : "btn-outline-secondary"
                  }`}
                  onClick={() => setMiniLeague("epl")}
                >
                  NHA
                </button>
                <button
                  type="button"
                  className={`btn py-0 px-2 small ${
                    miniLeague === "vleague" ? "btn-success" : "btn-outline-secondary"
                  }`}
                  onClick={() => setMiniLeague("vleague")}
                >
                  V-League
                </button>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table table-sm table-hover align-middle mb-2 text-center small">
                <thead>
                  <tr className="text-secondary">
                    <th>#</th>
                    <th className="text-start">Đội</th>
                    <th>Tr</th>
                    <th className="text-primary">Đ</th>
                  </tr>
                </thead>
                <tbody>
                  {topStandings.map((team) => (
                    <tr key={team.team}>
                      <td className="fw-bold">{team.rank}</td>
                      <td className="text-start fw-semibold" style={{ maxWidth: 145 }}>
                        <div className="d-flex align-items-center gap-2">
                          <TeamLogo teamName={team.team} size={18} />
                          <span className="text-truncate">{team.team}</span>
                        </div>
                      </td>
                      <td>{team.played}</td>
                      <td className="fw-bold text-primary">{team.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="text-center">
              <Link
                to="/lich-thi-dau"
                className="small text-decoration-none fw-semibold text-success"
              >
                Xem bảng xếp hạng đầy đủ <i className="bi bi-arrow-right" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
