import type { Prediction } from "../types/prediction";

const STORAGE_KEY = "football_predictions";

export function getPredictions(): Prediction[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        return JSON.parse(raw) as Prediction[];
    } catch {
        return [];
    }
}

export function savePrediction(matchId: string, homeScore: number, awayScore: number): Prediction[] {
    const list = getPredictions();
    const next: Prediction = {
        matchId,
        homeScore,
        awayScore,
        updatedAt: new Date().toISOString(),
    };

    const index = list.findIndex((p) => p.matchId === matchId);
    if (index >= 0) {
        list[index] = next;
    } else {
        list.push(next);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return list;
}

export function removePrediction(matchId: string): Prediction[] {
    const list = getPredictions().filter((p) => p.matchId !== matchId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return list;
}