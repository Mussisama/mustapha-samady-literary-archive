import type { Metadata } from "next";
import Link from "next/link";
import { criticism, criticismUrlSegment } from "@/lib/data";

export const metadata: Metadata = {
  title: "نقد و نظر درباره آثار مصطفی صمدی",
  description:
    "آرشیو نقدها و خوانش‌های ادبی منتشرشده درباره شعرها و کتاب‌های مصطفی صمدی.",
  alternates: { canonical: "/criticism" },
};

export default function CriticismPage() {
  const entries = criticism.filter((item) => item.status === "published");

  return (
    <main className="page container criticism-index">
      <div className="breadcrumbs">
        <Link href="/">خانه</Link> / نقد و نظر
      </div>

      <header className="criticism-header">
        <h1>نقد و نظر</h1>

        <p className="lead">
          نقدها و خوانش‌های منتشرشده درباره آثار مصطفی صمدی
        </p>

        <div className="criticism-divider">
          <span />
        </div>
      </header>

      <section className="criticism-list">
        {entries.map((item) => (
          <article key={item.id} className="criticism-item">
            <Link
              href={`/criticism/${criticismUrlSegment(item)}`}
              className="criticism-link"
            >
              <h2>{item.title}</h2>

              <p className="subtitle">{item.subtitle}</p>

              <p className="meta">
                نقد از {item.author}
                {item.publishedDate && (
                  <>
                    <span className="dot">•</span>
                    {item.publishedDate}
                  </>
                )}
              </p>
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}