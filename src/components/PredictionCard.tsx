import { useState } from "react";
import type { Match } from "../types/football";
import type { Prediction } from "../types/prediction";
import TeamLogo from "./TeamLogo";

interface PredictionCardProps {
    match: Match;
    saved?: Prediction;
    onSave: (matchId: string, home: number, away: number) => void;
    onRemove: (matchId: string) => void;
}

export default function PredictionCard({
                                           match,
                                           saved,
                                           onSave,
                                           onRemove,
                                       }: PredictionCardProps) {
    const [home, setHome] = useState(saved ? String(saved.homeScore) : "");
    const [away, setAway] = useState(saved ? String(saved.awayScore) : "");
    const [error, setError] = useState("");

    const handleSave = () => {
        if (home === "" || away === "") {
            setError("Nhập đủ tỉ số 2 đội.");
            return;
        }

        const h = Number(home);
        const a = Number(away);

        if (Number.isNaN(h) || Number.isNaN(a) || h < 0 || a < 0 || h > 20 || a > 20) {
            setError("Tỉ số phải từ 0 đến 20.");
            return;
        }

        setError("");
        onSave(match.id, h, a);
    };

    const handleRemove = () => {
        setHome("");
        setAway("");
        setError("");
        onRemove(match.id);
    };

    return (
        <div className="card border-0 shadow-sm h-100 rounded-3">
            <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-center mb-2 small text-secondary">
                    <span className="fw-semibold text-success">{match.leagueName}</span>
                    <span>
            {match.time} · {match.date}
          </span>
                </div>

                <div className="small text-muted mb-3">
                    {match.round} · {match.stadium}
                </div>

                <div className="d-flex align-items-center justify-content-between gap-2 my-2">
                    <div className="fw-bold text-end" style={{ flex: 1 }}>
                        <TeamLogo teamName={match.homeTeam} size={32} className="mb-1" />
                        {match.homeTeam}
                    </div>

                    <div className="d-flex align-items-center gap-1">
                        <input
                            type="number"
                            min={0}
                            max={20}
                            className="form-control form-control-sm text-center fw-bold"
                            style={{ width: 52 }}
                            value={home}
                            onChange={(e) => setHome(e.target.value)}
                            placeholder="-"
                        />
                        <span className="fw-bold">:</span>
                        <input
                            type="number"
                            min={0}
                            max={20}
                            className="form-control form-control-sm text-center fw-bold"
                            style={{ width: 52 }}
                            value={away}
                            onChange={(e) => setAway(e.target.value)}
                            placeholder="-"
                        />
                    </div>

                    <div className="fw-bold text-start" style={{ flex: 1 }}>
                        <TeamLogo teamName={match.awayTeam} size={32} className="mb-1" />
                        {match.awayTeam}
                    </div>
                </div>

                {error && <div className="text-danger small text-center mt-1">{error}</div>}

                <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">
                    {saved ? (
                        <span className="badge bg-success-subtle text-success">
              Đã dự đoán: {saved.homeScore} - {saved.awayScore}
            </span>
                    ) : (
                        <span className="small text-secondary">Chưa dự đoán</span>
                    )}

                    <div className="d-flex gap-2">
                        {saved && (
                            <button
                                type="button"
                                className="btn btn-sm btn-outline-danger"
                                onClick={handleRemove}
                            >
                                Xóa
                            </button>
                        )}
                        <button
                            type="button"
                            className="btn btn-sm btn-success"
                            onClick={handleSave}
                        >
                            {saved ? "Cập nhật" : "Lưu"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}