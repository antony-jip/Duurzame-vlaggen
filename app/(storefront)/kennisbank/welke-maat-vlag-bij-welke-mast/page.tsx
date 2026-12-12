import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../info.module.css";
import { getProduct } from "@/lib/catalog/products";
import {
  Badge,
  Button,
  Container,
  ArrowRight,
  ShieldCheck,
  FlagBanier,
  FlagGevel,
  FlagMast,
} from "@/components/ui";
import {
  HOOFDTEST,
  ONDERBOUWING_LINK_TEKST,
  ONDERBOUWING_PAD,
  pctNl,
} from "@/lib/claims/afbreekbaarheid";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, jsonLd } from "@/lib/seo";

const HOOFD_PCT = pctNl(HOOFDTEST.afbraakPct);
const HOOFD_OMGEVING = HOOFDTEST.omgeving.toLowerCase();

const PAD = "/kennisbank/welke-maat-vlag-bij-welke-mast";
const TITEL = "Welke maat vlag bij welke mast";
const OMSCHRIJVING =
  "Welke maat vlag past bij jouw mast? Tabel per masthoogte voor mastvlag en baniervlag, als breedte × hoogte, op biologisch afbreekbaar doek.";

export const metadata: Metadata = {
  alternates: { canonical: PAD },
  title: TITEL,
  description: OMSCHRIJVING,
};

const WAVE_PATH =
  "M0,40 C240,72 480,4 720,28 C960,52 1200,12 1440,40 L1440,72 L0,72 Z";

/** Maten en mastadvies uit de catalogus, dezelfde bron als de configurator. */
function matenVan(slug: string) {
  const product = getProduct(slug);
  if (!product) return [];
  return product.sizes
    .filter((m) => m.mastAdvies)
    .map((m) => ({
      size: m.label,
      mast: m.mastAdvies as string,
      populair: Boolean(m.popular),
    }));
}

const MAST = matenVan("mastvlag");
const BANIER = matenVan("baniervlag");
const GEVEL = (getProduct("gevelvlag")?.sizes ?? []).map((m) => m.label);
const MAST_POPULAIR = MAST.find((m) => m.populair);
const BANIER_POPULAIR = BANIER.find((m) => m.populair);

/** Maat bij een mastadvies uit de catalogus, bv. maatBij(MAST, "mast 6/7 m"). */
function maatBij(lijst: typeof MAST, advies: string): string {
  return lijst.find((m) => m.mast === advies)?.size ?? "";
}
const MAST_6 = maatBij(MAST, "mast 6/7 m");
const MAST_8 = maatBij(MAST, "mast 8/9 m");
const BANIER_6 = BANIER_POPULAIR?.size ?? "";
const BANIER_8 = BANIER.filter((m) => m.mast === "mast 8 m").map((m) => m.size);

const FAQ = [
  {
    q: "Welke maat vlag past bij een mast van 6 meter?",
    a: `Bij een vlaggenmast van 6 meter past een mastvlag van ${MAST_6}. Heb je een baniermast van 6 meter, dan past een baniervlag van ${BANIER_6}, onze meest gekozen baniermaat. Maten staan altijd als breedte × hoogte.`,
  },
  {
    q: "Welke maat vlag past bij een mast van 8 meter?",
    a: `Bij een vlaggenmast van 8 meter kies je een mastvlag van ${MAST_8} (die past bij 8 tot 9 meter). Bij een baniermast van 8 meter past een baniervlag van ${BANIER_8.join(" of ")}.`,
  },
  {
    q: "Wat is het verschil tussen een mastvlag en een baniervlag?",
    a: "Een mastvlag hijs je aan een vlaggenmast. Een baniervlag staat verticaal, smal en hoog, aan een baniermast. Ze hebben daarom een andere maatverhouding en een eigen tabel.",
    link: { href: "/collectie/baniervlag", tekst: "Bekijk de baniervlag" },
  },
  {
    q: "Welke mast heb ik nodig voor een mastvlag?",
    a: `Heb je nog geen mast, dan leveren we de aluminium Easylift in 6, 7 en 8 meter, inclusief montagebeugels. Die past bij mastvlaggen vanaf ${MAST_6}. Hogere masten zijn op aanvraag.`,
    link: { href: "/collectie/vlaggenmast", tekst: "Bekijk de vlaggenmast" },
  },
  {
    q: "Mijn mast staat niet in de tabel. Wat nu?",
    a: "Stuur ons een foto van je mast met iets ernaast voor de schaal, dan adviseren we je vrijblijvend. Heb je een afwijkende maat nodig, dan maken we een offerte op maat.",
  },
];

