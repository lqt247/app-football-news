import "./App.css"; 
import { Routes, Route } from "react-router-dom";
import Layout from "./router/Layout";
import Home from "./pages/Home";
import News from "./pages/News";
import Fixtures from "./pages/Fixtures";
import Login from "./pages/Login"; 

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />


      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/tin-tuc" element={<News />} />
        <Route path="/lich-thi-dau" element={<Fixtures />} />
      </Route>
    </Routes>
  );
}
