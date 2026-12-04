import api from "@/services/api";

export const updateStudentProfile = async (payload) => {
  const { data } = await api.patch("/students/profile", payload);

  if (!data?.student) {
    throw new Error("Invalid student profile response");
  }

  return data.student;
};