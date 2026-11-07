import type { NewsItem } from "../types/news";

export const FEED_HOME = "feed.rss";
export const FEED_READER = "goc-ban-doc.rss";

export function makeId(link: string): string {
  let h = 0;
  for (let i = 0; i < link.length; i++) {
    h = (h * 31 + link.charCodeAt(i)) | 0;
  }
  return Math.abs(h).toString(36);
}

// lay chuoi xml tu feed bongdaa
async function fetchXml(feed: string): Promise<string> {
  const res = await fetch("/proxy/bongda/" + feed);
  if (!res.ok) throw new Error("loi RSS: " + feed);
  return await res.text();
}

// feed mặc định là RSS trang chủ
export const fetchFootballNews = async (feed: string = FEED_HOME): Promise<NewsItem[]> => {
  try {
    const text = await fetchXml(feed);
    const xml = new DOMParser().parseFromString(text, "text/xml");

    // mot <item> trong RSS co cac tag: title, link, pubDate, guid, category, description
    return Array.from(xml.querySelectorAll("item")).map((item) => {
      const get = (tag: string) => item.querySelector(tag)?.textContent?.trim() ?? "";
      const link = get("link");

      return {
        id: makeId(link),
        title: get("title"),
        pubDate: get("pubDate"),
        link,
        guid: get("guid"),
        author: get("category"), // chuyen muc (bonda.vn co nhieu lam)
        thumbnail: "",           
        description: get("description"),
        content: "",
      };
    });
  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
};