import { Outlet } from "react-router-dom";
import Header from "../components/Header.tsx";
import { Footer } from "../components/Footer.tsx";
import AuthPromptModal from "../components/AuthPromptModal.tsx";

export default function Layout() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh" }} className="d-flex flex-column">
      <Header />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
      <AuthPromptModal />
    </div>
  );
}
