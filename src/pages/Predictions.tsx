import { useState } from "react";
import { LEAGUES, MATCHES } from "../data/footballData";
import PredictionCard from "../components/PredictionCard";
import {
    getPredictions,
    removePrediction,
    savePrediction,
} from "../services/predictionService";
import type { Prediction } from "../types/prediction";

export default function Predictions() {
    const [predictions, setPredictions] = useState<Prediction[]>(() => getPredictions());
    const [leagueId, setLeagueId] = useState("all");
    const [onlySaved, setOnlySaved] = useState(false);

    const upcomingMatches = MATCHES.filter((m) => m.status === "UPCOMING");

    const filteredMatches = upcomingMatches.filter((m) => {
        const matchLeague = leagueId === "all" || m.leagueId === leagueId;
        const isSaved = predictions.some((p) => p.matchId === m.id);
        if (onlySaved && !isSaved) return false;
        return matchLeague;
    });

    const handleSave = (matchId: string, home: number, away: number) => {
        setPredictions(savePrediction(matchId, home, away));
    };

    const handleRemove = (matchId: string) => {
        setPredictions(removePrediction(matchId));
    };

    return (
        <div className="container py-4">
            <div className="bg-success text-white p-4 rounded-4 mb-4">
                <h1 className="h3 fw-bold mb-1">Dự đoán tỉ số</h1>
                <p className="mb-2 small">
                    Chọn tỉ số cho các trận sắp diễn ra. Dữ liệu được lưu ngay trên trình duyệt.
                </p>
                <span className="badge bg-white text-success">
          Đã dự đoán: {predictions.length} / {upcomingMatches.length} trận
        </span>
            </div>

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
                <div className="d-flex flex-wrap gap-2">
                    <button
                        type="button"
                        className={`btn btn-sm ${
                            leagueId === "all" ? "btn-success" : "btn-outline-secondary"
                        }`}
                        onClick={() => setLeagueId("all")}
                    >
                        Tất cả
                    </button>
                    {LEAGUES.map((l) => (
                        <button
                            key={l.id}
                            type="button"
                            className={`btn btn-sm ${
                                leagueId === l.id ? "btn-success" : "btn-outline-secondary"
                            }`}
                            onClick={() => setLeagueId(l.id)}
                        >
                            {l.shortName}
                        </button>
                    ))}
                </div>

                <div className="form-check">
                    <input
                        id="onlySavedCheck"
                        type="checkbox"
                        className="form-check-input"
                        checked={onlySaved}
                        onChange={(e) => setOnlySaved(e.target.checked)}
                    />
                    <label htmlFor="onlySavedCheck" className="form-check-label small">
                        Chỉ hiện trận đã dự đoán
                    </label>
                </div>
            </div>

            {filteredMatches.length === 0 ? (
                <div className="text-center py-5 text-secondary">
                    Không có trận đấu nào phù hợp.
                </div>
            ) : (
                <div className="row row-cols-1 row-cols-md-2 g-4">
                    {filteredMatches.map((m) => (
                        <div className="col" key={m.id}>
                            <PredictionCard
                                match={m}
                                saved={predictions.find((p) => p.matchId === m.id)}
                                onSave={handleSave}
                                onRemove={handleRemove}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}