import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mustapha Samady – Dichter und Autor",
  description: "Mustapha Samady, afghanischer Dichter und Autor in Berlin. Gedichtbände, Prosa und deutsche Übersetzungen seiner Gedichte.",
  alternates: { canonical: "/de", languages: { fa: "/", de: "/de" } },
  openGraph: { title: "Mustapha Samady – Dichter und Autor", description: "Afghanischer Dichter und Autor in Berlin.", url: "/de", locale: "de_DE" },
};

const books = [
  ["Zwischen Distanz und Hölle", "بین دوری و دوزخ", "Gedichtband, Herat: Javan Verlag, 2014"],
  ["Ich bin auch Adam", "من هم آدمم", "Gedichtband, Herat: Javan Verlag, 2017"],
  ["Die Liebe! Ruhe in Frieden", "عشق رحمت‌الله علیه", "Gedichtband, Herat: Javan Verlag, 2018"],
  ["Baradaridan", "برادریدن", "Gedichtband, Herat: Aan Verlag, 2019"],
  ["Seite 13", "صفحه سیزده", "Prosa, Herat: Aan Verlag, 2021"],
  ["Zan-Margi", "زن‌مرگی", "Konzeptbuch, 2022"],
];

const poems = [
  "Schmerzland", "Von weitem nah; Freiheit", "Klopf Klopf",
  "Geburtsjahr: Krieg / Name: Hoffnung / Todesursache: Frieden",
  "Nachrichten", "Befehle", "Das Erbe", "Pappenheld",
  "Und so weiter und so fort", "Krieg ist ein anderer Name fürs Leben", "Die Erde",
];

export default function GermanPage() {
  return <div className="page container about-page" dir="ltr" lang="de">
    <div className="breadcrumbs"><Link href="/">خانه</Link> / Deutsch</div>
    <header className="about-hero"><div className="eyebrow">Digitales Literaturarchiv</div><h1>Mustapha Samady</h1><p>Afghanischer Dichter und Autor in Berlin</p></header>
    <div className="about-copy">
      <p>Mustapha Samady wurde 1991 in Herat, Afghanistan, geboren. Er studierte Makroökonomie an der Universität Herat und Online-Kommunikation an der Hochschule Anhalt. Seit 2015 lebt er in Deutschland, heute in Berlin.</p>
      <p>Seine Gedichte kreisen um Krieg und Fundamentalismus, Frauen, Migration und die Sprache selbst. Diese Website ist sein offizielles literarisches Archiv: Alle Bücher und Texte sind hier kostenlos im persischen Original zugänglich.</p>
    </div>
    <section className="literary-timeline" aria-labelledby="werke"><h2 id="werke">Werke</h2>
      <ol>{books.map(([de, fa, meta]) => <li key={de}><span>{de} · <span lang="fa">{fa}</span></span><span> — {meta}</span></li>)}</ol>
    </section>
    <section className="literary-timeline" aria-labelledby="gedichte-de"><h2 id="gedichte-de">Gedichte auf Deutsch</h2>
      <p>Deutsche Übersetzungen ausgewählter Gedichte erscheinen bei lyrikline.org:</p>
      <ol>{poems.map((title) => <li key={title}>{title}</li>)}</ol>
      <p><a href="https://www.lyrikline.org/de/autoren/mustapha-samady" target="_blank" rel="noreferrer">Mustapha Samady bei lyrikline.org</a></p>
    </section>
    <div className="about-copy">
      <p>Für Lesungen, Übersetzungen, Kritik und literarische Zusammenarbeit: <a href="mailto:mustapha.samady@yahoo.com">mustapha.samady@yahoo.com</a></p>
      <p className="about-location">Berlin, Germany</p>
    </div>
  </div>;
}
