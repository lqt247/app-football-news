import { useEffect, useState } from "react";
import { fetchArticleImage } from "../services/articleApi";

// chuyen doi tu link bai sang link anh
export function useArticleImage(link?: string) {
  const [image, setImage] = useState("");

  useEffect(() => {
    if (!link) return;
    fetchArticleImage(link)
      .then(setImage)
      .catch(() => {}); 
  }, [link]);

  return image;
}