import { useEffect, useState } from "react";

export default function ScrollToTop() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShow(window.scrollY > 300);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (!show) return null;

    return (
        <button
            type="button"
            className="btn btn-success rounded-circle shadow position-fixed bottom-0 end-0 m-4"
            style={{ width: 42, height: 42, zIndex: 1000 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            title="Len dau trang"
        >
            <i className="bi bi-arrow-up" />
        </button>
    );
}