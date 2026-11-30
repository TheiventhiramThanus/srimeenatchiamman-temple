import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { authAPI } from "../utils/api";
import { toast } from "sonner";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      // Firebase restores the persisted session before this resolves.
      await authAPI.getSession();
      setIsAuthenticated(true);
    } catch (error) {
      console.log("Auth check failed, redirecting to login:", error);
      toast.error("Please login to access the admin dashboard");
      navigate("/admin");
    } finally {
      setIsChecking(false);
    }
  };

  if (isChecking) {
    return (
      <div className="min-h-screen bg-[#FFF8DC] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#FFD700] border-t-[#8B0000] rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#8B0000] text-lg">Verifying authentication...</p>
          <p className="text-gray-600 text-sm">சரிபார்க்கப்படுகிறது...</p>
        </div>
      </div>
    );
  }

  return isAuthenticated ? <>{children}</> : null;
}
