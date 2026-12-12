import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../info.module.css";
import { Badge, Button, Container, ArrowRight, ShieldCheck } from "@/components/ui";
import {
  HOOFDTEST,
  ONDERBOUWING_LINK_TEKST,
  ONDERBOUWING_PAD,
  pctNl,
} from "@/lib/claims/afbreekbaarheid";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, jsonLd } from "@/lib/seo";

const HOOFD_PCT = pctNl(HOOFDTEST.afbraakPct);
const HOOFD_OMGEVING = HOOFDTEST.omgeving.toLowerCase();

const PAD = "/kennisbank/vlag-laten-maken-met-logo";
const TITEL = "Duurzame vlag laten maken met logo";
const OMSCHRIJVING =
  "Een vlag met je logo laten maken in vier stappen: type en formaat kiezen, logo uploaden, bestellen of offerte vragen. Op biologisch afbreekbaar doek.";

export const metadata: Metadata = {
  alternates: { canonical: PAD },
  title: TITEL,
  description: OMSCHRIJVING,
};

const WAVE_PATH =
  "M0,40 C240,72 480,4 720,28 C960,52 1200,12 1440,40 L1440,72 L0,72 Z";

const STAPPEN = [
  {
    meta: "Stap 1",
    title: "Kies het type en het formaat",
    body: "Een mastvlag hoort bij een vlaggenmast, een baniervlag bij een baniermast, een gevelvlag hangt aan een uithouder en een beachvlag heeft geen mast nodig. Bij een mast-, banier- of gevelvlag volgt het formaat uit de masthoogte. Maten staan altijd als breedte × hoogte.",
    href: "/kennisbank/welke-maat-vlag-bij-welke-mast",
    link: "Welk formaat bij welke mast",
  },
  {
    meta: "Stap 2",
    title: "Upload je logo of ontwerp",
    body: "Upload je bestand tijdens het bestellen als JPG, PNG of PDF, tot 50 MB. Je ziet meteen een drukproef. Heb je nog geen bestand, dan kun je later aanleveren of ons laten ontwerpen. Dat laatste kost een eenmalig bedrag per order, dat je in de configurator ziet.",
    href: "/collectie",
    link: "Kies je vlag en upload",
  },
  {
    meta: "Stap 3",
    title: "Bestel online of vraag een offerte",
    body: "Je kunt vanaf 1 vlag bestellen en direct online afrekenen. Wil je eerst een prijs op papier, bijvoorbeeld voor een inkoopafdeling of een gemeente? Vraag dan een offerte aan; die krijg je per e-mail. Na akkoord krijg je een betaallink per e-mail.",
    href: "/contact",
    link: "Offerte aanvragen",
  },
  {
    meta: "Stap 4",
    title: "Wij drukken, naaien en leveren",
    body: "We drukken je ontwerp op Flag-CiCLO®-doek en werken de vlag af. De levertijd is 5 werkdagen in Nederland en ongeveer anderhalve week naar het buitenland. Het materiaalpaspoort zit bij je bestelling.",
    href: "/veelgestelde-vragen",
    link: "Veelgestelde vragen",
  },
];

const TIPS = [
  {
    title: "Houd het ontwerp eenvoudig",
    body: "Een vlag wappert en wordt van een afstand gezien. Een logo met weinig tekst en duidelijke vlakken blijft leesbaar.",
  },
  {
    title: "Lever een scherp bestand aan",
    body: "Een PDF of een scherpe PNG werkt het best. Een logo dat je van een website hebt gehaald is vaak te klein en wordt op een vlag korrelig.",
  },
  {
    title: "Gebruik het sjabloon bij een beachvlag",
    body: "Voor de beachvlag zijn er kant-en-klare sjablonen met de contour en de afwerkzone, zodat je logo niet in de naad of tunnel valt. Je vindt ze in de configurator en in de winkelmand.",
  },
];

const FAQ = [
  {
    q: "Welk bestand moet ik aanleveren voor een vlag met logo?",
    a: "Je kunt een JPG, PNG of PDF uploaden, tot 50 MB. Een PDF of een scherpe PNG geeft het beste resultaat.",
  },
  {
    q: "Kan ik één vlag met mijn logo laten maken?",
    a: "Ja, je bestelt al vanaf 1 stuk. Hoe meer je bestelt, hoe gunstiger de stuksprijs.",
  },
  {
    q: "Hoe lang duurt het voor mijn vlag er is?",
    a: "Binnen 5 werkdagen in Nederland, naar het buitenland ongeveer anderhalve week. Nog niet klaar met je ontwerp? Dan kun je bestellen en het bestand later aanleveren: je krijgt na het afrekenen een uploadlink per e-mail.",
  },
  {
    q: "Kan ik een offerte krijgen in plaats van direct bestellen?",
    a: "Ja. Stuur je logo mee met een offerteaanvraag en wij rekenen formaat en afwerking voor je uit. De offerte komt per e-mail; na akkoord krijg je een betaallink per e-mail.",
  },
  {
    q: "Wat kost een vlag met logo?",
    a: "De prijs hangt af van het type en het formaat. In de configurator zie je de prijs direct terwijl je kiest, bij elk product staat ook de prijs vanaf. Voor grotere aantallen vraag je een offerte aan.",
  },
];

