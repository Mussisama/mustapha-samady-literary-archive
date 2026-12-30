"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

type PoemItem = { id: string; title: string; excerpt?: string; bookTitle: string; bookSlug: string; slug: string };

export function PoemSearch({ poems }: { poems: PoemItem[] }) {
  const [query, setQuery] = useState("");
  const [book, setBook] = useState("");
  const books = useMemo(() => [...new Set(poems.map((p) => p.bookTitle))], [poems]);
  const results = useMemo(() => {
    const q = query.trim();
    return poems.filter((p) =>
      (!book || p.bookTitle === book) &&
      (!q || p.title.includes(q) || (p.excerpt || "").includes(q))
    );
  }, [poems, query, book]);
  return (
    <>
      <div className="poem-search">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جستجوی شعر…" aria-label="جستجوی شعر" />
        <select value={book} onChange={(e) => setBook(e.target.value)} aria-label="کتاب">
          <option value="">همه کتاب‌ها</option>
          {books.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>
        <span className="poem-count">{results.length} متن</span>
      </div>
      <section className="criticism-list poem-list">
        {results.map((poem) => (
          <article key={poem.id} className="criticism-item">
            <Link href={`/books/${poem.bookSlug}/${poem.slug}`} className="criticism-link">
              <h2>{poem.title}</h2>
              <p className="subtitle">{poem.excerpt}</p>
              <p className="meta">{poem.bookTitle}</p>
            </Link>
          </article>
        ))}
        {results.length === 0 && <p className="poem-empty">متنی پیدا نشد.</p>}
      </section>
    </>
  );
}
