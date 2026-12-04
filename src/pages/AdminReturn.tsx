
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { EmptyState } from "@/components/EmptyState";
// @ts-expect-error The JavaScript service has no declaration file yet.
import { getIssuedBooks, returnBook } from "@/services/issuedBookService";
// @ts-expect-error The JavaScript utility has no declaration file yet.
import { formatDate, today } from "@/utils/date";

type IssuedBook = {
  BookId: number | string;
  BookTitle: string;
  StudentId: number | string;
  StudentName: string;
  IssuedAt: string;
  DueAt: string;
  ReturnedAt: string | null;
};

export default function ReturnPage() {
  const [items, setItems] = useState<IssuedBook[]>([]);
  const [loading, setLoading] = useState(true);
  const [returningKey, setReturningKey] = useState<string | null>(null);

  const fetchIssuedBooks = async () => {
    try {
      const data = await getIssuedBooks();
      setItems(data);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not load issued books",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchIssuedBooks();
  }, []);

  const doReturn = async (item: IssuedBook) => {
    const key = `${item.StudentId}-${item.BookId}-${item.IssuedAt}`;

    setReturningKey(key);

    try {
      await returnBook({
        book_id: Number(item.BookId),
        student_id: Number(item.StudentId),
        returned_at: today(),
      });

      toast.success(`"${item.BookTitle}" returned successfully`);

      // Refresh issued books after returning
      await fetchIssuedBooks();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not return book",
      );
    } finally {
      setReturningKey(null);
    }
  };

  return (
    <Card className="p-0 overflow-hidden">
      <div className="p-4 border-b">
        <h3 className="font-semibold">Issued Books</h3>
      </div>

      {loading ? (
        <EmptyState title="Loading issued books..." />
      ) : items.length === 0 ? (
        <EmptyState title="Nothing issued yet" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Book ID</TableHead>
              <TableHead>Book</TableHead>
              <TableHead>Student ID</TableHead>
              <TableHead>Student</TableHead>
              <TableHead>Issue Date</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Return Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {items.map((item) => {
              const key = `${item.StudentId}-${item.BookId}-${item.IssuedAt}`;
              const isReturned = item.ReturnedAt !== null;
              const overdue =
                !isReturned && item.DueAt < today();

              return (
                <TableRow key={key}>
                  <TableCell className="font-mono text-xs">
                    {item.BookId}
                  </TableCell>

                  <TableCell className="font-medium">
                    {item.BookTitle}
                  </TableCell>

                  <TableCell className="font-mono text-xs">
                    {item.StudentId}
                  </TableCell>

                  <TableCell>{item.StudentName}</TableCell>

                  <TableCell>{formatDate(item.IssuedAt)}</TableCell>

                  <TableCell>{formatDate(item.DueAt)}</TableCell>

                  <TableCell>
                    {item.ReturnedAt
                      ? formatDate(item.ReturnedAt)
                      : "-"}
                  </TableCell>

                  <TableCell>
                    {isReturned ? (
                      <Badge className="bg-success text-success-foreground">
                        Returned
                      </Badge>
                    ) : overdue ? (
                      <Badge variant="destructive">Overdue</Badge>
                    ) : (
                      <Badge className="bg-warning text-warning-foreground">
                        Issued
                      </Badge>
                    )}
                  </TableCell>

                  <TableCell className="text-right">
                    {!isReturned && (
                      <Button
                        size="sm"
                        onClick={() => void doReturn(item)}
                        disabled={returningKey === key}
                      >
                        {returningKey === key ? "Returning..." : "Return"}
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
    </Card>
  );
}
