/**
 * Koopgids per product: de vragen die iemand stelt vlak voor het bestellen.
 *
 * Alles komt uit de catalogus of de claimbron. Maten, mastadvies en vanaf-prijs
 * worden uit `CatalogProduct` gelezen, afbraakcijfers uit
 * `lib/claims/afbreekbaarheid`. Er staan dus geen bedragen of percentages
 * hardgecodeerd in de tekst. Wat we niet weten (levensduur per locatie, wasadvies)
 * staat hier niet: liever geen antwoord dan een verzonnen antwoord. De
 * levensduur is de bestaande tekst uit de kennisbank, zonder aanvullingen.
 *
 * De antwoorden zijn platte tekst zodat dezelfde regels in de FAQPage-schema
 * kunnen. Een eventuele link staat los, onder het antwoord.
 */
import type { CatalogProduct } from "@/lib/catalog/products";
import { STAFFEL_TIERS } from "@/lib/pricing/local-catalog";
import {
  CICLO_DISCLAIMER,
  HOOFDTEST,
  ONDERBOUWING_LINK_TEKST,
  ONDERBOUWING_PAD,
  pctNl,
} from "@/lib/claims/afbreekbaarheid";

export interface GidsVraag {
  vraag: string;
  antwoord: string;
  link?: { href: string; tekst: string };
}

export interface Koopgids {
  titel: string;
  vragen: GidsVraag[];
}

const euro = (n: number) =>
  new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(n);

function staffelZin(): string {
  const tiers = STAFFEL_TIERS.filter((t) => t.discount > 0);
  const delen = tiers.map(
    (t) => `${Math.round(t.discount * 100)}% vanaf ${t.qty} stuks`,
  );
  return `Bestel je er meer, dan loopt de staffelkorting automatisch mee in de prijs: ${delen.join(", ")}.`;
}

function prijsVraag(
  product: CatalogProduct,
  naamMv: string,
  basis = "voor de kleinste maat",
): GidsVraag {
  return {
    vraag: `Wat kost een ${product.name.toLowerCase()}?`,
    antwoord: `${naamMv} beginnen bij ${euro(product.priceFrom)} excl. btw ${basis}. Kies je maat en opties in de configurator en je ziet direct de prijs voor jouw combinatie. ${staffelZin()}`,
  };
}

const LEVERTIJD: GidsVraag = {
  vraag: "Hoe snel is mijn vlag er?",
  antwoord:
    "Binnen 5 werkdagen in Nederland, naar het buitenland ongeveer anderhalve week. De vlag wordt in Nederland gedrukt. Nog niet klaar met je ontwerp? Dan kun je bestellen en het bestand later aanleveren: je krijgt na het afrekenen een uploadlink per mail.",
};

const ONTWERP: GidsVraag = {
  vraag: "Hoe lever ik mijn ontwerp aan?",
  antwoord:
    "Upload een PDF-, JPG- of PNG-bestand tot 50 MB en je ziet meteen een drukproef. Heb je nog geen bestand, dan kun je later aanleveren of ons laten ontwerpen. Laat je ons ontwerpen, dan betaal je daar eenmalig per order voor (het bedrag zie je in de configurator) en krijg je eerst een drukproef voordat we drukken.",
};

const LEVENSDUUR: GidsVraag = {
  vraag: "Hoe lang gaat zo'n vlag mee buiten?",
  antwoord:
    "Bij normaal buitengebruik zo'n 3 tot 4 maanden. Hoe lang jouw vlag meegaat, hangt af van de plek en het weer.",
};

function naGebruik(): GidsVraag {
  return {
    vraag: "Wat gebeurt er met de vlag als hij is afgedankt?",
    antwoord: `Het doek is polyester met een CiCLO®-additief dat de afbraak versnelt van vezels die zijn afgegeven. In ${HOOFDTEST.omgeving.toLowerCase()} brak ${pctNl(HOOFDTEST.afbraakPct)}% af in ${HOOFDTEST.duur} (${HOOFDTEST.norm}); onbehandeld polyester haalde in dezelfde test ${pctNl(HOOFDTEST.referentiePct!)}%. ${CICLO_DISCLAIMER} Het doek is niet composteerbaar.`,
    link: { href: ONDERBOUWING_PAD, tekst: ONDERBOUWING_LINK_TEKST },
  };
}

