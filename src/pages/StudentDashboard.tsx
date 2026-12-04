import { useEffect, useState } from "react";
import { BookOpen, Clock, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/StatCard";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/EmptyState";
import { useAuthStore } from "@/store/authStore";
// @ts-ignore JavaScript service has no declaration file.
import { getStudentDashboardAnalytics } from "@/services/studentDashboardService";

const formatDate = (value: string): string => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
};

type Analytics = {
  CurrentlyBorrowed: number;
  DueSoon: number;
  ReturnedBooks: number;
};

type BorrowedBook = {
  BookId: number;
  Title: string;
  Author: string;
  CategoryId: number;
  CategoryName: string;
  IssuedAt: string;
  DueAt: string;
  IsOverdue: boolean;
};

export default function StudentDashboard() {
  const currentUser = useAuthStore((s) => s.currentUser);

  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [borrowedBooks, setBorrowedBooks] = useState<BorrowedBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getStudentDashboardAnalytics()
      .then((data: { analytics: Analytics; borrowedBooks: BorrowedBook[] }) => {
        if (!active) return;

        setAnalytics(data.analytics);
        setBorrowedBooks(data.borrowedBooks);
      })
      .catch((error: unknown) => {
        if (active) {
          toast.error(
            error instanceof Error
              ? error.message || "Unable to load student dashboard"
              : "Unable to load student dashboard",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const firstName = (currentUser?.name ?? "").split(" ")[0] || "there";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          Hi, {firstName} 👋
        </h2>
        <p className="text-muted-foreground">
          Here are the books you've borrowed.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Currently Borrowed"
          value={loading ? "..." : analytics?.CurrentlyBorrowed ?? 0}
          icon={BookOpen}
          accent="primary"
        />

        <StatCard
          label="Due Soon"
          value={loading ? "..." : analytics?.DueSoon ?? 0}
          icon={Clock}
          accent="warning"
        />

        <StatCard
          label="Returned"
          value={loading ? "..." : analytics?.ReturnedBooks ?? 0}
          icon={CheckCircle2}
          accent="success"
        />
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="p-4 border-b">
          <h3 className="font-semibold">My Borrowed Books</h3>
        </div>

        {loading ? (
          <div className="p-6 text-sm text-muted-foreground">
            Loading borrowed books...
          </div>
        ) : borrowedBooks.length === 0 ? (
          <EmptyState
            title="No borrowed books"
            description="Visit the library to check out a book."
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Book ID</TableHead>
                <TableHead>Book</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {borrowedBooks.map((book) => (
                <TableRow
                  key={`${book.BookId}-${book.IssuedAt}`}
                >
                  <TableCell className="font-mono text-xs">
                    {book.BookId}
                  </TableCell>

                  <TableCell>
                    <div className="font-medium">{book.Title}</div>
                    <div className="text-xs text-muted-foreground">
                      {book.Author}
                    </div>
                  </TableCell>

                  <TableCell>{formatDate(book.IssuedAt)}</TableCell>
                  <TableCell>{formatDate(book.DueAt)}</TableCell>

                  <TableCell>
                    {book.IsOverdue ? (
                      <Badge variant="destructive">Overdue</Badge>
                    ) : (
                      <Badge className="bg-warning text-warning-foreground">
                        Borrowed
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
}