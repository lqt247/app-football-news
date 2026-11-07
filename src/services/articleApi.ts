export interface ArticleDetail {
  image: string;
  paragraphs: string[];
}

// lay html cua bai viet tu link, tra ve html
async function fetchHtml(link: string): Promise<string> {
  const path = new URL(link).pathname; // binh thuong no co / truoc link, nen lay pathname de lay phan sau domain
  const res = await fetch("/proxy/bongda" + path);
  if (!res.ok) throw new Error("khong tai dc bai viet: " + link);
  return await res.text();
}

export async function fetchArticle(link: string): Promise<ArticleDetail> {
  const html = await fetchHtml(link);
  const doc = new DOMParser().parseFromString(html, "text/html");

  // Anh dai dien 
  let image = "";
  const metaImage = doc.querySelector('meta[property="og:image"]');
  if (metaImage) {
    image = metaImage.getAttribute("content") || "";
  }

  // tim than bai, vi se xml co nhieu the p nen phai lam ntn
  let best: Element | null = null;
  let bestLen = 0;
  for (const el of Array.from(doc.querySelectorAll("div, article, section"))) {
    let len = 0;
    for (const p of Array.from(el.querySelectorAll(":scope > p"))) {
      const text = p.textContent || ""; 
      len += text.trim().length;
    }
    if (len > bestLen) {
      best = el;
      bestLen = len;
    }
  }

  let paragraphs: string[] = [];
  if (best) {
    paragraphs = Array.from(best.querySelectorAll(":scope > p"))
      .map((p) => {
        const text = p.textContent || ""; 
        return text.trim();
      })
      .filter((t) => t.length > 0);
  }

  return { image, paragraphs };
}

// bien ghi nho anh da lay tu link bai viet, de lan sau khong phai fetch nua
const imageCache = new Map<string, string>();

// chi lay anh dai dien cua bai viet, khong lay noi dung
export async function fetchArticleImage(link: string): Promise<string> {
  const cached = imageCache.get(link);
  if (cached !== undefined) return cached;

  const html = await fetchHtml(link);
  const doc = new DOMParser().parseFromString(html, "text/html");
  
  // Anh dai dien
  let image = "";
  const metaImage = doc.querySelector('meta[property="og:image"]');
  if (metaImage) {
    image = metaImage.getAttribute("content") || "";
  }

  imageCache.set(link, image);
  return image;
}