const ARTICLE_JSON_LD = jsonLd(
  articleJsonLd({ titel: TITEL, omschrijving: OMSCHRIJVING, pad: PAD }),
);
const BREADCRUMB_JSON_LD = jsonLd(
  breadcrumbJsonLd([
    { naam: "Home", pad: "/" },
    { naam: "Kennisbank", pad: "/kennisbank" },
    { naam: "Vlag laten maken met logo", pad: PAD },
  ]),
);
const FAQ_JSON_LD = jsonLd(faqJsonLd(FAQ));

export default function VlagLatenMakenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ARTICLE_JSON_LD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: BREADCRUMB_JSON_LD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: FAQ_JSON_LD }} />

      <section className={styles.hero} aria-labelledby="hero-title">
        <Container className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Link href="/kennisbank" className={styles.crumb}>
              Kennisbank · Stap voor stap
            </Link>
            <h1 id="hero-title" className={styles.heroTitle}>
              Een vlag met je logo{" "}
              <span className={styles.heroAccent}>laten maken</span>.
            </h1>
            <p className={styles.heroSub}>
              In vier stappen van logo naar vlag aan de mast, op biologisch
              afbreekbaar doek. Je kunt vanaf 1 stuk bestellen of eerst een
              offerte vragen.
            </p>
            <div className={styles.heroActions}>
              <Button as="a" href="/collectie" variant="secondary" size="lg" icon={<ArrowRight />}>
                Stel je vlag samen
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
              Kies je vlagtype en formaat, upload je logo als JPG, PNG of PDF en
              bestel online of vraag een offerte aan. Wij drukken het logo op
              Flag-CiCLO®-doek en leveren binnen 5 werkdagen in Nederland.
            </p>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="stappen-title">
        <Container>
          <div className={styles.sectionHead}>
            <Badge variant="primary">Het proces</Badge>
            <h2 id="stappen-title">Van logo naar vlag in vier stappen.</h2>
          </div>
          <div className={styles.steps}>
            {STAPPEN.map((stap, i) => (
              <div key={stap.title} className={styles.step}>
                <span className={styles.stepNum} aria-hidden="true">{i + 1}</span>
                <span className={styles.stepMeta}>{stap.meta}</span>
                <h3>{stap.title}</h3>
                <p>{stap.body}</p>
                <Link href={stap.href} className={styles.cardLink}>
                  {stap.link} <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className={`${styles.section} ${styles.band}`} aria-labelledby="tips-title">
        <Container>
          <div className={styles.sectionHead}>
            <Badge variant="personal">Praktisch</Badge>
            <h2 id="tips-title">Drie tips voor een logo dat goed op een vlag staat.</h2>
          </div>
          <div className={styles.cardGrid}>
            {TIPS.map((tip) => (
              <div key={tip.title} className={styles.card}>
                <h3>{tip.title}</h3>
                <p>{tip.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="faq-title">
        <Container>
          <div className={styles.sectionHead}>
            <Badge variant="primary">Veelgestelde vragen</Badge>
            <h2 id="faq-title">Vragen over een vlag met logo.</h2>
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
                Je logo komt op Flag-CiCLO®-doek. In {HOOFD_OMGEVING} brak{" "}
                {HOOFD_PCT}% van dat doek af in {HOOFDTEST.duur} (
                {HOOFDTEST.norm}). Onbehandeld polyester kwam in dezelfde test
                niet verder dan {pctNl(HOOFDTEST.referentiePct ?? 0)}%.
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
                Klaar om je logo op een vlag te zetten?
              </h2>
              <p className={styles.ctaSub}>
                Stel je vlag samen en upload je logo, of vraag een offerte aan.
              </p>
              <div className={styles.ctaActions}>
                <Button as="a" href="/collectie" variant="secondary" size="lg" icon={<ArrowRight />}>
                  Stel je vlag samen
                </Button>
                <Link href="/contact" className={styles.ctaLink}>
                  Vraag een offerte aan
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
