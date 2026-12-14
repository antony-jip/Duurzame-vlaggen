import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../info.module.css";
import { getProduct, type CatalogProduct } from "@/lib/catalog/products";
import {
  DESIGN_SERVICE_PRICE,
  FREE_SHIPPING_THRESHOLD_INCL_VAT,
  SHIPPING_FLAT,
  STAFFEL_TIERS,
  localUnitPrice,
} from "@/lib/pricing/local-catalog";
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
  CICLO_DISCLAIMER,
  HOOFDTEST,
  ONDERBOUWING_LINK_TEKST,
  ONDERBOUWING_PAD,
  pctNl,
} from "@/lib/claims/afbreekbaarheid";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, jsonLd } from "@/lib/seo";

const HOOFD_PCT = pctNl(HOOFDTEST.afbraakPct);
const HOOFD_OMGEVING = HOOFDTEST.omgeving.toLowerCase();

const PAD = "/kennisbank/wat-kost-een-vlag-laten-bedrukken";
const TITEL = "Wat kost een vlag laten bedrukken";
const OMSCHRIJVING =
  "Wat kost een vlag laten bedrukken? Prijzen per type en maat, staffelkorting, verzending en ontwerp, op biologisch afbreekbaar doek.";

export const metadata: Metadata = {
  alternates: { canonical: PAD },
  title: TITEL,
  description: OMSCHRIJVING,
};

const WAVE_PATH =
  "M0,40 C240,72 480,4 720,28 C960,52 1200,12 1440,40 L1440,72 L0,72 Z";

const euro = (n: number) =>
  new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(n);

/** Kleinste, meest gekozen en grootste maat met stukprijs, uit de catalogus. */
function prijsRegels(product: CatalogProduct | undefined) {
  if (!product) return [];
  const metPrijs = product.sizes
    .map((s) => ({
      label: s.label.replace(/\s+[—–]\s+/g, " · "),
      prijs: localUnitPrice(product, s),
      populair: Boolean(s.popular),
    }))
    .sort((a, b) => a.prijs - b.prijs);
  const eerste = metPrijs[0];
  const laatste = metPrijs[metPrijs.length - 1];
  const populair = metPrijs.find((m) => m.populair);
  const uniek = [eerste, populair, laatste].filter(
    (m, i, rij): m is NonNullable<typeof m> =>
      Boolean(m) && rij.findIndex((x) => x?.label === m?.label) === i,
  );
  return uniek.sort((a, b) => a.prijs - b.prijs);
}

const TYPES = [
  { slug: "mastvlag", kicker: "Vlaggenmast", icon: <FlagMast size={24} /> },
  { slug: "baniervlag", kicker: "Baniermast", icon: <FlagBanier size={24} /> },
  { slug: "gevelvlag", kicker: "Gevel", icon: <FlagGevel size={24} /> },
  { slug: "beachvlag", kicker: "Evenement", icon: <FlagMast size={24} /> },
].flatMap((t) => {
  const product = getProduct(t.slug);
  return product ? [{ ...t, product, regels: prijsRegels(product) }] : [];
});

const STAFFELS = STAFFEL_TIERS.filter((t) => t.discount > 0);
const STAFFEL_ZIN = STAFFELS.map(
  (t) => `${Math.round(t.discount * 100)}% vanaf ${t.qty} stuks`,
).join(", ");
const GRATIS_VANAF = euro(FREE_SHIPPING_THRESHOLD_INCL_VAT).replace(",00", "");

const GOEDKOOPSTE = [...TYPES].sort(
  (a, b) => a.product.priceFrom - b.product.priceFrom,
)[0];

