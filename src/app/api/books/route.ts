import { prisma } from "@/lib/prisma";

export async function GET() {
    const books = await prisma.book.findMany();

    return Response.json(books);
}

export async function POST() {
    const book = prisma.book.create({
        data: {
            content: "Test",
            pdfPath: ".",
            title: "Book"
        }
    });

    return Response.json(book);
}
