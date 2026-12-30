"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

type PoemItem = { id: string; title: string; excerpt?: string; bookTitle: string; bookSlug: string; slug: string };

function PoemCard({ poem }: { poem: PoemItem }) {
  return (
    <article className="criticism-item">
      <Link href={`/books/${poem.bookSlug}/${poem.slug}`} className="criticism-link">
        <h2>{poem.title}</h2>
        <p className="subtitle">{poem.excerpt}</p>
        <p className="meta">{poem.bookTitle}</p>
      </Link>
    </article>
  );
}

export function PoemSearch({ poems }: { poems: PoemItem[] }) {
  const [query, setQuery] = useState("");
  const [openBook, setOpenBook] = useState<string | null>(null);
  const groups = useMemo(() => {
    const map = new Map<string, PoemItem[]>();
    for (const p of poems) {
      if (!map.has(p.bookTitle)) map.set(p.bookTitle, []);
      map.get(p.bookTitle)!.push(p);
    }
    return [...map.entries()];
  }, [poems]);
  const q = query.trim();
  const results = useMemo(
    () => (q ? poems.filter((p) => p.title.includes(q) || (p.excerpt || "").includes(q)) : []),
    [poems, q]
  );
  return (
    <>
      <div className="poem-search">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جستجوی شعر در همه کتاب‌ها…" aria-label="جستجوی شعر" />
        <span className="poem-count">{q ? `${results.length} نتیجه` : `${poems.length} متن در ${groups.length} کتاب`}</span>
      </div>
      {q ? (
        <section className="criticism-list poem-list">
          {results.map((poem) => <PoemCard key={poem.id} poem={poem} />)}
          {results.length === 0 && <p className="poem-empty">متنی پیدا نشد.</p>}
        </section>
      ) : (
        <div className="poem-groups">
          {groups.map(([bookTitle, items]) => (
            <section key={bookTitle} className="poem-group">
              <button type="button" className="poem-group-head" onClick={() => setOpenBook(openBook === bookTitle ? null : bookTitle)} aria-expanded={openBook === bookTitle}>
                <span className="poem-group-title">{bookTitle}</span>
                <span className="poem-group-meta">{items.length} متن {openBook === bookTitle ? "▴" : "▾"}</span>
              </button>
              {openBook === bookTitle && (
                <div className="criticism-list poem-list">
                  {items.map((poem) => <PoemCard key={poem.id} poem={poem} />)}
                </div>
              )}
            </section>
          ))}
        </div>
      )}
    </>
  );
}
