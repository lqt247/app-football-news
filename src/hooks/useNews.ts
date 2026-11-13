import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchNews } from "../store/newsSlice";

export function useNews() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.news.items);
  const status = useAppSelector((state) => state.news.status);

  // Kho còn trống thì đi lấy tin
  useEffect(() => {
    if (status === "waiting") {
      dispatch(fetchNews());
    }
  }, [status, dispatch]);

  return {
    news: items,
    loading: status === "waiting" || status === "loading",
    failed: status === "failed",
  };
}