import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children, role }) {
  const { role: userRole } = useContext(AuthContext);

  if (userRole !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}