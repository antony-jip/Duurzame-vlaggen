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
    link: {
      href: "/kennisbank/wat-kost-een-vlag-laten-bedrukken",
      tekst: "Prijzen per type en maat",
    },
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
  link: { href: "/kennisbank/vlag-laten-maken-met-logo", tekst: "Vlag laten maken met logo in vier stappen" },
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

/** "mast 8/9 m" uit de catalogus als zin: "een mast van 8 tot 9 meter". */
function mastAdviesZin(advies: string): string {
  return advies
    .replace(/^mast /, "een mast van ")
    .replace(/^vlaggenstok /, "een vlaggenstok van ")
    .replace("/", " tot ")
    .replace(/ m$/, " meter");
}

function mastvlagGids(product: CatalogProduct): Koopgids {
  const maten = product.sizes
    .filter((s) => s.mastAdvies)
    .map((s) => `${s.label} bij ${mastAdviesZin(s.mastAdvies!)}`);
  const populair = product.sizes.find((s) => s.popular);
  return {
    titel: "Mastvlag kiezen: de vragen die je vooraf hebt",
    vragen: [
      {
        vraag: "Welke maat mastvlag past bij mijn vlaggenmast?",
        antwoord: `De masthoogte bepaalt de maat. Maten geven we altijd als breedte × hoogte: ${maten.join("; ")}.${populair ? ` De meest gekozen maat is ${populair.label}.` : ""}`,
        link: { href: "/kennisbank/welke-maat-vlag-bij-welke-mast", tekst: "Maattabel per masthoogte" },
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
          "Dat kan. In de gids voor evenementen en sportclubs lees je welke vlag waar past en hoe de staffelkorting werkt. Twijfel je over aantallen en maten, vraag dan een offerte aan via de configurator.",
        link: { href: "/kennisbank/vlaggen-voor-evenementen-en-sportclubs", tekst: "Vlaggen voor evenementen en sportclubs" },
      },
    ],
  };
}

function baniervlagGids(product: CatalogProduct): Koopgids {
  const populair = product.sizes.find((s) => s.popular);
  const breedtes = [...new Set(product.sizes.map((s) => s.widthCm))].sort(
    (a, b) => a! - b!,
  );
  const perBreedte = breedtes.map((b) => {
    const rij = product.sizes
      .filter((s) => s.widthCm === b && s.mastAdvies)
      .map((s) => `${s.label} bij ${mastAdviesZin(s.mastAdvies!)}`);
    return `Breedte ${b} cm: ${rij.join("; ")}`;
  });
  return {
    titel: "Baniervlag kiezen: de vragen die je vooraf hebt",
    vragen: [
      {
        vraag: "Welke maat baniervlag past bij mijn baniermast?",
        antwoord: `Kies de maat die past bij je mast. Maten geven we altijd als breedte × hoogte. ${perBreedte.join(". ")}.${populair ? ` De meest gekozen maat is ${populair.label}.` : ""}`,
        link: { href: "/kennisbank/welke-maat-vlag-bij-welke-mast", tekst: "Maattabel per masthoogte" },
      },
      {
        vraag: "Wat is het verschil tussen een baniervlag en een mastvlag?",
        antwoord:
          "Een baniervlag staat verticaal: smal en hoog, van veraf leesbaar bij een entree, op een beurs of langs de weg. Een mastvlag hijs je aan een vlaggenmast of vlaggenstok.",
        link: { href: "/collectie/mastvlag", tekst: "Bekijk de mastvlag" },
      },
      {
        vraag: "Wat is de tunnel bij een baniervlag?",
        antwoord:
          "Met tunnel schuift het doek als een koker om de mast. Dat is de standaard voor baniermasten. Daarnaast kies je aan welke kant van het doek de mast zit en of de band en het garen wit of zwart zijn. Het doek zelf krijgt jouw ontwerp.",
      },
      prijsVraag(product, "Baniervlaggen"),
      LEVENSDUUR,
      naGebruik(),
      ONTWERP,
      LEVERTIJD,
      {
        vraag: "Ik wil baniervlaggen voor mijn bedrijf, gemeente of evenement.",
        antwoord:
          "Dat kan. Bij meer stuks loopt de staffelkorting mee in de prijs. Twijfel je over aantallen en maten, vraag dan een offerte aan via de configurator. Voor een aanbesteding of inkoopdossier staat er een aparte pagina klaar.",
        link: { href: "/voor-gemeenten", tekst: "Baniervlaggen voor gemeenten" },
      },
    ],
  };
}

function gevelvlagGids(product: CatalogProduct): Koopgids {
  const maten = product.sizes.map((s) => s.label).join(", ");
  return {
    titel: "Gevelvlag kiezen: de vragen die je vooraf hebt",
    vragen: [
      {
        vraag: "Welke maat gevelvlag kies ik?",
        antwoord: `Maten geven we altijd als breedte × hoogte: ${maten}.`,
      },
      {
        vraag: "Hoe hang ik een gevelvlag op?",
        antwoord:
          "Een gevelvlag hangt aan een gevelstok, de schuine uithouder aan de muur van je pand. De vlag heeft band, koord en lus, daarmee knoop je hem vast aan de gevelstok. Gevelstokken en houders kies je erbij in de configurator.",
      },
      {
        vraag: "Wat is het verschil tussen een gevelvlag en een mastvlag?",
        antwoord:
          "Een mastvlag hijs je aan een mast of vlaggenstok. Een gevelvlag hangt aan een schuine uithouder aan de muur van je pand, zodat hij op ooghoogte van de straat zichtbaar is. Dat werkt in een straat of winkelgebied waar geen ruimte is voor een mast.",
        link: { href: "/collectie/mastvlag", tekst: "Bekijk de mastvlag" },
      },
      {
        vraag: "Welke kant komt de gevelstok, en welke kleur band kies ik?",
        antwoord:
          "Bij mastzijde kies je aan welke kant van het doek de gevelstok komt, passend bij de plek aan je gevel. Band, koord en lus zijn wit of zwart; dat is niet de kleur van het doek.",
      },
      prijsVraag(product, "Gevelvlaggen"),
      naGebruik(),
      ONTWERP,
      LEVERTIJD,
      {
        vraag: "Ik wil gevelvlaggen voor een gemeente of meerdere panden.",
        antwoord:
          "Dat kan, ook met een offerte als pdf. Bij elke bestelling krijg je het inkoopdossier met de testresultaten en de herkomst van het doek, klaar voor een aanbesteding.",
        link: { href: "/voor-gemeenten", tekst: "Gevelvlaggen voor gemeenten" },
      },
    ],
  };
}

/** De koopgids van een product, of null als er (nog) geen is. */
export function getKoopgids(product: CatalogProduct): Koopgids | null {
  if (product.slug === "mastvlag") return mastvlagGids(product);
  if (product.slug === "beachvlag") return beachvlagGids(product);
  if (product.slug === "baniervlag") return baniervlagGids(product);
  if (product.slug === "gevelvlag") return gevelvlagGids(product);
  return null;
}
