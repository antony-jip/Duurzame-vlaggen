import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../info.module.css";
import { Badge, Button, Container, ArrowRight, ShieldCheck } from "@/components/ui";
import { STAFFEL_TIERS } from "@/lib/pricing/local-catalog";
import {
  HOOFDTEST,
  ONDERBOUWING_LINK_TEKST,
  ONDERBOUWING_PAD,
  pctNl,
} from "@/lib/claims/afbreekbaarheid";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, jsonLd } from "@/lib/seo";

const HOOFD_PCT = pctNl(HOOFDTEST.afbraakPct);
const HOOFD_OMGEVING = HOOFDTEST.omgeving.toLowerCase();

const PAD = "/kennisbank/vlaggen-voor-evenementen-en-sportclubs";
const TITEL = "Vlaggen voor evenementen en sportclubs";
const OMSCHRIJVING =
  "Welke vlag past bij een evenement of sportclub? Beachvlag, baniervlag, gevelvlag en mastvlag op biologisch afbreekbaar doek, met staffelkorting.";

export const metadata: Metadata = {
  alternates: { canonical: PAD },
  title: TITEL,
  description: OMSCHRIJVING,
};

const WAVE_PATH =
  "M0,40 C240,72 480,4 720,28 C960,52 1200,12 1440,40 L1440,72 L0,72 Z";

const STAFFELS = STAFFEL_TIERS.filter((t) => t.discount > 0);
const STAFFEL_ZIN = STAFFELS.map(
  (t) => `${Math.round(t.discount * 100)}% vanaf ${t.qty} stuks`,
).join(", ");

const PLAATSEN = [
  {
    meta: "Evenement, beurs, actie",
    title: "Beachvlag",
    body: "Licht en draagbaar, zonder mast op te zetten. Je kiest tussen het gebogen straightflag-silhouet en de rechthoekige squareflag, met stok en draagtas naar keuze. Voor wie hem tijdelijk inzet.",
    href: "/collectie/beachvlag",
    link: "Bekijk beachvlaggen",
  },
  {
    meta: "Langs het veld",
    title: "Baniervlag",
    body: "Hangt aan een baniermast en valt op bij wedstrijden en toernooien. Ook geschikt voor sponsoruitingen langs het veld.",
    href: "/collectie/baniervlag",
    link: "Bekijk baniervlaggen",
  },
  {
    meta: "Clubhuis en kantine",
    title: "Gevelvlag",
    body: "Hangt aan een uithouder bij het clubhuis of de ingang, zodat je kleuren elke thuiswedstrijd zichtbaar zijn.",
    href: "/collectie/gevelvlag",
    link: "Bekijk gevelvlaggen",
  },
  {
    meta: "Entree sportcomplex",
    title: "Mastvlag",
    body: "De klassieke clubvlag aan de vlaggenmast bij de entree van het complex. Het formaat volgt uit de masthoogte.",
    href: "/collectie/mastvlag",
    link: "Bekijk mastvlaggen",
  },
];

const REGELEN = [
  {
    title: "Kies per plek een type",
    body: "Maak een lijstje van de plekken waar een vlag moet komen: entree, veld, kantine, het terrein van een evenement. Welk formaat bij welke mast staat in de maatgids.",
  },
  {
    title: "Bepaal hoeveel van elk",
    body: `Bestel je meer van dezelfde vlag, dan loopt de staffelkorting automatisch mee in de stukprijs: ${STAFFEL_ZIN}. Voor een toernooi met veel velden of een reeks beachvlaggen loont het dus om in één keer te bestellen.`,
  },
  {
    title: "Denk aan voet, stok en tas",
    body: "Een beachvlag heeft een voet of pen nodig om te blijven staan. In de configurator kies je uit onder meer grondpen, kruisvoet, voetplaat en waterzak, en kies je of er een stok en draagtas bij komen.",
  },
  {
    title: "Lever het ontwerp per vlag aan",
    body: "Clubvlag, teamvlaggen en sponsorvlaggen kun je combineren in één bestelling. Upload per vlag een JPG, PNG of PDF tot 50 MB, of laat ons ontwerpen tegen een eenmalig bedrag per order.",
  },
];

