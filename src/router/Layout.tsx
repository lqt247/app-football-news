import { Outlet } from "react-router-dom";
import Header from "../components/Header.tsx";
import { Footer } from "../components/Footer.tsx";
import ScrollToTop from "../components/ScrollToTop.tsx";

export default function Layout() {
    return (
        <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh" }}>
            <Header />
            <main>
                <Outlet />
            </main>
            <ScrollToTop />
            <Footer />
        </div>
    );
}