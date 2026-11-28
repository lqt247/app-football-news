const TECHS = [
  "React 19 và TypeScript",
  "Redux Toolkit (quản lý tin tức, yêu thích, đăng nhập, giao diện)",
  "React Router (điều hướng, trang yêu cầu đăng nhập)",
  "Bootstrap 5 (giao diện)",
  "Vite (có proxy để lấy tin RSS)",
];

export default function About() {
  return (
    <div className="container py-4">
      <h1 className="mb-3">Giới thiệu</h1>
      <p>
        Tin Bóng Đá là website tin tức bóng đá được làm trong môn Lập trình
        Frontend, Trường Đại học Nông Lâm TP.HCM.
      </p>

      <h2 className="h4 mt-4">Tin tức từ đâu?</h2>
      <p>
        Tin được lấy trực tiếp từ các kênh RSS của bongda.com.vn, gồm tiêu đề,
        ảnh, nội dung và thời gian đăng. Mỗi danh mục tin dùng một kênh RSS riêng.
      </p>

      <h2 className="h4 mt-4">Công nghệ sử dụng</h2>
      <ul>
        {TECHS.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <h2 className="h4 mt-4">Chức năng chính</h2>
      <ul>
        <li>Xem tin mới nhất, tìm kiếm, sắp xếp và phân trang</li>
        <li>Xem tin theo danh mục</li>
        <li>Lịch thi đấu, bảng xếp hạng</li>
        <li>Đăng ký, đăng nhập (giả lập, lưu trên trình duyệt)</li>
        <li>Lưu bài viết yêu thích, đổi giao diện sáng và tối</li>
      </ul>
    </div>
  );
}