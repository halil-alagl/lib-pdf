import Link from "next/link";

type BookRecord = {
    id: number;
    title: string;
    pdfPath: string;
    coverImageUrl?: string | null;
};

type BookProps = {
    book: BookRecord;
    href?: string;
    className?: string;
};

export default function Book({ book, href, className = "" }: BookProps) {
    const bookHref = href ?? `/api/books/${book.id}/pdf`;
    const coverStyle = book.coverImageUrl
        ? { backgroundImage: `url(${JSON.stringify(book.coverImageUrl)})` }
        : undefined;

    return (
        <Link
            href={bookHref}
            prefetch={false}
            aria-label={`Open ${book.title}`}
            className={`group block w-40 shrink-0 focus:outline-none ${className}`}
        >
            <article className="relative aspect-[2/3] overflow-hidden rounded-sm bg-stone-100 shadow-[0_14px_28px_rgba(15,23,42,0.18)] ring-1 ring-black/10 transition duration-200 group-hover:-translate-y-1 group-hover:shadow-[0_18px_34px_rgba(15,23,42,0.24)] group-focus-visible:ring-2 group-focus-visible:ring-emerald-500">
                <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/30 via-black/10 to-transparent" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.18),rgba(255,255,255,0)_22%,rgba(0,0,0,0.08)_94%,rgba(0,0,0,0.22))]" />

                {book.coverImageUrl ? (
                    <div
                        role="img"
                        aria-label={`${book.title} cover`}
                        className="absolute inset-0 bg-cover bg-center"
                        style={coverStyle}
                    />
                ) : (
                    <div className="absolute inset-0 flex flex-col justify-between bg-emerald-900 p-5 text-white">
                        <span className="h-1 w-10 rounded-full bg-white/65" />
                        <h2 className="text-balance text-lg font-semibold leading-6">
                            {book.title}
                        </h2>
                        <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/70">
                            PDF
                        </span>
                    </div>
                )}
            </article>

            <p className="mt-3 line-clamp-2 text-sm font-medium leading-5 text-zinc-900">
                {book.title}
            </p>
        </Link>
    );
}
