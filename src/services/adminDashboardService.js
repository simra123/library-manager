import api from "@/services/api";

export const getAdminDashboardAnalytics = async () => {
  const { data } = await api.get("/dahsboard/analytics");

  if (!data?.analytics) {
    throw new Error("Invalid dashboard analytics response");
  }

  return data.analytics;
};

export const getAdminDashboardActivities = async () => {
  const { data } = await api.get("/issued-books");

  if (!Array.isArray(data?.issuedBooks)) {
    throw new Error("Invalid dashboard activity response");
  }

  return data.issuedBooks
    .flatMap((loan) => {
      const key = `${loan.StudentId}-${loan.BookId}-${loan.IssuedAt}`;
      const activities = [
        {
          id: `issued-${key}`,
          action: "Book Issued",
          detail: `${loan.BookTitle} issued to ${loan.StudentName}`,
          occurredAt: loan.IssuedAt,
        },
      ];

      if (loan.ReturnedAt) {
        activities.push({
          id: `returned-${key}`,
          action: "Book Returned",
          detail: `${loan.BookTitle} returned by ${loan.StudentName}`,
          occurredAt: loan.ReturnedAt,
        });
      }

      return activities;
    })
    .filter((activity) => Boolean(activity.occurredAt))
    .sort(
      (left, right) =>
        new Date(right.occurredAt).getTime() -
        new Date(left.occurredAt).getTime(),
    );
};
