import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { prisma } from "@/lib/prisma";

type RouteContext = {
    params: Promise<{
        id: string;
    }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
    const { id } = await params;
    const bookId = Number(id);

    if (!Number.isInteger(bookId)) {
        return Response.json({ error: "Invalid book id" }, { status: 400 });
    }

    const book = await prisma.book.findUnique({
        where: { id: bookId },
        select: {
            title: true,
            pdfPath: true,
        },
    });

    if (!book) {
        return Response.json({ error: "Book not found" }, { status: 404 });
    }

    const pdfStats = await stat(book.pdfPath).catch(() => null);

    if (!pdfStats?.isFile()) {
        return Response.json({ error: "PDF not found" }, { status: 404 });
    }

    const fileName = path.basename(book.pdfPath);
    const stream = createReadStream(book.pdfPath);

    return new Response(Readable.toWeb(stream) as ReadableStream, {
        headers: {
            "Content-Type": "application/pdf",
            "Content-Length": pdfStats.size.toString(),
            "Content-Disposition": `inline; filename="${fileName}"`,
        },
    });
}
