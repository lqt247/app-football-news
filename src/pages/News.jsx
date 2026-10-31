import "./css/News.css";

export default function News() {
  const mockArticles = [
    { id: 1, title: "Man United lội ngược dòng kịch tính 3-2", summary: "Trận đấu nghẹt thở tại Old Trafford khép lại với bàn thắng quý giá ở phút bù giờ." },
    { id: 2, title: "Real Madrid giữ vững ngôi đầu bảng La Liga", summary: "Chiến thắng tối thiểu 1-0 giúp Kền kền trắng gia tăng cách biệt với đội xếp sau." }
  ];

  return (
    <div className="news-container">
      <h2> Tin tức mới nhất</h2>
      {mockArticles.map((art) => (
        <div key={art.id} className="news-card">
          <h3 className="news-title">{art.title}</h3>
          <p className="news-summary">{art.summary}</p>
        </div>
      ))}
    </div>
  );
}
