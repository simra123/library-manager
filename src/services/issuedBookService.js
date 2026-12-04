
import api from "@/services/api";

// GET: Fetch all issued books
export const getIssuedBooks = async () => {
  const { data } = await api.get("/issued-books");

  if (!Array.isArray(data?.issuedBooks)) {
    throw new Error("Invalid issued books response");
  }

  return data.issuedBooks;
};

// POST: Issue a book
export const issueBook = async (payload) => {
  const { data } = await api.post("/issued-books", payload);

  if (!data?.issuedBook) {
    throw new Error("Invalid issue book response");
  }

  return data.issuedBook;
};

// POST: Return a book
export const returnBook = async (payload) => {
  const { data } = await api.post("/issued-books/return", payload);

  if (!data?.returnedBook) {
    throw new Error("Invalid return book response");
  }

  return data.returnedBook;
};