const FAQ = [
  {
    q: "Welke vlag is het beste voor een evenement?",
    a: "Een beachvlag. Je zet hem zonder mast op, hij is licht en je neemt hem mee in een draagtas. Voor een vaste plek zijn er de mastvlag en de gevelvlag.",
  },
  {
    q: "Krijgt mijn vereniging korting bij meerdere vlaggen?",
    a: `Ja, via de staffel: ${STAFFEL_ZIN}. De korting loopt automatisch mee zodra je meer van dezelfde vlag in je winkelmand legt.`,
  },
  {
    q: "Kan ik vlaggen met verschillende ontwerpen in één bestelling zetten?",
    a: "Ja. Clubvlag, teamvlaggen en sponsorvlaggen kun je combineren in één bestelling. De staffelkorting loopt mee per vlag in je winkelmand. Bestel je veel verschillende ontwerpen, vraag dan een offerte aan, dan rekenen wij het voor je uit.",
  },
  {
    q: "Hoe snel is een vlag er voor mijn evenement?",
    a: "Binnen 5 werkdagen in Nederland, naar het buitenland ongeveer anderhalve week. Reken dat terug vanaf de datum van je evenement en bestel ruim op tijd.",
  },
  {
    q: "Kan ik een offerte krijgen voor mijn club of organisatie?",
    a: "Ja. Vraag een offerte aan met het aantal en de formaten die je zoekt. De offerte komt per e-mail; na akkoord krijg je een betaallink per e-mail.",
  },
  {
    q: "Wat gebeurt er met de vlaggen na het evenement of seizoen?",
    a: `Het doek is Flag-CiCLO®. In ${HOOFD_OMGEVING} brak ${HOOFD_PCT}% van het doek af in ${HOOFDTEST.duur} (${HOOFDTEST.norm}). Onder de vragen lees je hoe dat gemeten is.`,
  },
];

const ARTICLE_JSON_LD = jsonLd(
  articleJsonLd({ titel: TITEL, omschrijving: OMSCHRIJVING, pad: PAD }),
);
const BREADCRUMB_JSON_LD = jsonLd(
  breadcrumbJsonLd([
    { naam: "Home", pad: "/" },
    { naam: "Kennisbank", pad: "/kennisbank" },
    { naam: TITEL, pad: PAD },
  ]),
);
const FAQ_JSON_LD = jsonLd(faqJsonLd(FAQ));

export default function VlaggenEvenementenSportclubsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ARTICLE_JSON_LD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: BREADCRUMB_JSON_LD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: FAQ_JSON_LD }} />

      <section className={styles.hero} aria-labelledby="hero-title">
        <Container className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Link href="/kennisbank" className={styles.crumb}>
              Kennisbank · Doelgroepen
            </Link>
            <h1 id="hero-title" className={styles.heroTitle}>
              Duurzame vlaggen voor{" "}
              <span className={styles.heroAccent}>evenementen en sportclubs</span>.
            </h1>
            <p className={styles.heroSub}>
              Welke vlag hoort bij welke plek, hoeveel je er nodig hebt en wat
              je vooraf regelt, op biologisch afbreekbaar doek.
            </p>
            <div className={styles.heroActions}>
              <Button as="a" href="/collectie/beachvlag" variant="secondary" size="lg" icon={<ArrowRight />}>
                Bekijk beachvlaggen
              </Button>
              <Link href="/contact" className={styles.heroLink}>
                Liever een offerte? Vraag hem aan
              </Link>
            </div>
          </div>
          <div className={styles.heroStats} aria-label="Kerncijfers">
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>Vanaf 1 stuk</span>
              <span className={styles.heroStatLabel}>Bestelhoeveelheid</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>5 werkdagen</span>
              <span className={styles.heroStatLabel}>Levertijd in NL</span>
            </div>
          </div>
        </Container>
        <svg className={styles.heroWave} viewBox="0 0 1440 72" preserveAspectRatio="none" aria-hidden="true">
          <path d={WAVE_PATH} fill="currentColor" />
        </svg>
      </section>

      <section className={styles.sectionTight} aria-labelledby="kort-antwoord">
        <Container>
          <div className={styles.kortAntwoord}>
            <span id="kort-antwoord" className={styles.kortAntwoordLabel}>
              Kort antwoord
            </span>
            <p>
              Voor een evenement kies je een beachvlag, voor langs het veld een
              baniervlag, voor het clubhuis een gevelvlag en voor de entree een
              mastvlag. Bestel je meer van dezelfde vlag, dan loopt de
              staffelkorting mee. Wij leveren binnen 5 werkdagen in Nederland.
            </p>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="plekken-title">
        <Container>
          <div className={styles.sectionHead}>
            <Badge variant="primary">Welke vlag waar</Badge>
            <h2 id="plekken-title">Vier plekken, vier vlaggen.</h2>
          </div>
          <div className={`${styles.cardGrid} ${styles.cardGrid2}`}>
            {PLAATSEN.map((p) => (
              <div key={p.title} className={styles.card}>
                <span className={styles.stepMeta}>{p.meta}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <Link href={p.href} className={styles.cardLink}>
                  {p.link} <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className={`${styles.section} ${styles.band}`} aria-labelledby="regelen-title">
        <Container>
          <div className={styles.sectionHead}>
            <Badge variant="personal">Praktisch</Badge>
            <h2 id="regelen-title">Wat je vooraf regelt.</h2>
          </div>
          <div className={`${styles.cardGrid} ${styles.cardGrid2}`}>
            {REGELEN.map((r) => (
              <div key={r.title} className={styles.card}>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
            ))}
          </div>
          <p>
            <Link href="/kennisbank/welke-maat-vlag-bij-welke-mast" className={styles.arrowLink}>
              Welk formaat bij welke mast <ArrowRight size={16} />
            </Link>
          </p>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="faq-title">
        <Container>
          <div className={styles.sectionHead}>
            <Badge variant="primary">Veelgestelde vragen</Badge>
            <h2 id="faq-title">Vragen van clubs en organisatoren.</h2>
          </div>
          <div className={styles.faqGroup}>
            {FAQ.map((item) => (
              <details key={item.q} className={styles.faq}>
                <summary>{item.q}</summary>
                <div className={styles.faqBody}>
                  <p>{item.a}</p>
                </div>
              </details>
            ))}
          </div>
          <div className={styles.note}>
            <span className={styles.noteIcon} aria-hidden="true">
              <ShieldCheck size={20} />
            </span>
            <div>
              <h3>Waar het doek van gemaakt is</h3>
              <p>
                In {HOOFD_OMGEVING} brak {HOOFD_PCT}% van het Flag-CiCLO®-doek
                af in {HOOFDTEST.duur} ({HOOFDTEST.norm}). Onbehandeld
                polyester kwam in dezelfde test niet verder dan{" "}
                {pctNl(HOOFDTEST.referentiePct ?? 0)}%.
              </p>
              <Link href={ONDERBOUWING_PAD} className={styles.arrowLink}>
                {ONDERBOUWING_LINK_TEKST} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.sectionTight} aria-labelledby="cta-title">
        <Container>
          <div className={styles.ctaBand}>
            <div className={styles.ctaInner}>
              <h2 id="cta-title" className={styles.ctaTitle}>
                Vlaggen nodig voor je club of evenement?
              </h2>
              <p className={styles.ctaSub}>
                Stel je vlag samen, of vraag een offerte aan voor je vereniging.
              </p>
              <div className={styles.ctaActions}>
                <Button as="a" href="/collectie" variant="secondary" size="lg" icon={<ArrowRight />}>
                  Stel je vlag samen
                </Button>
                <Link href="/voor-verenigingen" className={styles.ctaLink}>
                  Meer voor verenigingen
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
