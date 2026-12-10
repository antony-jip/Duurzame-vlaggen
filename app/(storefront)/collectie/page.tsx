import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./collectie.module.css";
import {
  Badge,
  Container,
  ArrowRight,
  Leaf,
  Recycle,
  Truck,
  Price,
} from "@/components/ui";
import { getAllProducts } from "@/lib/catalog/products";
import { getMessages } from "@/lib/i18n";
import {
  HOOFDTEST,
  ONDERBOUWING_LINK_TEKST,
  ONDERBOUWING_PAD,
  pctNl,
} from "@/lib/claims/afbreekbaarheid";

/** Percentage in Nederlandse notatie (94.2 → "94,2"). */

export const metadata: Metadata = {
  alternates: { canonical: "/collectie" },
  // Zoekterm + belofte in de SERP: "Collectie" zegt Google en de zoeker niets.
  // "Duurzame" stond wel in de omschrijving maar niet in de titel, terwijl dit
  // de pagina is die "duurzame vlaggen (be)drukken" hoort te bedienen. Beide
  // termen zitten er nu in, en "vlaggen bedrukken" staat er nog steeds letterlijk
  // in. 34 tekens, dus binnen het budget dat de suffix overlaat.
  title: "Duurzame vlaggen bedrukken op maat",
  description:
    "Duurzame vlaggen bedrukken of laten maken op biologisch afbreekbaar doek: baniervlag, mastvlag, beachvlag, gevelvlag en aluminium vlaggenmast. Met materiaalpaspoort, geleverd in 5 werkdagen.",
};

const TRUST = [
  {
    icon: <Leaf size={24} />,
    title: "Biologisch afbreekbaar doek",
    body: `In zeewater brak ${pctNl(HOOFDTEST.afbraakPct)}% van het doek af in ${HOOFDTEST.duur} (${HOOFDTEST.norm}). Onbehandeld polyester kwam in dezelfde test op 3,8%.`,
  },
  {
    icon: <Recycle size={24} />,
    title: "Losgelaten vezels breken af",
    body: "Vezels die tijdens gebruik loslaten breken af in plaats van te blijven liggen.",
  },
  {
    icon: <Truck size={24} />,
    title: "Binnen 5 werkdagen geleverd",
    body: "Inclusief kosteloze digitale drukproef en het materiaalpaspoort bij je bestelling.",
  },
];

const KEUZEHULP = [
  {
    situatie: "Je hebt al een vlaggenmast",
    advies: "Mastvlag",
    href: "/collectie/mastvlag",
    tekst:
      "De liggende vlag aan een mast of stok. Per maat staat erbij welke mast past, van 150 x 100 cm voor een mast van 2 of 3 meter tot 350 x 225 cm voor een mast van 10 meter.",
  },
  {
    situatie: "Je wilt een hoge, smalle vlag voor je pand of terrein",
    advies: "Baniervlag",
    href: "/collectie/baniervlag",
    tekst:
      "De staande vlag, met tunnel of zonder, van 100 x 250 cm voor een mast van 5 meter tot 150 x 600 cm voor een mast van 11 meter.",
  },
  {
    situatie: "Je hebt een evenement, winkelstraat of strand",
    advies: "Beachvlag",
    href: "/collectie/beachvlag",
    tekst:
      "In straight- of square-model, op te zetten op strand, plein of evenement, van 75 x 200 cm tot 90 x 430 cm. Stok en draagtas kies je zelf bij het samenstellen.",
  },
  {
    situatie: "Je wilt je merk aan de gevel",
    advies: "Gevelvlag",
    href: "/collectie/gevelvlag",
    tekst: "De vlag aan je gevel, in 100 x 70, 150 x 100 of 225 x 150 cm.",
  },
  {
    situatie: "Je hebt nog geen mast",
    advies: "Vlaggenmast",
    href: "/collectie/vlaggenmast",
    tekst:
      "De aluminium Easylift in 6, 7 of 8 meter en vier kleuren, zodat vlag en mast samen in een bestelling zitten.",
  },
];

