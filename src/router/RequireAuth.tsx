import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "../store/hooks";

// file xu ly route cho trang yeu thich, lich thi dau, chi cho phep vao khi da dang nhap
export default function RequireAuth({ children }: { children: ReactNode }) {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const location = useLocation();

  if (isAuthenticated === false) {
    return <Navigate to="/dang-nhap" state={{ from: location }} replace />;
  }

  return children;
}