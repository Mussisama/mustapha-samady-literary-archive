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

const poems: [string, string][] = [
  ["Schmerzland", "https://www.lyrikline.org/en/translations/details/22284/16031"],
  ["Von weitem nah; Freiheit", "https://www.lyrikline.org/en/translations/details/22285/16032"],
  ["Klopf Klopf", "https://www.lyrikline.org/en/translations/details/22286/16033"],
  ["Geburtsjahr: Krieg / Name: Hoffnung / Todesursache: Frieden", "https://www.lyrikline.org/en/translations/details/22287/16034"],
  ["Nachrichten", "https://www.lyrikline.org/en/translations/details/22288/16035"],
  ["Befehle", "https://www.lyrikline.org/en/translations/details/22289/16036"],
  ["Das Erbe", "https://www.lyrikline.org/en/translations/details/22296/16043"],
  ["Pappenheld", "https://www.lyrikline.org/en/translations/details/22297/16044"],
  ["Und so weiter und so fort", "https://www.lyrikline.org/en/translations/details/22298/16045"],
  ["Krieg ist ein anderer Name fürs Leben", "https://www.lyrikline.org/en/translations/details/22299/16046"],
  ["Die Erde", "https://www.lyrikline.org/en/translations/details/22300/16047"],
];

export default function GermanPage() {
  return <div className="page container de-page" dir="ltr" lang="de">
    <div className="breadcrumbs"><Link href="/">خانه</Link> / Deutsch</div>
    <header className="about-hero"><div className="eyebrow">Digitales Literaturarchiv</div><h1>Mustapha Samady</h1><p>Afghanischer Dichter und Autor in Berlin</p></header>
    <figure className="author-photo"><img src="https://dirk-skiba-fotografie.de/content/2-authors-by-country/1-afghanistan/7-mustapha-samady/0l8a5394.jpg" alt="Mustapha Samady" loading="lazy" /><figcaption>Foto: Dirk Skiba, Berlin 2022</figcaption></figure>
    <div className="de-intro">
      <p>Mustapha Samady wurde 1991 in Herat, Afghanistan, geboren. Er studierte Makroökonomie an der Universität Herat und Online-Kommunikation an der Hochschule Anhalt. Er lebt in Berlin.</p>
      <p>Seine Gedichte kreisen um Krieg und Fundamentalismus, Frauen, Migration und die Sprache selbst. Diese Website ist sein offizielles literarisches Archiv: Alle Bücher und Texte sind hier kostenlos im persischen Original zugänglich.</p>
    </div>
    <section className="de-section" aria-labelledby="werke"><h2 id="werke">Werke</h2>
      <ul className="de-works">{books.map(([de, fa, meta]) => <li key={de}><span className="de-title">{de}<span className="de-fa" lang="fa">{fa}</span></span><span className="de-meta">{meta}</span></li>)}</ul>
    </section>
    <section className="de-section" aria-labelledby="gedichte-de"><h2 id="gedichte-de">Gedichte auf Deutsch</h2>
      <p className="de-note">Deutsche Übersetzungen ausgewählter Gedichte bei lyrikline.org</p>
      <ul className="de-poems">{poems.map(([title, url]) => <li key={title}><a href={url} target="_blank" rel="noreferrer">{title}<span>LYRIKLINE ↗</span></a></li>)}</ul>
      <p className="de-note" style={{marginTop:26}}><a href="https://www.lyrikline.org/de/autoren/mustapha-samady" target="_blank" rel="noreferrer">Alle Gedichte bei lyrikline.org ↗</a></p>
    </section>
    <section className="de-section" aria-labelledby="gedichte-en"><h2 id="gedichte-en">Gedichte auf Englisch</h2>
      <p className="de-note">Englische Übersetzungen bei Poetry International</p>
      <ul className="de-poems">
        <li><a href="https://www.poetryinternational.com/en/poets-poems/poems/poem/103-28739_Frame" target="_blank" rel="noreferrer">Frame<span>POETRY INTERNATIONAL ↗</span></a></li>
        <li><a href="https://www.poetryinternational.com/en/poets-poems/poems/poem/103-28740_World" target="_blank" rel="noreferrer">World<span>POETRY INTERNATIONAL ↗</span></a></li>
        <li><a href="https://www.poetryinternational.com/en/poets-poems/poems/poem/103-28741_Knock-Knock" target="_blank" rel="noreferrer">Knock Knock<span>POETRY INTERNATIONAL ↗</span></a></li>
      </ul>
      <p className="de-note" style={{marginTop:26}}><a href="https://www.poetryinternational.com/en/poets-poems/poets/poet/102-28738_Samady" target="_blank" rel="noreferrer">Mustapha Samady bei Poetry International ↗</a></p>
    </section>
    <div className="de-contact">
      <p>Für Lesungen, Übersetzungen, Kritik und literarische Zusammenarbeit: <a href="mailto:mustapha.samady@yahoo.com">mustapha.samady@yahoo.com</a></p>
      <p className="about-location">Berlin, Germany</p>
    </div>
  </div>;
}
