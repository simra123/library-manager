import api from "@/services/api";

export const getAdminDashboardAnalytics = async () => {
  const { data } = await api.get("/dahsboard/analytics");

  if (!data?.analytics) {
    throw new Error("Invalid dashboard analytics response");
  }

  return data.analytics;
};