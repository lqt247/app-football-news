import { incrementClick } from "../store/newsSlice";
import { useDispatch, useSelector } from "react-redux";

export default function News() {
  const dispatch = useDispatch();
  const soLuotBam = useSelector((state: any) => state.news.clickCount);

  return (
    <div className="container py-5 text-center">
      <h2 className="h4 mb-3">Test Redux</h2>
      <p className="fs-4">
        Số lần bấm: <span className="text-danger fw-bold">{soLuotBam}</span>
      </p>
      <button className="btn btn-success" onClick={() => dispatch(incrementClick())}>
        Bấm thử
      </button>
    </div>
  );
}