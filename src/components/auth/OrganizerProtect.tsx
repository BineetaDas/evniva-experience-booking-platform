
import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../hooks/useRedux";

const OrganizerProtect = ({ children }: { children: ReactNode }) => {
  const { isAuthenticate, role } = useAppSelector(
    (state) => state.auth,
  );

  const isProtected =
    isAuthenticate && (role === "admin" || role === "organizer");

  return isProtected ? (
    <>{children}</>
  ) : (
    <Navigate to="/" replace />
  );
};

export default OrganizerProtect;
