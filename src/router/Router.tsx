import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout";
import Home from "../pages/Home";
import News from "../pages/News";
import NewsDetail from "../pages/NewsDetail";
import CategoryList from "../pages/CategoryList";
import CategoryNews from "../pages/CategoryNews";
import Favorites from "../pages/Favorites";
import Fixtures from "../pages/Fixtures";
import Profile from "../pages/Profile";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ErrorPage from "./ErrorPage";
import Predictions from "../pages/Predictions";

import About from "../pages/About";
import Contact from "../pages/Contact";
import Policy from "../pages/Policy";

import ReadHistory from "../pages/ReadHistory";

export default function Router() {
    return (
        <Routes>
            {/* Trang độc lập không layout */}
            <Route path="/dang-nhap" element={<Login />} />
            <Route path="/dang-ky" element={<Register />} />

            {/* Redirect tương thích ngược */}
            <Route path="/login" element={<Navigate to="/dang-nhap" replace />} />
            <Route path="/register" element={<Navigate to="/dang-ky" replace />} />
            <Route path="/profile" element={<Navigate to="/ho-so" replace />} />

            {/* Trang có Header và Footer chung */}
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/tin-tuc" element={<News />} />
                <Route path="/tin-tuc/:id" element={<NewsDetail />} />
                <Route path="/danh-muc" element={<CategoryList />} />
                <Route path="/danh-muc/:id" element={<CategoryNews />} />
                <Route path="/yeu-thich" element={<Favorites />} />
                <Route path="/lich-su" element={<ReadHistory />} />
                <Route path="/lich-thi-dau" element={<Fixtures />} />
                <Route path="/ho-so" element={<Profile />} />
                <Route path="/gioi-thieu" element={<About />} />
                <Route path="/lien-he" element={<Contact />} />
                <Route path="/dieu-khoan" element={<Policy />} />
                <Route path="*" element={<ErrorPage />} />
                <Route path="/du-doan" element={<Predictions />} />
            </Route>
        </Routes>
    );
}