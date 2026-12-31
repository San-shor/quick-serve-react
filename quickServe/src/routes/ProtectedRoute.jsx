import { use } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../components/Context/AuthContext";
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = use(AuthContext);
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }
  if (!isAuthenticated) {
    // Visitors who open the site see the public home page
    if (location.pathname === "/") {
      return <Navigate to="/customer/dashboard" replace />;
    }
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
};

export default ProtectedRoute;
