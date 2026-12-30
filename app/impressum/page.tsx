import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum und Kontakt des digitalen Literaturarchivs von Mustapha Samady.",
  alternates: { canonical: "/impressum" },
  robots: { index: false, follow: true },
};

export default function ImpressumPage() {
  return <div className="page container about-page">
    <div className="breadcrumbs"><Link href="/">خانه</Link> / Impressum</div>
    <header className="about-hero"><div className="eyebrow">Impressum</div><h1>Impressum</h1><p>Angaben gemäß § 5 DDG</p></header>
    <div className="about-copy" dir="ltr" lang="de">
      <p>Mustapha Samady<br />Berlin, Germany</p>
      <p>E-Mail: <a href="mailto:mustapha.samady@yahoo.com">mustapha.samady@yahoo.com</a></p>
      <p>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: Mustapha Samady, Berlin.</p>
      <p>Alle Texte, Gedichte und Bücher auf dieser Website sind urheberrechtlich geschützt. Die kostenlose Bereitstellung im Archiv ersetzt keine Genehmigung zur kommerziellen Nutzung oder Weiterveröffentlichung.</p>
    </div>
  </div>;
}
