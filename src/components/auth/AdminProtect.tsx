import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../hooks/useRedux";

const AdminProtect = ({ children }: { children: ReactNode }) => {
  const { isAuthenticate, role } = useAppSelector(
    (state) => state.auth,
  );

  console.log("Admin Protection:", { isAuthenticate, role });

  if (!isAuthenticate || role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default AdminProtect;