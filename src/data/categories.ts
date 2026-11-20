export interface Category {
  id: string;   // ma danh muc, dung tren duong dan
  name: string;  
  feed: string; // ten file rss
}

export const CATEGORIES: Category[] = [
  { id: "viet-nam", name: "Bóng đá Việt Nam", feed: "viet-nam.rss" },
  { id: "chuyen-nhuong", name: "Tin chuyển nhượng", feed: "tin-chuyen-nhuong.rss" },
  { id: "bong-da-anh", name: "Bóng đá Anh", feed: "bong-da-anh.rss" },
  { id: "bong-da-tbn", name: "Bóng đá Tây Ban Nha", feed: "bong-da-tbn.rss" },
  { id: "bong-da-y", name: "Bóng đá Ý", feed: "bong-da-y.rss" },
  { id: "bong-da-duc", name: "Bóng đá Đức", feed: "bong-da-duc.rss" },
  { id: "bong-da-phap", name: "Bóng đá Pháp", feed: "bong-da-phap.rss" },
  { id: "champions-league", name: "Champions League", feed: "champions-league.rss" },
  { id: "sea-games", name: "SEA Games", feed: "sea-games.rss" },
  { id: "soi-tran", name: "Soi trận", feed: "soi-tran.rss" },
  { id: "hau-truong", name: "Hậu trường sân cỏ", feed: "hau-truong-san-co.rss" },
  { id: "goc-ban-doc", name: "Góc bạn đọc", feed: "goc-ban-doc.rss" },
];