export type AdminDashboardAnalytics = {
  TotalBooks: number;
  TotalCategories: number;
  TotalStudents: number;
  IssuedBooks: number;
  ReturnedBooks: number;
};

export type AdminDashboardActivity = {
  id: string;
  action: string;
  detail: string;
  occurredAt: string;
};

export function getAdminDashboardAnalytics(): Promise<AdminDashboardAnalytics>;

export function getAdminDashboardActivities(): Promise<
  AdminDashboardActivity[]
>;
