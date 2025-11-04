import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, requireConfig = false }) {
  const { user, configKey } = useAuth();

  if (!user) return <Navigate to="/" />;
  if (requireConfig && !configKey) return <Navigate to="/config" />;
  return children;
}
