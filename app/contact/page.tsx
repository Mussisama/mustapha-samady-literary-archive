import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "تماس",
  description: "تماس با مصطفی صمدی، شاعر و نویسنده؛ برای شعرخوانی، ترجمه، نقد و همکاری ادبی.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "تماس با مصطفی صمدی", description: "برای شعرخوانی، ترجمه، نقد و همکاری ادبی.", url: "/contact" },
};

export default function ContactPage() {
  return <div className="page container about-page">
    <div className="breadcrumbs"><Link href="/">خانه</Link> / تماس</div>
    <header className="about-hero"><div className="eyebrow">تماس</div><h1>تماس با مصطفی صمدی</h1><p>شاعر و نویسنده، برلین</p></header>
    <div className="about-copy">
      <p>برای دعوت به شعرخوانی، ترجمه آثار، نقد و پژوهش، انتشار و همکاری ادبی می‌توانید از راه ایمیل در تماس باشید:</p>
      <p><a href="mailto:mustapha.samady@yahoo.com">mustapha.samady@yahoo.com</a></p>
      <p dir="ltr" lang="de">Für Lesungen, Übersetzungen, Kritik und literarische Zusammenarbeit erreichen Sie Mustapha Samady per E-Mail: <a href="mailto:mustapha.samady@yahoo.com">mustapha.samady@yahoo.com</a></p>
      <p className="about-location">Berlin, Germany</p>
    </div>
  </div>;
}
