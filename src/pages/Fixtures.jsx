
export default function Fixtures() {
  const mockMatches = [
    { id: 1, home: "Arsenal", away: "Chelsea", score: "2 - 1" },
    { id: 2, home: "Real Madrid", away: "Man City", score: "0 - 0" }
  ];

  return (
<div className="container py-4">
  <div className="col-lg-6 mx-auto">
    <h2 className="h4 mb-3">Kết quả & Lịch thi đấu</h2>
    {mockMatches.map((m) => (
      <div key={m.id} className="card border-0 border-start border-success border-5 shadow-sm mb-3">
        <div className="card-body d-flex justify-content-between align-items-center">
          <span className="fw-bold">{m.home}</span>
          <span className="badge text-bg-dark fs-6">{m.score}</span>
          <span className="fw-bold">{m.away}</span>
        </div>
      </div>
    ))}
  </div>
</div>
  );
}
