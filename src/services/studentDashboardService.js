import api from "@/services/api";

export const getStudentDashboardAnalytics = async () => {
  const { data } = await api.get("/students/dashboard/analytics");

  if (!data?.analytics || !Array.isArray(data?.borrowedBooks)) {
    throw new Error("Invalid student dashboard response");
  }

  return data;
};