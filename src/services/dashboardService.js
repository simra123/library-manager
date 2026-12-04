import axios from "axios";
import { useAuthStore } from "@/store/authStore";

const dashboardApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getAdminDashboardAnalytics = async () => {
  const token = useAuthStore.getState().token;

  const { data } = await dashboardApi.get("/dahsboard/analytics", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!data?.analytics) {
    throw new Error("Invalid dashboard response");
  }

  return data.analytics;
};