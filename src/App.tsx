import { useEffect } from "react";
import "./App.css";
import Router from "./router/Router";
import { useAppSelector } from "./store/hooks";

export default function App() {
    const themeMode = useAppSelector((state) => state.theme.mode);

    useEffect(() => {
        document.documentElement.setAttribute("data-bs-theme", themeMode);
    }, [themeMode]);

    return <Router />;
}
