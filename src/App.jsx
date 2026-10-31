import Header from "./components/Header/Header";
import "./App.css"; 
import Home from "./pages/Home";
import News from "./pages/News";
import Fixtures from "./pages/Fixtures";
import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh" }}>
      <Header />



      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tin-tuc" element={<News />} />
          <Route path="/lich-thi-dau" element={<Fixtures />} />
        </Routes>
      </main>
    </div>
  );
}
