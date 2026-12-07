import { useEffect, useState } from "react";
import {
  BookOpen,
  Tags,
  Users,
  ArrowRightLeft,
  RotateCcw,
  Activity,
} from "lucide-react";
import { toast } from "sonner";
import { StatCard } from "@/components/StatCard";
import { Card } from "@/components/ui/card";
import {
  getAdminDashboardActivities,
  getAdminDashboardAnalytics,
  type AdminDashboardActivity,
  type AdminDashboardAnalytics,
} from "@/services/adminDashboardService";

const relativeTime = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

function formatActivityTime(value: string) {
  const timestamp = new Date(value).getTime();
  if (Number.isNaN(timestamp)) return value;

  const seconds = Math.round((timestamp - Date.now()) / 1000);
  const ranges: Array<[number, Intl.RelativeTimeFormatUnit]> = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [7, "day"],
    [4.345, "week"],
    [12, "month"],
    [Number.POSITIVE_INFINITY, "year"],
  ];

  let duration = seconds;
  for (const [range, unit] of ranges) {
    if (Math.abs(duration) < range) {
      if (unit === "second" && Math.abs(duration) < 10) return "just now";
      return relativeTime.format(Math.round(duration), unit);
    }
    duration /= range;
  }

  return value;
}

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState<AdminDashboardAnalytics | null>(
    null,
  );
  const [activities, setActivities] = useState<AdminDashboardActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [activitiesLoading, setActivitiesLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getAdminDashboardAnalytics()
      .then((data) => {
        if (active) setAnalytics(data);
      })
      .catch((error: unknown) => {
        if (active) {
          toast.error(
            error instanceof Error && error.message
              ? error.message
              : "Unable to load dashboard",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    getAdminDashboardActivities()
      .then((data) => {
        if (active) setActivities(data);
      })
      .catch((error: unknown) => {
        if (active) {
          toast.error(
            error instanceof Error && error.message
              ? error.message
              : "Unable to load recent activity",
          );
        }
      })
      .finally(() => {
        if (active) setActivitiesLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Welcome back 👋</h2>
        <p className="text-muted-foreground">
          Here's what's happening in your library today.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          label="Total Books"
          value={loading ? "..." : (analytics?.TotalBooks ?? 0)}
          icon={BookOpen}
          accent="primary"
        />

        <StatCard
          label="Categories"
          value={loading ? "..." : (analytics?.TotalCategories ?? 0)}
          icon={Tags}
          accent="success"
        />

        <StatCard
          label="Students"
          value={loading ? "..." : (analytics?.TotalStudents ?? 0)}
          icon={Users}
          accent="primary"
        />

        <StatCard
          label="Issued"
          value={loading ? "..." : (analytics?.IssuedBooks ?? 0)}
          icon={ArrowRightLeft}
          accent="warning"
        />

        <StatCard
          label="Returned"
          value={loading ? "..." : (analytics?.ReturnedBooks ?? 0)}
          icon={RotateCcw}
          accent="success"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-1">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-4 w-4 text-primary" />
            <h3 className="font-semibold">Recent Activity</h3>
          </div>

          {activitiesLoading ? (
            <p className="text-sm text-muted-foreground">
              Loading recent activity...
            </p>
          ) : activities.length === 0 ? (
            <p className="text-sm text-muted-foreground">No activity yet.</p>
          ) : (
            <ul className="divide-y">
              {activities.slice(0, 8).map((a) => (
                <li
                  key={a.id}
                  className="py-3 flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="text-sm font-medium">{a.action}</div>
                    <div className="text-sm text-muted-foreground">
                      {a.detail}
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatActivityTime(a.occurredAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* <Card className="p-6">
          <h3 className="font-semibold mb-4">Low Availability</h3>

          {lowStock.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              All books in stock.
            </p>
          ) : (
            <ul className="space-y-3">
              {lowStock.map((b) => (
                <li
                  key={b.id}
                  className="flex items-center justify-between"
                >
                  <div>
                    <div className="text-sm font-medium truncate">
                      {b.title}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {b.author}
                    </div>
                  </div>

                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      b.available === 0
                        ? "bg-destructive/10 text-destructive"
                        : "bg-warning/15 text-warning-foreground"
                    }`}
                  >
                    {b.available === 0
                      ? "Out of stock"
                      : `${b.available} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card> */}
      </div>
    </div>
  );
}
