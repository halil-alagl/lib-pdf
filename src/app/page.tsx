import { headers } from "next/headers";
import Book from "@/components/Book";
import Settings from "@/components/Settings";

type BookRecord = {
  id: number;
  title: string;
  pdfPath: string;
  coverImageUrl?: string | null;
};

async function getBooks(): Promise<BookRecord[]> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "http";

  const response = await fetch(`${protocol}://${host}/api/books`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load books");
  }

  return response.json();
}

export default async function Home() {
  const books = await getBooks();

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-10 font-sans text-zinc-950 sm:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="flex items-end justify-between border-b border-zinc-200 pb-5">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-zinc-500">
              Library
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-normal text-zinc-950">
              Books
            </h1>
          </div>
          <p className="text-sm font-medium text-zinc-500">
            {books.length} {books.length === 1 ? "book" : "books"}
          </p>
          <Settings />
        </header>

        {books.length > 0 ? (
          <section className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {books.map((book) => (
              <Book key={book.id} book={book} />
            ))}
          </section>
        ) : (
          <section className="flex min-h-72 items-center justify-center rounded-md border border-dashed border-zinc-300 bg-white">
            <p className="text-sm font-medium text-zinc-500">
              No books in the library yet.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
