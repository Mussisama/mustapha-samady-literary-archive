import type { Metadata } from "next";
import Link from "next/link";
import { poems } from "@/lib/data";
import { PoemSearch } from "@/components/PoemSearch";

export const metadata: Metadata = {
  title: "شعرها",
  description: "آرشیو کامل شعرهای مصطفی صمدی.",
  alternates: { canonical: "/poems" },
};

export default function PoemsPage() {
  const publishedPoems = poems
    .filter((poem) => poem.status === "published")
    .sort((a, b) => a.order - b.order)
    .map((poem) => ({
      id: poem.id,
      title: poem.displayTitle || poem.title,
      excerpt: poem.excerpt,
      bookTitle: poem.bookTitle,
      bookSlug: poem.bookSlug,
      slug: poem.slug,
    }));
  return (
    <main className="page container">
      <div className="breadcrumbs"><Link href="/">خانه</Link> / شعرها</div>
      <header className="criticism-header">
        <h1>شعرها</h1>
        <p className="lead">آرشیو کامل شعرهای منتشرشده مصطفی صمدی</p>
        <div className="criticism-divider"><span /></div>
      </header>
      <PoemSearch poems={publishedPoems} />
    </main>
  );
}