const FAQ = [
  {
    q: "Wat kost het om een vlag te laten bedrukken?",
    a: `De prijs hangt af van het type en de maat. ${GOEDKOOPSTE ? `Een ${GOEDKOOPSTE.product.name.toLowerCase()} begint bij ${euro(GOEDKOOPSTE.product.priceFrom)} excl. btw voor de kleinste maat. ` : ""}Bij elk type staan hierboven de prijzen van de kleinste, de meest gekozen en de grootste maat. Alle prijzen zijn per stuk, excl. btw.`,
  },
  {
    q: "Wordt mijn bestelling goedkoper als ik meer vlaggen bestel?",
    a: `Ja. Bestel je meer van dezelfde vlag, dan loopt de staffelkorting automatisch mee in de stukprijs: ${STAFFEL_ZIN}.`,
  },
  {
    q: "Zijn er extra kosten voor het ontwerp?",
    a: `Lever je een eigen bestand aan, dan betaal je daar niets extra voor. Laat je ons ontwerpen, dan betaal je eenmalig per order ${euro(DESIGN_SERVICE_PRICE)} excl. btw en krijg je eerst een drukproef.`,
  },
  {
    q: "Wat kost verzending?",
    a: `${euro(SHIPPING_FLAT)} excl. btw. Vanaf een bestelling van ${GRATIS_VANAF} incl. btw is de verzending gratis.`,
  },
  {
    q: "Kan ik een offerte krijgen voor grotere aantallen of een eigen maat?",
    a: "Ja. Stuur je wens mee met een offerteaanvraag, dan rekenen we het voor je uit. De offerte komt per e-mail; na akkoord krijg je een betaallink.",
    link: { href: "/contact", tekst: "Offerte aanvragen" },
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

export default function WatKostEenVlagPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ARTICLE_JSON_LD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: BREADCRUMB_JSON_LD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: FAQ_JSON_LD }} />

      <section className={styles.hero} aria-labelledby="hero-title">
        <Container className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Link href="/kennisbank" className={styles.crumb}>
              Kennisbank · Prijzen
            </Link>
            <h1 id="hero-title" className={styles.heroTitle}>
              Wat kost een vlag{" "}
              <span className={styles.heroAccent}>laten bedrukken</span>?
            </h1>
            <p className={styles.heroSub}>
              De prijs per type en maat, wat staffelkorting scheelt en welke
              kosten erbij komen, op biologisch afbreekbaar doek. Je ziet de
              prijs van jouw vlag direct in de configurator.
            </p>
            <div className={styles.heroActions}>
              <Button as="a" href="/collectie" variant="secondary" size="lg" icon={<ArrowRight />}>
                Bereken je prijs
              </Button>
              <Link href="/contact" className={styles.heroLink}>
                Liever een offerte? Vraag hem aan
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
              De prijs van een bedrukte vlag hangt af van het type en de maat.
              {GOEDKOOPSTE
                ? ` Een ${GOEDKOOPSTE.product.name.toLowerCase()} begint bij ${euro(GOEDKOOPSTE.product.priceFrom)} excl. btw.`
                : ""}{" "}
              Je kunt vanaf 1 stuk bestellen. Hoe meer je bestelt, hoe lager de
              stukprijs: {STAFFEL_ZIN}.
            </p>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="prijzen-title">
        <Container>
          <div className={styles.sectionHead}>
            <Badge variant="primary">Per type</Badge>
            <h2 id="prijzen-title">Prijs per type en maat.</h2>
            <p className="lead">
              Stukprijzen van een bedrukte vlag, excl. btw, voor de kleinste, de
              meest gekozen en de grootste maat. Maten staan als breedte × hoogte. Bij
              een beachvlag is het alleen de prijs van het doek: stok en
              draagtas kies je erbij in de configurator.
            </p>
          </div>
          <div className={`${styles.cardGrid} ${styles.cardGrid2}`}>
            {TYPES.map((t) => (
              <div key={t.slug} className={styles.card}>
                <span className={styles.cardIcon} aria-hidden="true">
                  {t.icon}
                </span>
                <span className={styles.cardKicker}>{t.kicker}</span>
                <h3>{t.product.name}</h3>
                <ul className={styles.cardList}>
                  {t.regels.map((r) => (
                    <li key={r.label}>
                      <strong>{r.label}</strong>: {euro(r.prijs)} excl. btw
                      {r.populair ? " (meest gekozen)" : ""}
                    </li>
                  ))}
                </ul>
                <Link href={`/collectie/${t.slug}`} className={styles.cardLink}>
                  {t.product.name} samenstellen <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className={`${styles.section} ${styles.band}`} aria-labelledby="extra-title">
        <Container>
          <div className={styles.sectionHead}>
            <Badge variant="personal">Wat telt mee</Badge>
            <h2 id="extra-title">Staffelkorting, ontwerp en verzending.</h2>
          </div>
          <div className={`${styles.cardGrid} ${styles.cardGrid2}`}>
            <div className={styles.card}>
              <h3>Staffelkorting</h3>
              <ul className={styles.cardList}>
                {STAFFELS.map((t) => (
                  <li key={t.qty}>
                    <strong>{Math.round(t.discount * 100)}% korting</strong> vanaf {t.qty} stuks
                    {t.popular ? " · meest gekozen" : ""}
                  </li>
                ))}
              </ul>
              <p>Geldt per vlag van hetzelfde type en dezelfde maat en opties; de configurator rekent hem automatisch mee.</p>
            </div>
            <div className={styles.card}>
              <h3>Ontwerp en verzending</h3>
              <ul className={styles.cardList}>
                <li>
                  <strong>Eigen bestand</strong> aanleveren: geen extra kosten
                </li>
                <li>
                  <strong>Wij ontwerpen</strong>: {euro(DESIGN_SERVICE_PRICE)} excl. btw, eenmalig per order
                </li>
                <li>
                  <strong>Verzending</strong>: {euro(SHIPPING_FLAT)} excl. btw, gratis vanaf {GRATIS_VANAF} incl. btw
                </li>
              </ul>
              <Link href="/kennisbank/vlag-laten-maken-met-logo" className={styles.cardLink}>
                Zo laat je een vlag maken <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="faq-title">
        <Container>
          <div className={styles.sectionHead}>
            <Badge variant="primary">Veelgestelde vragen</Badge>
            <h2 id="faq-title">Vragen over de prijs van een vlag.</h2>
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
              <h3>Waar je voor betaalt</h3>
              <p>
                Elke vlag drukken we op Flag-CiCLO®-doek. In {HOOFD_OMGEVING} brak{" "}
                {HOOFD_PCT}% van dat doek af in {HOOFDTEST.duur} ({HOOFDTEST.norm}).
                Onbehandeld polyester kwam in dezelfde test niet verder dan{" "}
                {pctNl(HOOFDTEST.referentiePct ?? 0)}%.
              </p>
              <p>{CICLO_DISCLAIMER}</p>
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
                Weet je je maat? Zie direct je prijs.
              </h2>
              <p className={styles.ctaSub}>
                Kies type, maat en aantal en je ziet de prijs meteen. Twijfel je
                over de maat? Dan helpt de maatgids.
              </p>
              <div className={styles.ctaActions}>
                <Button as="a" href="/collectie" variant="secondary" size="lg" icon={<ArrowRight />}>
                  Stel je vlag samen
                </Button>
                <Link href="/kennisbank/welke-maat-vlag-bij-welke-mast" className={styles.ctaLink}>
                  Welke maat past bij mijn mast?
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
