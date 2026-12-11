import { useState, useMemo } from "react";
import { LEAGUES, MATCHES, STANDINGS, TOP_SCORERS } from "../data/footballData";
import type { MatchStatus } from "../types/football";
import TeamLogo from "../components/TeamLogo";

export default function Fixtures() {
  // Tab chính: "matches" (Lịch đấu & Kết quả), "standings" (Bảng xếp hạng), "scorers" (Vua phá lưới)
  const [activeTab, setActiveTab] = useState<"matches" | "standings" | "scorers">("matches");

  // Giải đấu đang chọn
  const [selectedLeague, setSelectedLeague] = useState<string>("all");

  // Trạng thái trận đấu: "ALL" | "FINISHED" | "LIVE" | "UPCOMING"
  const [statusFilter, setStatusFilter] = useState<"ALL" | MatchStatus>("ALL");

  // Tim kiem theo ten doi bong
  const [searchTeam, setSearchTeam] = useState<string>("");

  // Giải đấu áp dụng cho Bảng xếp hạng và Vua phá lưới (nếu selectedLeague === "all", mặc định lấy "epl")
  const tableLeagueId = selectedLeague === "all" ? "epl" : selectedLeague;

  // Lọc danh sách trận đấu
  const filteredMatches = useMemo(() => {
    return MATCHES.filter((m) => {
      const matchLeague = selectedLeague === "all" || m.leagueId === selectedLeague;
      const matchStatus = statusFilter === "ALL" || m.status === statusFilter;
      const keyword = searchTeam.trim().toLowerCase();
      const matchTeam =
          keyword === "" ||
          m.homeTeam.toLowerCase().includes(keyword) ||
          m.awayTeam.toLowerCase().includes(keyword);
      return matchLeague && matchStatus && matchTeam;
    });
  }, [selectedLeague, statusFilter, searchTeam]);

  // Đếm số trận đang Live
  const liveCount = useMemo(() => {
    return MATCHES.filter((m) => m.status === "LIVE").length;
  }, []);

  // Lấy bảng xếp hạng hiện tại
  const currentStandings = useMemo(() => {
    return STANDINGS[tableLeagueId] || [];
  }, [tableLeagueId]);

  // Lấy vua phá lưới hiện tại
  const currentScorers = useMemo(() => {
    return TOP_SCORERS[tableLeagueId] || [];
  }, [tableLeagueId]);

  const currentLeagueObj = useMemo(() => {
    return LEAGUES.find((l) => l.id === tableLeagueId);
  }, [tableLeagueId]);

  return (
      <div className="container py-4">
        {/* Header Banner */}
        <div className="bg-dark text-white p-4 p-md-5 rounded-4 shadow-sm mb-4 position-relative overflow-hidden">
          <div className="position-absolute end-0 top-50 translate-middle-y opacity-25 pe-4 d-none d-md-block">
            <i className="bi bi-trophy" style={{ fontSize: "9rem" }} />
          </div>
          <div className="position-relative" style={{ maxWidth: 650 }}>
          <span className="badge bg-danger text-white fw-bold mb-2 px-3 py-2 rounded-pill d-inline-flex align-items-center">
            <span className="spinner-grow spinner-grow-sm me-2" role="status" />
            Dữ liệu Bóng Đá Mùa Giải 2026/27
          </span>
            <h1 className="display-6 fw-bold mb-2">Lịch Thi Đấu & Bảng Xếp Hạng</h1>
            <p className="lead fs-6 mb-3 text-white-50">
              Cập nhật kết quả tỉ số trực tiếp, lịch thi đấu vòng tới và bảng xếp hạng các giải đấu hàng đầu thế giới: Ngoại Hạng Anh, V-League, Cúp C1, La Liga, Serie A.
            </p>
            <div className="d-flex flex-wrap gap-2">
              {LEAGUES.map((l) => (
                  <span key={l.id} className="badge bg-secondary bg-opacity-50 px-2 py-1 small">
                <i className={`${l.icon} me-1`} />
                    {l.shortName}
              </span>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs điều hướng chính */}
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 border-bottom pb-2">
          <ul className="nav nav-pills gap-2">
            <li className="nav-item">
              <button
                  className={`nav-link fw-semibold d-flex align-items-center gap-2 ${
                      activeTab === "matches" ? "active bg-success text-white" : "text-dark bg-light"
                  }`}
                  onClick={() => setActiveTab("matches")}
              >
                <i className="bi bi-calendar-event" />
                Lịch Thi Đấu & Kết Quả
                {liveCount > 0 && (
                    <span className="badge bg-danger rounded-pill live-indicator">
                  {liveCount} Live
                </span>
                )}
              </button>
            </li>
            <li className="nav-item">
              <button
                  className={`nav-link fw-semibold d-flex align-items-center gap-2 ${
                      activeTab === "standings" ? "active bg-success text-white" : "text-dark bg-light"
                  }`}
                  onClick={() => setActiveTab("standings")}
              >
                <i className="bi bi-table" />
                Bảng Xếp Hạng
              </button>
            </li>
            <li className="nav-item">
              <button
                  className={`nav-link fw-semibold d-flex align-items-center gap-2 ${
                      activeTab === "scorers" ? "active bg-success text-white" : "text-dark bg-light"
                  }`}
                  onClick={() => setActiveTab("scorers")}
              >
                <i className="bi bi-award" />
                Vua Phá Lưới
              </button>
            </li>
          </ul>

          {/* Thanh chọn giải đấu nhanh */}
          <div className="d-flex align-items-center gap-2">
          <span className="small text-secondary fw-semibold d-none d-sm-inline">
            <i className="bi bi-funnel me-1" /> Giải đấu:
          </span>
            <select
                className="form-select form-select-sm w-auto shadow-sm"
                value={selectedLeague}
                onChange={(e) => setSelectedLeague(e.target.value)}
                aria-label="Chọn giải đấu"
            >
              <option value="all">Tất cả giải đấu</option>
              {LEAGUES.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
              ))}
            </select>
          </div>
        </div>

        {/* NỘI DUNG TAB 1: LỊCH THI ĐẤU & KẾT QUẢ */}
        {activeTab === "matches" && (
            <div>
              {/* Bộ lọc trạng thái trận đấu */}
              <div className="card shadow-sm border-0 p-3 mb-4 bg-white rounded-3">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                  <div className="btn-group btn-group-sm" role="group">
                    <button
                        type="button"
                        className={`btn ${statusFilter === "ALL" ? "btn-success" : "btn-outline-secondary"}`}
                        onClick={() => setStatusFilter("ALL")}
                    >
                      Tất cả ({MATCHES.filter((m) => selectedLeague === "all" || m.leagueId === selectedLeague).length})
                    </button>
                    <button
                        type="button"
                        className={`btn ${statusFilter === "LIVE" ? "btn-danger" : "btn-outline-secondary"}`}
                        onClick={() => setStatusFilter("LIVE")}
                    >
                      <span className="spinner-grow spinner-grow-sm me-1" role="status" />
                      Đang diễn ra ({MATCHES.filter((m) => m.status === "LIVE" && (selectedLeague === "all" || m.leagueId === selectedLeague)).length})
                    </button>
                    <button
                        type="button"
                        className={`btn ${statusFilter === "FINISHED" ? "btn-dark" : "btn-outline-secondary"}`}
                        onClick={() => setStatusFilter("FINISHED")}
                    >
                      Đã kết thúc
                    </button>
                    <button
                        type="button"
                        className={`btn ${statusFilter === "UPCOMING" ? "btn-primary" : "btn-outline-secondary"}`}
                        onClick={() => setStatusFilter("UPCOMING")}
                    >
                      Sắp diễn ra
                    </button>
                  </div>

                  {/* O tim kiem ten doi bong */}
                  <div className="d-flex align-items-center gap-2">
                    <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Tìm tên đội bóng..."
                        value={searchTeam}
                        onChange={(e) => setSearchTeam(e.target.value)}
                        style={{ width: 180 }}
                    />
                    <span className="small text-secondary text-nowrap">
                  Tìm thấy <strong>{filteredMatches.length}</strong> trận đấu
                </span>
                  </div>
                </div>
              </div>

              {/* Danh sách trận đấu */}
              {filteredMatches.length === 0 ? (
                  <div className="card shadow-sm border-0 p-5 text-center my-4 bg-white">
                    <div className="text-secondary mb-3">
                      <i className="bi bi-calendar-x fs-1 opacity-50" />
                    </div>
                    <h4 className="h5 fw-bold mb-2">Không có trận đấu nào phù hợp</h4>
                    <p className="text-secondary small mb-3">
                      Không tìm thấy trận đấu nào theo bộ lọc giải đấu hoặc trạng thái đã chọn.
                    </p>
                    <div>
                      <button
                          className="btn btn-sm btn-outline-success"
                          onClick={() => {
                            setSelectedLeague("all");
                            setStatusFilter("ALL");
                            setSearchTeam("");
                          }}
                      >
                        Xem lại tất cả trận đấu
                      </button>
                    </div>
                  </div>
              ) : (
                  <div className="row g-3">
                    {filteredMatches.map((m) => {
                      const league = LEAGUES.find((l) => l.id === m.leagueId);

                      return (
                          <div className="col-12 col-md-6 col-lg-6" key={m.id}>
                            <div className="card shadow-sm border-0 h-100 rounded-3 overflow-hidden bg-white">
                              {/* Card Header: League & Round */}
                              <div className="card-header bg-light border-0 py-2 px-3 d-flex justify-content-between align-items-center">
                                <div className="d-flex align-items-center gap-2">
                          <span className={`badge ${league?.badgeColor || "bg-secondary"} small`}>
                            {m.leagueName}
                          </span>
                                  <span className="small text-secondary fw-semibold">
                            {m.round}
                          </span>
                                </div>
                                <div className="small text-secondary">
                                  <i className="bi bi-calendar3 me-1" />
                                  {m.date}
                                </div>
                              </div>

                              {/* Card Body: Teams & Scores */}
                              <div className="card-body p-3 p-md-4">
                                <div className="row align-items-center text-center">
                                  {/* Đội nhà */}
                                  <div className="col-4 d-flex flex-column align-items-center">
                                    <div
                                        className="rounded-circle bg-light border d-flex align-items-center justify-content-center mb-2 shadow-sm"
                                        style={{ width: 48, height: 48 }}
                                    >
                                      <TeamLogo teamName={m.homeTeam} size={32} />
                                    </div>
                                    <span className="fw-bold small text-dark line-clamp-1" title={m.homeTeam}>
                              {m.homeTeam}
                            </span>
                                  </div>

                                  {/* Khu vực Tỉ số / Trạng thái */}
                                  <div className="col-4 d-flex flex-column align-items-center justify-content-center">
                                    {m.status === "LIVE" ? (
                                        <>
                                <span className="badge bg-danger mb-1 live-indicator px-2 py-1">
                                  LIVE {m.liveMinute}
                                </span>
                                          <div className="fs-3 fw-bold text-danger">
                                            {m.homeScore} - {m.awayScore}
                                          </div>
                                        </>
                                    ) : m.status === "FINISHED" ? (
                                        <>
                                          <span className="badge bg-secondary mb-1">Hết giờ (FT)</span>
                                          <div className="fs-3 fw-bold text-dark">
                                            {m.homeScore} - {m.awayScore}
                                          </div>
                                        </>
                                    ) : (
                                        <>
                                <span className="badge bg-primary-subtle text-primary mb-1">
                                  Sắp diễn ra
                                </span>
                                          <div className="fs-4 fw-bold text-primary">{m.time}</div>
                                        </>
                                    )}
                                  </div>

                                  {/* Đội khách */}
                                  <div className="col-4 d-flex flex-column align-items-center">
                                    <div
                                        className="rounded-circle bg-light border d-flex align-items-center justify-content-center mb-2 shadow-sm"
                                        style={{ width: 48, height: 48 }}
                                    >
                                      <TeamLogo teamName={m.awayTeam} size={34} />
                                    </div>
                                    <span className="fw-bold small text-dark line-clamp-1" title={m.awayTeam}>
                              {m.awayTeam}
                            </span>
                                  </div>
                                </div>

                                {/* Card Footer: Stadium */}
                                <div className="mt-3 pt-2 border-top text-center text-secondary small">
                                  <i className="bi bi-geo-alt me-1 text-danger" />
                                  <span>{m.stadium}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                      );
                    })}
                  </div>
              )}
            </div>
        )}

        {/* NỘI DUNG TAB 2: BẢNG XẾP HẠNG */}
        {activeTab === "standings" && (
            <div className="card shadow-sm border-0 rounded-3 overflow-hidden bg-white">
              <div className="card-header bg-white py-3 px-4 border-bottom d-flex flex-wrap justify-content-between align-items-center gap-2">
                <div>
                  <h2 className="h5 fw-bold mb-1 d-flex align-items-center gap-2">
                    <i className={`${currentLeagueObj?.icon || "bi bi-trophy"} text-warning`} />
                    Bảng Xếp Hạng {currentLeagueObj?.name}
                  </h2>
                  <p className="text-secondary small mb-0">Mùa giải 2026/27</p>
                </div>

                {/* Quick league pills for standings */}
                <div className="d-flex flex-wrap gap-1">
                  {LEAGUES.map((l) => (
                      <button
                          key={l.id}
                          type="button"
                          className={`btn btn-sm rounded-pill px-3 py-1 ${
                              tableLeagueId === l.id
                                  ? "btn-success"
                                  : "btn-outline-secondary border-0 bg-light text-dark"
                          }`}
                          onClick={() => setSelectedLeague(l.id)}
                      >
                        {l.shortName}
                      </button>
                  ))}
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0 text-center">
                  <thead className="table-light text-secondary small">
                  <tr>
                    <th scope="col" style={{ width: 50 }}>#</th>
                    <th scope="col" className="text-start" style={{ minWidth: 180 }}>Câu lạc bộ</th>
                    <th scope="col" title="Số trận đã đá">Trận</th>
                    <th scope="col" title="Thắng">T</th>
                    <th scope="col" title="Hòa">H</th>
                    <th scope="col" title="Thua">B</th>
                    <th scope="col" title="Bàn thắng - Bàn thua">BT-BB</th>
                    <th scope="col" title="Hiệu số bàn thắng">HS</th>
                    <th scope="col" title="Điểm số" className="text-primary fw-bold">Điểm</th>
                    <th scope="col" title="Phong độ 5 trận gần nhất" style={{ minWidth: 140 }}>5 trận gần đây</th>
                  </tr>
                  </thead>
                  <tbody>
                  {currentStandings.map((item) => {
                    // Màu sắc thứ hạng
                    let rankColorClass = "";
                    if (item.rank <= 4) rankColorClass = "border-start border-primary border-4";
                    else if (item.rank === 5) rankColorClass = "border-start border-warning border-4";
                    else if (item.rank >= currentStandings.length - 2) rankColorClass = "border-start border-danger border-4";

                    return (
                        <tr key={item.team} className={rankColorClass}>
                          {/* Rank */}
                          <td className="fw-bold">{item.rank}</td>

                          {/* Team Name */}
                          <td className="text-start fw-semibold">
                            <div className="d-flex align-items-center gap-2">
                              <TeamLogo teamName={item.team} size={22} />
                              <span>{item.team}</span>
                            </div>
                          </td>

                          <td>{item.played}</td>
                          <td>{item.won}</td>
                          <td>{item.drawn}</td>
                          <td>{item.lost}</td>
                          <td>{item.goalsFor}-{item.goalsAgainst}</td>
                          <td className={item.goalDifference > 0 ? "text-success fw-semibold" : item.goalDifference < 0 ? "text-danger fw-semibold" : ""}>
                            {item.goalDifference > 0 ? `+${item.goalDifference}` : item.goalDifference}
                          </td>
                          <td className="fs-6 fw-bold text-primary">{item.points}</td>

                          {/* Phong độ gần đây */}
                          <td>
                            <div className="d-flex justify-content-center">
                              {item.form.map((res, i) => (
                                  <span
                                      key={i}
                                      className={`form-badge ${
                                          res === "W"
                                              ? "form-badge-w"
                                              : res === "D"
                                                  ? "form-badge-d"
                                                  : "form-badge-l"
                                      }`}
                                      title={res === "W" ? "Thắng" : res === "D" ? "Hòa" : "Thua"}
                                  >
                              {res}
                            </span>
                              ))}
                            </div>
                          </td>
                        </tr>
                    );
                  })}
                  </tbody>
                </table>
              </div>

              {/* Bảng chú thích vị trí (Legend) */}
              <div className="card-footer bg-light py-2 px-4 border-0 small text-secondary d-flex flex-wrap gap-4 align-items-center">
                <span className="fw-semibold">Chú thích:</span>
                <div className="d-flex align-items-center gap-1">
                  <span className="badge bg-primary" style={{ width: 12, height: 12, padding: 0 }} />
                  <span>Vòng bảng UEFA Champions League (Top 1 - 4)</span>
                </div>
                <div className="d-flex align-items-center gap-1">
                  <span className="badge bg-warning" style={{ width: 12, height: 12, padding: 0 }} />
                  <span>Vòng bảng UEFA Europa League (Hạng 5)</span>
                </div>
                <div className="d-flex align-items-center gap-1">
                  <span className="badge bg-danger" style={{ width: 12, height: 12, padding: 0 }} />
                  <span>Nguy cơ xuống hạng</span>
                </div>
              </div>
            </div>
        )}

        {/* NỘI DUNG TAB 3: VUA PHÁ LƯỚI */}
        {activeTab === "scorers" && (
            <div className="card shadow-sm border-0 rounded-3 overflow-hidden bg-white">
              <div className="card-header bg-white py-3 px-4 border-bottom d-flex flex-wrap justify-content-between align-items-center gap-2">
                <div>
                  <h2 className="h5 fw-bold mb-1 d-flex align-items-center gap-2">
                    <i className="bi bi-award-fill text-warning" />
                    Vua Phá Lưới {currentLeagueObj?.name}
                  </h2>
                  <p className="text-secondary small mb-0">Cầu thủ ghi nhiều bàn thắng nhất giải đấu</p>
                </div>

                {/* Quick league pills for scorers */}
                <div className="d-flex flex-wrap gap-1">
                  {LEAGUES.map((l) => (
                      <button
                          key={l.id}
                          type="button"
                          className={`btn btn-sm rounded-pill px-3 py-1 ${
                              tableLeagueId === l.id
                                  ? "btn-success"
                                  : "btn-outline-secondary border-0 bg-light text-dark"
                          }`}
                          onClick={() => setSelectedLeague(l.id)}
                      >
                        {l.shortName}
                      </button>
                  ))}
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0 text-center">
                  <thead className="table-light text-secondary small">
                  <tr>
                    <th scope="col" style={{ width: 60 }}>Hạng</th>
                    <th scope="col" className="text-start">Cầu thủ</th>
                    <th scope="col" className="text-start">Đội bóng</th>
                    <th scope="col" className="text-danger fw-bold">
                      <i className="bi bi-trophy me-1" />
                      Bàn thắng
                    </th>
                    <th scope="col">Kiến tạo</th>
                  </tr>
                  </thead>
                  <tbody>
                  {currentScorers.map((item) => (
                      <tr key={item.player}>
                        <td>
                          {item.rank === 1 ? (
                              <span className="badge bg-warning text-dark px-2 py-1 fs-6">
                          🥇 1
                        </span>
                          ) : item.rank === 2 ? (
                              <span className="badge bg-secondary text-white px-2 py-1 fs-6">
                          🥈 2
                        </span>
                          ) : item.rank === 3 ? (
                              <span className="badge bg-danger-subtle text-danger px-2 py-1 fs-6">
                          🥉 3
                        </span>
                          ) : (
                              <span className="fw-bold">{item.rank}</span>
                          )}
                        </td>
                        <td className="text-start fw-bold text-dark">
                          <div className="d-flex align-items-center gap-2">
                            <i className="bi bi-person-circle fs-5 text-secondary" />
                            <span>{item.player}</span>
                          </div>
                        </td>
                        <td className="text-start text-secondary">
                          <div className="d-flex align-items-center gap-2">
                            <TeamLogo teamName={item.team} size={20} />
                            <span>{item.team}</span>
                          </div>
                        </td>
                        <td className="fs-5 fw-bold text-danger">{item.goals}</td>
                        <td className="fw-semibold text-secondary">{item.assists}</td>
                      </tr>
                  ))}
                  </tbody>
                </table>
              </div>
            </div>
        )}
      </div>
  );
}