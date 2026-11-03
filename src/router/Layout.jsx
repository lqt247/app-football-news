import { Outlet } from "react-router-dom";
import Header from "../components/Header.jsx"; //
import { Footer } from "../components/Footer.jsx";

export default function Layout() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh" }}>
      <Header />
      <main>
        <Outlet />
      </main>
       <Footer />
    </div>
  );
}