function mastvlagGids(product: CatalogProduct): Koopgids {
  const maten = product.sizes
    .filter((s) => s.mastAdvies)
    .map((s) => {
      const advies = s.mastAdvies!
        .replace(/^mast /, "een mast van ")
        .replace(/^vlaggenstok /, "een vlaggenstok van ")
        .replace("/", " tot ")
        .replace(/ m$/, " meter");
      return `${s.label} bij ${advies}`;
    });
  const populair = product.sizes.find((s) => s.popular);
  return {
    titel: "Mastvlag kiezen: de vragen die je vooraf hebt",
    vragen: [
      {
        vraag: "Welke maat mastvlag past bij mijn vlaggenmast?",
        antwoord: `De masthoogte bepaalt de maat. Maten geven we altijd als breedte × hoogte: ${maten.join("; ")}.${populair ? ` De meest gekozen maat is ${populair.label}.` : ""}`,
      },
      {
        vraag: "Heb ik ook een vlaggenmast nodig?",
        antwoord:
          "Een mastvlag hangt aan een mast of vlaggenstok. Heb je die niet, dan leveren we de aluminium Easylift in 6, 7 en 8 meter, inclusief montagebeugels. Die past bij de maten vanaf 225 × 150 cm.",
        link: { href: "/collectie/vlaggenmast", tekst: "Bekijk de vlaggenmast" },
      },
      {
        vraag: "Haken of koord en lus: wat kies ik?",
        antwoord:
          "Met haken (clips) klik je de vlag op de mastlijn. Met koord en lus knoop je hem vast. Daarnaast kies je aan welke kant van het doek de mast zit en of band, koord en garen wit of zwart zijn. Het doek zelf krijgt jouw ontwerp.",
      },
      prijsVraag(product, "Mastvlaggen"),
      LEVENSDUUR,
      naGebruik(),
      ONTWERP,
      LEVERTIJD,
      {
        vraag: "Ik zoek de vlag van een land. Moet ik dan zelf een bestand maken?",
        antwoord:
          "Nee. Kies je land en wij maken het drukbestand. Je hoeft niets aan te leveren.",
        link: { href: "/landenvlaggen", tekst: "Bekijk de landenvlaggen" },
      },
    ],
  };
}

function beachvlagGids(product: CatalogProduct): Koopgids {
  const lijst = (prefix: string) =>
    product.sizes
      .filter((s) => s.label.startsWith(prefix))
      .map((s) => `${s.widthCm} × ${s.heightCm} cm${s.popular ? " (meest gekozen)" : ""}`)
      .join(", ");
  return {
    titel: "Beachvlag kiezen: de vragen die je vooraf hebt",
    vragen: [
      {
        vraag: "Straightflag of squareflag: wat is het verschil?",
        antwoord:
          "De straightflag heeft de klassieke druppelvorm: hoog en strak gespannen, een slank silhouet. De squareflag heeft een rechte bovenkant en dus het grootste printvlak voor je ontwerp. Heeft je logo veel ruimte nodig, kies dan square. Wil je een opvallende vorm, kies dan straight.",
      },
      {
        vraag: "Welke maat beachvlag kies ik?",
        antwoord: `Maten staan altijd als breedte × hoogte. Straightflag: ${lijst("Straight")}. Squareflag: ${lijst("Square")}.`,
      },
      {
        vraag: "Wat zit er bij een beachvlag?",
        antwoord:
          "Je kiest zelf: vlag met stok, vlag met stok en draagtas, of alleen de vlag als je al een stok hebt. Accessoires zoals een voet kies je erbij in de configurator.",
      },
      {
        vraag: "Is een beachvlag hetzelfde als een beachflag?",
        antwoord:
          "Ja. Beachvlag is de Nederlandse spelling, beachflag komt uit de branche. Het is hetzelfde product: een lichte vlag aan een flexibele stok die je zonder mast neerzet.",
      },
      prijsVraag(
        product,
        "Beachvlaggen",
        "voor alleen het doek in de kleinste maat; stok en draagtas komen daar bovenop",
      ),
      LEVENSDUUR,
      naGebruik(),
      ONTWERP,
      LEVERTIJD,
      {
        vraag: "Ik wil beachvlaggen voor mijn club, evenement of bedrijf.",
        antwoord:
          "Dat kan. Op de pagina voor verenigingen lees je over staffelkorting en clubkleuren. Twijfel je over aantallen en maten, vraag dan een offerte aan via de configurator.",
        link: { href: "/voor-verenigingen", tekst: "Beachvlaggen voor verenigingen" },
      },
    ],
  };
}

/** De koopgids van een product, of null als er (nog) geen is. */
export function getKoopgids(product: CatalogProduct): Koopgids | null {
  if (product.slug === "mastvlag") return mastvlagGids(product);
  if (product.slug === "beachvlag") return beachvlagGids(product);
  return null;
}
