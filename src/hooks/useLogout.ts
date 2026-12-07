import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuthStore, type AuthUser } from "@/store/authStore";

export function useLogout(fallbackRole: AuthUser["role"]) {
  const navigate = useNavigate();
  const currentRole = useAuthStore((state) => state.currentUser?.role);
  const logout = useAuthStore((state) => state.logout);

  return useCallback(() => {
    const loginRole = currentRole ?? fallbackRole;

    logout();
    navigate(`/login/${loginRole}`, { replace: true });
    toast.success("Signed out");
  }, [currentRole, fallbackRole, logout, navigate]);
}
