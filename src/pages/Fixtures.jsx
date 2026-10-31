import "./css/Fixtures.css";

export default function Fixtures() {
  const mockMatches = [
    { id: 1, home: "Arsenal", away: "Chelsea", score: "2 - 1" },
    { id: 2, home: "Real Madrid", away: "Man City", score: "0 - 0" }
  ];

  return (
    <div className="fixtures-container">
      <h2> Kết quả & Lịch thi đấu</h2>
      {mockMatches.map((match) => (
        <div key={match.id} className="match-card">
          <span className="match-team">{match.home}</span>
          <span className="match-score">{match.score}</span>
          <span className="match-team">{match.away}</span>
        </div>
      ))}
    </div>
  );
}