export default async function CollectiePage() {
  const { dict } = await getMessages();
  const products = getAllProducts();

  return (
    <Container
      as="section"
      className={styles.page}
      aria-labelledby="collectie-title"
    >
      <div className={styles.head}>
        <Badge variant="success">{dict.nav.collection}</Badge>
        {/* "Kies je vlag." stond hier als H1 en op de homepage als H2, en
            benoemde niet waar deze pagina over gaat. Dit is de pagina waar je
            vlaggen laat bedrukken, dus dat staat er nu. */}
        <h1 id="collectie-title">Duurzame vlaggen bedrukken.</h1>
        <p className="lead">
          Elke vlag laat vezels los in wind en regen. Bij ons breken die vezels
          af in plaats van te blijven liggen. Wij drukken je ontwerp op
          biologisch afbreekbaar doek, op maat gemaakt. Kies je model, stel het
          samen en reken direct online af.
        </p>
        <p className="lead">
          Liever vlaggen laten maken zonder zelf te configureren? Stuur je logo
          mee met een <Link href="/contact">offerteaanvraag</Link>, dan rekenen
          wij het formaat en de afwerking voor je uit.
        </p>
        <p className="lead">
          <Link href={ONDERBOUWING_PAD}>{ONDERBOUWING_LINK_TEKST}</Link>
        </p>
      </div>

      <div className={styles.grid}>
        {products.map((product) => {
          return (
            <Link
              key={product.slug}
              href={`/collectie/${product.slug}`}
              className={styles.cardLink}
            >
              <div className={styles.card} data-accent={product.accent}>
                <div className={styles.mediaWrap}>
                  <Image
                    src={product.heroImage.src}
                    alt={product.heroImage.alt}
                    fill
                    sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 33vw"
                    className={styles.media}
                  />
                  {product.badge && (
                    <Badge variant="outline" className={styles.tag}>
                      {product.badge}
                    </Badge>
                  )}
                </div>
                <div className={styles.body}>
                  <h2>{product.name}</h2>
                  <p className={styles.tagline}>{product.tagline}</p>
                  <div className={styles.priceRow}>
                    <span className={styles.priceFrom}>
                      {dict.product.priceFrom}
                    </span>
                    <Price
                      amount={product.priceFrom}
                      className={styles.price}
                      suffix
                      suffixClassName={styles.exVat}
                    />
                  </div>
                  <span className={styles.cardCta}>
                    {dict.common.cta.configure}
                    <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <section className={styles.keuze} aria-labelledby="keuzehulp-title">
        <h2 id="keuzehulp-title">Welke duurzame vlag past bij jou?</h2>
        <p className={styles.keuzeIntro}>
          Onze vlaggen worden op maat bedrukt op hetzelfde biologisch
          afbreekbare doek. Het verschil zit in waar de vlag hangt. Kies op
          basis van je situatie.
        </p>
        <ul className={styles.keuzeLijst}>
          {KEUZEHULP.map((k) => (
            <li key={k.href} className={styles.keuzeItem}>
              <span className={styles.keuzeSituatie}>{k.situatie}</span>
              <Link href={k.href} className={styles.keuzeAdvies}>
                {k.advies}
              </Link>
              <p>{k.tekst}</p>
            </li>
          ))}
        </ul>
        <p className={styles.keuzeVervolg}>
          Twijfel je over de maat? Lees de{" "}
          <Link href="/kennisbank/vlaggen-kiezen">
            gids om een vlag te kiezen
          </Link>
          . Een vlag voor een gemeente, bedrijf of vereniging met een eigen
          ontwerp? Lees hoe je een{" "}
          <Link href="/kennisbank/vlag-laten-maken-met-logo">
            vlag met logo laat maken
          </Link>{" "}
          of <Link href="/contact">vraag een offerte aan</Link> en stuur je
          logo mee.
        </p>
      </section>

      <div className={styles.trust}>
        {TRUST.map((item) => (
          <div key={item.title} className={styles.trustItem}>
            <span className={styles.trustIcon} aria-hidden="true">
              {item.icon}
            </span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>

      {/* Interne links met de doelgroeptermen als ankertekst. Deze pagina had
          geen enkele link naar de doelgroep- en materiaalpagina's; wie hier
          landt met een specifieke behoefte moet in één klik verder kunnen. */}
      <p className={`text-sm ${styles.doelgroepLinks}`}>
        Meer weten over ons{" "}
        <Link href="/materiaal">afbreekbaar polyester</Link>? Of vlaggen voor
        een specifieke doelgroep? Bekijk onze{" "}
        <Link href="/voor-bedrijven">bedrijfsvlaggen</Link>,{" "}
        <Link href="/voor-gemeenten">vlaggen voor gemeenten</Link> of{" "}
        <Link href="/voor-verenigingen">vlaggen voor je vereniging</Link>.
      </p>
    </Container>
  );
}
