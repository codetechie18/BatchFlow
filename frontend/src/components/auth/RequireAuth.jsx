import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function RequireAuth({ children, role }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    // Redirect to login if unauthenticated
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (role && user.role?.toLowerCase() !== role.toLowerCase()) {
    // If strict role check fails, bounce them back to their authorized root
    const userRole = user.role?.toLowerCase();
    if (userRole === "teacher") return <Navigate to="/teacher/dashboard" replace />;
    if (userRole === "admin" || userRole === "owner") return <Navigate to="/" replace />;
    if (userRole === "student") return <Navigate to="/student/dashboard" replace />;
    return <Navigate to="/login" replace />;
  }

  return children;
}
