
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowRightLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// @ts-expect-error The JavaScript API module does not currently have a declaration file.
import api from "@/services/api"; // Ensure the import is correct
// @ts-expect-error The JavaScript service module does not currently have a declaration file.
import { issueBook } from "@/services/issuedBookService";
// @ts-expect-error The JavaScript date utility does not currently have a declaration file.
import { today, addDays } from "@/utils/date";

interface Student {
  id: string;
  name: string;
}

interface Book {
  id: number;
  title: string;
  available: number;
}

export default function IssuePage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [books, setBooks] = useState<Book[]>([]);

  const [studentId, setStudentId] = useState("");
  const [bookId, setBookId] = useState("");
  const [issueDate, setIssueDate] = useState(today());
  const [dueDate, setDueDate] = useState(addDays(today(), 14));

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchData = async () => {
    try {
      const [studentResponse, bookResponse] = await Promise.all([
        api.get("/students"),
        api.get("/books"),
      ]);

      const studentList: Student[] = studentResponse.data.students.map(
        (s: { Id: number; Name: string }) => ({
          id: String(s.Id),
          name: s.Name,
        }),
      );

      const bookList: Book[] = bookResponse.data.books.map(
        (b: { Id: number; Title: string; Available: number }) => ({
          id: Number(b.Id),
          title: b.Title,
          available: Number(b.Available),
        }),
      );

      setStudents(studentList);
      setBooks(bookList);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not load data",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchData();
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!studentId || !bookId) {
      toast.error("Select a student and a book");
      return;
    }

    if (!issueDate || !dueDate || dueDate < issueDate) {
      toast.error("Due date cannot be earlier than issue date");
      return;
    }

    const selectedStudent = students.find((s) => s.id === studentId);
    const selectedBook = books.find((b) => b.id === Number(bookId));

    if (!selectedStudent || !selectedBook) {
      toast.error("Selected student or book was not found");
      return;
    }

    if (selectedBook.available <= 0) {
      toast.error("Book is unavailable");
      return;
    }

    setSubmitting(true);

    try {
      await issueBook({
        student_id: Number(studentId),
        book_id: Number(bookId),
        issued_at: issueDate,
        due_at: dueDate,
      });

      toast.success(
        `"${selectedBook.title}" issued to ${selectedStudent.name}`,
      );

      setStudentId("");
      setBookId("");

      // Refresh available book quantities after issuing
      await fetchData();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not issue book",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <ArrowRightLeft className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Issue a book</h2>
            <p className="text-sm text-muted-foreground">
              Select a student and available book
            </p>
          </div>
        </div>

        {loading ? (
          <p className="text-sm text-muted-foreground">Loading students and books...</p>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <div className="grid gap-2">
              <Label>Student</Label>
              <Select value={studentId} onValueChange={setStudentId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select student" />
                </SelectTrigger>
                <SelectContent>
                  {students.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name} ({s.id})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label>Book</Label>
              <Select value={bookId} onValueChange={setBookId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select book" />
                </SelectTrigger>
                <SelectContent>
                  {books.map((b) => (
                    <SelectItem
                      key={b.id}
                      value={String(b.id)}
                      disabled={b.available <= 0}
                    >
                      {b.title} ({b.id}){" "}
                      {b.available <= 0
                        ? "· Unavailable"
                        : `· ${b.available} left`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Issue date</Label>
                <Input
                  type="date"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label>Due date</Label>
                <Input
                  type="date"
                  min={issueDate}
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={submitting || students.length === 0 || books.length === 0}
            >
              {submitting ? "Issuing..." : "Issue Book"}
            </Button>
          </form>
        )}
      </Card>
    </div>
  );
}