const ARTICLE_JSON_LD = jsonLd(
  articleJsonLd({ titel: TITEL, omschrijving: OMSCHRIJVING, pad: PAD }),
);
const BREADCRUMB_JSON_LD = jsonLd(
  breadcrumbJsonLd([
    { naam: "Home", pad: "/" },
    { naam: "Kennisbank", pad: "/kennisbank" },
    { naam: "Welke maat vlag bij welke mast", pad: PAD },
  ]),
);
const FAQ_JSON_LD = jsonLd(faqJsonLd(FAQ));

export default function WelkeMaatPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ARTICLE_JSON_LD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: BREADCRUMB_JSON_LD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: FAQ_JSON_LD }} />

      <section className={styles.hero} aria-labelledby="hero-title">
        <Container className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Link href="/kennisbank" className={styles.crumb}>
              Kennisbank · Maatgids
            </Link>
            <h1 id="hero-title" className={styles.heroTitle}>
              Welke maat vlag past{" "}
              <span className={styles.heroAccent}>bij welke mast</span>?
            </h1>
            <p className={styles.heroSub}>
              Per masthoogte de vlagmaat voor een mastvlag en een baniervlag,
              op biologisch afbreekbaar doek. Twijfel je? Stuur een foto van je
              mast, we adviseren gratis.
            </p>
            <div className={styles.heroActions}>
              <Button as="a" href="/collectie/mastvlag" variant="secondary" size="lg" icon={<ArrowRight />}>
                Stel je mastvlag samen
              </Button>
              <Link href="/contact" className={styles.heroLink}>
                Advies nodig? Vraag het ons
              </Link>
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
              De masthoogte bepaalt de maat: hoe hoger de mast, hoe groter de
              vlag. Bij een vlaggenmast van 6 tot 7 meter past een mastvlag van{" "}
              {MAST_6}, bij 8 tot 9 meter {MAST_8}. Bij een baniermast van 6
              meter past {BANIER_6}. Maten staan altijd als breedte × hoogte.
            </p>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="maten-title">
        <Container>
          <div className={styles.sectionHead}>
            <Badge variant="primary">De tabel</Badge>
            <h2 id="maten-title">Vlagmaat per masthoogte.</h2>
            <p className="lead">
              Zoek je masthoogte op en kies de maat ernaast. Bij elk type kun je
              meteen je vlag samenstellen.
            </p>
          </div>
          <div className={`${styles.cardGrid} ${styles.cardGrid2}`}>
            <div className={styles.card}>
              <span className={styles.cardIcon} aria-hidden="true">
                <FlagMast size={24} />
              </span>
              <span className={styles.cardKicker}>Vlaggenmast</span>
              <h3>Mastvlag per masthoogte</h3>
              <ul className={styles.cardList}>
                {MAST.map((row) => (
                  <li key={row.size}>
                    <strong>{row.size}</strong> · {row.mast}
                    {row.populair ? " · meest gekozen" : ""}
                  </li>
                ))}
              </ul>
              <Link href="/collectie/mastvlag" className={styles.cardLink}>
                Mastvlag samenstellen <ArrowRight size={16} />
              </Link>
            </div>
            <div className={styles.card}>
              <span className={styles.cardIcon} aria-hidden="true">
                <FlagBanier size={24} />
              </span>
              <span className={styles.cardKicker}>Baniermast</span>
              <h3>Baniervlag per masthoogte</h3>
              <ul className={styles.cardList}>
                {BANIER.map((row) => (
                  <li key={row.size}>
                    <strong>{row.size}</strong> · {row.mast}
                    {row.populair ? " · meest gekozen" : ""}
                  </li>
                ))}
              </ul>
              <Link href="/collectie/baniervlag" className={styles.cardLink}>
                Baniervlag samenstellen <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          {MAST_POPULAIR && BANIER_POPULAIR ? (
            <p className="lead" style={{ marginTop: "var(--space-md)" }}>
              Het meest gekozen: {MAST_POPULAIR.size} bij {MAST_POPULAIR.mast.replace("mast ", "een mast van ")} en{" "}
              {BANIER_POPULAIR.size} bij {BANIER_POPULAIR.mast.replace("mast ", "een mast van ")}.
            </p>
          ) : null}
        </Container>
      </section>

      <section className={`${styles.section} ${styles.band}`} aria-labelledby="gevel-title">
        <Container>
          <div className={styles.sectionHead}>
            <Badge variant="personal">Geen mast</Badge>
            <h2 id="gevel-title">Aan de gevel of zonder mast.</h2>
          </div>
          <div className={`${styles.cardGrid} ${styles.cardGrid2}`}>
            <div className={styles.card}>
              <span className={styles.cardIcon} aria-hidden="true">
                <FlagGevel size={24} />
              </span>
              <h3>Gevelvlag</h3>
              <p>
                Een gevelvlag hangt aan een schuine uithouder aan de muur, dus
                de maat hangt af van de plek en niet van een masthoogte.
                Beschikbare maten, als breedte × hoogte: {GEVEL.join(", ")}.
              </p>
              <Link href="/collectie/gevelvlag" className={styles.cardLink}>
                Gevelvlag bekijken <ArrowRight size={16} />
              </Link>
            </div>
            <div className={styles.card}>
              <h3>Beachvlag</h3>
              <p>
                Een beachvlag zet je zonder mast neer, bijvoorbeeld bij een
                evenement. Daar kies je de maat op de ruimte en de zichtbaarheid.
              </p>
              <Link href="/collectie/beachvlag" className={styles.cardLink}>
                Beachvlag bekijken <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="faq-title">
        <Container>
          <div className={styles.sectionHead}>
            <Badge variant="primary">Veelgestelde vragen</Badge>
            <h2 id="faq-title">Vragen over vlagmaat en mast.</h2>
          </div>
          <div className={styles.faqGroup}>
            {FAQ.map((item) => (
              <details key={item.q} className={styles.faq}>
                <summary>{item.q}</summary>
                <div className={styles.faqBody}>
                  <p>{item.a}</p>
                  {item.link ? (
                    <Link href={item.link.href} className={styles.arrowLink}>
                      {item.link.tekst} <ArrowRight size={16} />
                    </Link>
                  ) : null}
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
                Elke maat drukken we op Flag-CiCLO®-doek. In {HOOFD_OMGEVING} brak{" "}
                {HOOFD_PCT}% van dat doek af in {HOOFDTEST.duur} ({HOOFDTEST.norm}).
                Onbehandeld polyester kwam in dezelfde test niet verder dan{" "}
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
                Maat gevonden? Stel je vlag samen.
              </h2>
              <p className={styles.ctaSub}>
                Je ziet direct de prijs en bestelt vanaf 1 stuk. Liever eerst een
                offerte, of twijfel je over de maat? Neem contact op.
              </p>
              <div className={styles.ctaActions}>
                <Button as="a" href="/collectie" variant="secondary" size="lg" icon={<ArrowRight />}>
                  Stel je vlag samen
                </Button>
                <Link href="/contact" className={styles.ctaLink}>
                  Vraag gratis advies
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
