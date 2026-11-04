
   export interface NewsItem {
     id: number;
     category: string;
     title: string;
     summary: string;
     author: string;
     time: string;
   }

export const NEWS: NewsItem[] = [
  {
    id: 1,
    category: "Trong nước",
    title: "Cảng Biển FC ngược dòng phút 90+3, nới rộng khoảng cách trên đỉnh bảng",
    summary: "Bàn thắng muộn giúp đội chủ nhà thắng 3-2 trong trận cầu hay nhất vòng 11.",
    author: "Trần Gia Bảo",
    time: "2 giờ trước",
  },
  {
    id: 2,
    category: "Đội tuyển",
    title: "Đội tuyển chốt danh sách 26 cầu thủ cho đợt tập trung tháng 11",
    summary: "Ban huấn luyện gọi thêm ba gương mặt trẻ và giữ nguyên bộ khung hiện tại.",
    author: "Lê Minh Quân",
    time: "4 giờ trước",
  },
  {
    id: 3,
    category: "Châu Âu",
    title: "Nordhaven thắng derby, Rhinestone City bị cắt mạch bất bại",
    summary: "Hai bàn thắng trong hiệp hai đưa Nordhaven lên ngôi đầu bảng.",
    author: "Phạm Hải Đăng",
    time: "6 giờ trước",
  },
  {
    id: 4,
    category: "Chuyển nhượng",
    title: "Tiền vệ trẻ Lê Hoàng Phúc đồng ý gia hạn hợp đồng đến năm 2030",
    summary: "Bản hợp đồng mới có điều khoản tăng lương theo số trận ra sân.",
    author: "Võ Thùy Linh",
    time: "Hôm qua",
  },
  {
    id: 5,
    category: "Phân tích",
    title: "Vì sao sơ đồ 3-4-3 giúp Bình Minh SC ghi nhiều bàn nhất giải",
    summary: "Hai chấm cánh lên cao tạo ra khoảng trống mà hậu vệ đối phương khó lấp.",
    author: "Đỗ Anh Tuấn",
    time: "Hôm qua",
  },
  {
    id: 6,
    category: "Trong nước",
    title: "Sơn Hà United chia tay huấn luyện viên sau chuỗi 5 trận không thắng",
    summary: "Trợ lý huấn luyện viên sẽ tạm quyền dẫn dắt đội ở trận đấu cuối tuần.",
    author: "Trần Gia Bảo",
    time: "2 ngày trước",
  },
];