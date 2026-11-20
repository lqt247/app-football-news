import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout";
import Home from "../pages/Home";
import News from "../pages/News";
import NewsDetail from "../pages/NewsDetail";
import Favorites from "../pages/Favorites";
import Fixtures from "../pages/Fixtures";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ErrorPage from "./ErrorPage";
import RequireAuth from "./RequireAuth";
import CategoryList from "../pages/CategoryList";
import CategoryNews from "../pages/CategoryNews";


export default function Router() {
    return (
        <Routes>
            {/* Trang độc lập không layout */}
            <Route path="/dang-nhap" element={<Login />} />
            <Route path="/dang-ky" element={<Register />} />

            {/* Redirect tương thích ngược */}
            <Route path="/login" element={<Navigate to="/dang-nhap" replace />} />
            <Route path="/register" element={<Navigate to="/dang-ky" replace />} />

            {/* Trang có Header và Footer chung */}
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/danh-muc" element={<CategoryList />} />
                <Route path="/danh-muc/:id" element={<CategoryNews />} />
                <Route path="/tin-tuc" element={<News />} />
                <Route path="/tin-tuc/:id" element={<NewsDetail />} />
                <Route path="/yeu-thich" element={ <RequireAuth><Favorites /></RequireAuth> } />
                <Route path="/lich-thi-dau" element={<Fixtures />} />
                <Route path="*" element={<ErrorPage />} />
            </Route>
        </Routes>
    );
}