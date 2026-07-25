import type { Metadata } from "next";
import Link from "next/link";
import { poems } from "@/lib/data";

export const metadata: Metadata = {
  title: "شعرها",
  description: "آرشیو کامل شعرهای مصطفی صمدی.",
  alternates: {
    canonical: "/poems",
  },
};

export default function PoemsPage() {
  const publishedPoems = poems
    .filter((poem) => poem.status === "published")
    .sort((a, b) => a.order - b.order);

  return (
    <main className="page container">
      <div className="breadcrumbs">
        <Link href="/">خانه</Link> / شعرها
      </div>

      <header className="criticism-header">
        <h1>شعرها</h1>

        <p className="lead">
          آرشیو کامل شعرهای منتشرشده مصطفی صمدی
        </p>

        <div className="criticism-divider">
          <span />
        </div>
      </header>

      <section className="criticism-list">
        {publishedPoems.map((poem) => (
          <article key={poem.id} className="criticism-item">
            <Link
              href={`/books/${poem.bookSlug}/${poem.slug}`}
              className="criticism-link"
            >
              <h2>{poem.displayTitle || poem.title}</h2>

              <p className="subtitle">
                {poem.excerpt}
              </p>

              <p className="meta">
                {poem.bookTitle}
              </p>
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}