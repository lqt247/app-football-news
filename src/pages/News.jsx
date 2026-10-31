import { useDispatch, useSelector } from "react-redux";
import { incrementClick } from "../store/newsSlice";

export default function News() {
  const dispatch = useDispatch();
  const soLuotBam = useSelector((state) => state.news.clickCount);

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h2>test redux</h2>
      <p style={{ fontSize: "24px", }}>
       so bam: <span style={{ color: "red"}}>{soLuotBam}</span>
      </p>
      <button onClick={() => dispatch(incrementClick())} > test redux </button>
    </div>
  );
}
