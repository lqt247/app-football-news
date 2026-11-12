export type MatchStatus = "FINISHED" | "LIVE" | "UPCOMING";

export interface Match {
    id: string;
    leagueId: string;
    leagueName: string;
    round: string;
    date: string;
    time: string;
    homeTeam: string;
    homeScore?: number;
    awayTeam: string;
    awayScore?: number;
    status: MatchStatus;
    stadium: string;
    liveMinute?: string;
}

export interface TeamStanding {
    rank: number;
    team: string;
    played: number;
    won: number;
    drawn: number;
    lost: number;
    goalsFor: number;
    goalsAgainst: number;
    goalDifference: number;
    points: number;
    form: ("W" | "D" | "L")[];
}

export interface TopScorer {
    rank: number;
    player: string;
    team: string;
    goals: number;
    assists: number;
}

export interface League {
    id: string;
    name: string;
    shortName: string;
    country: string;
    icon: string;
    badgeColor: string;
}

