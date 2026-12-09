// exercises/meerminder/opgaven.js
// -----------------------------------------------------------------------------
// Rekenlogica voor de "Meer of minder?"-oefening: korte vergelijkingen tussen
// twee waarden. Drie categorieën:
//   - aantal:   wie heeft er meer/minder <voorwerpen>? (bv. appels, knikkers)
//   - grootte:  welke <voorwerp> is groter/kleiner? (bv. toren, boom, doos)
//   - hoogte:   wie/wat vliegt hoger/lager? (bv. vlieger, ballon, drone)
//   - lengte:   welk <voorwerp> is langer/korter? (bv. touw, lint, sjaal)
//   - gewicht:  welk <voorwerp> is zwaarder/lichter? (bv. pakket, tas, pompoen)
//   - woorden:  het omgekeerde: "A is korter dan B. B is ... dan A." (kies het woord)
//   - past:     welk getal past? "Het touw is 40 cm. Het lint is langer. Welke lengte past?"
// -----------------------------------------------------------------------------

import { randomGeheelGetal, kiesWillekeurig, schudArray } from "../../utils/willekeurig.js";

/** Lidwoord per voorwerp (de/het), zodat de zinnen kloppen. */
const HET_WOORDEN = new Set(["potlood", "touw", "lint", "pakket", "boek"]);
const lidwoord = (woord, hoofdletter = false) => {
  const lw = HET_WOORDEN.has(woord) ? "het" : "de";
  return hoofdletter ? lw[0].toUpperCase() + lw.slice(1) : lw;
};

const welk = (woord) => (HET_WOORDEN.has(woord) ? "Welk" : "Welke");

const NAMEN = ["Sam", "Robin", "Fen", "Jules", "Noor", "Bram", "Lot", "Timo", "Mila", "Finn"];

const AANTAL_VOORWERPEN = [
  { naam: "appels", kleur: "#e8735a" },
  { naam: "knikkers", kleur: "#3a72c4" },
  { naam: "stickers", kleur: "#38b26a" },
  { naam: "ballonnen", kleur: "#f0883e" },
  { naam: "snoepjes", kleur: "#a56ee2" },
  { naam: "schelpen", kleur: "#2fb6c4" },
];

const GROOTTE_VOORWERPEN = [
  { onderwerp: "toren", lidwoord: "de", eenheid: "cm", min: 10, max: 60, kleur: "#3a72c4" },
  { onderwerp: "boom", lidwoord: "de", eenheid: "cm", min: 80, max: 300, kleur: "#38b26a" },
  { onderwerp: "doos", lidwoord: "de", eenheid: "cm", min: 8, max: 50, kleur: "#f0883e" },
  { onderwerp: "knuffel", lidwoord: "de", eenheid: "cm", min: 15, max: 70, kleur: "#a56ee2" },
];

const HOOGTE_VOORWERPEN = [
  { onderwerp: "vlieger", werkwoord: "vliegt", eenheid: "meter", min: 5, max: 60, kleur: "#3a72c4" },
  { onderwerp: "ballon", werkwoord: "vliegt", eenheid: "meter", min: 5, max: 100, kleur: "#e8735a" },
  { onderwerp: "drone", werkwoord: "vliegt", eenheid: "meter", min: 5, max: 80, kleur: "#38b26a" },
  { onderwerp: "vogel", werkwoord: "vliegt", eenheid: "meter", min: 5, max: 90, kleur: "#f0883e" },
];

const LENGTE_VOORWERPEN = [
  { onderwerp: "touw", eenheid: "cm", min: 20, max: 90, stap: 1, kleur: "#3a72c4" },
  { onderwerp: "lint", eenheid: "cm", min: 10, max: 80, stap: 1, kleur: "#e8735a" },
  { onderwerp: "sjaal", eenheid: "cm", min: 60, max: 180, stap: 5, kleur: "#a56ee2" },
  { onderwerp: "potlood", eenheid: "cm", min: 6, max: 20, stap: 1, kleur: "#f0883e" },
  { onderwerp: "stok", eenheid: "cm", min: 30, max: 150, stap: 5, kleur: "#8a5a34" },
  { onderwerp: "slang", eenheid: "meter", min: 2, max: 20, stap: 1, kleur: "#38b26a" },
];

const GEWICHT_VOORWERPEN = [
  { onderwerp: "pakket", eenheid: "kilo", min: 1, max: 20, stap: 1, kleur: "#c9973d" },
  { onderwerp: "tas", eenheid: "kilo", min: 2, max: 15, stap: 1, kleur: "#3a72c4" },
  { onderwerp: "pompoen", eenheid: "kilo", min: 1, max: 9, stap: 1, kleur: "#f0883e" },
  { onderwerp: "hond", eenheid: "kilo", min: 3, max: 40, stap: 1, kleur: "#8a5a34" },
  { onderwerp: "boek", eenheid: "gram", min: 100, max: 900, stap: 50, kleur: "#e8735a" },
  { onderwerp: "appel", eenheid: "gram", min: 100, max: 300, stap: 10, kleur: "#38b26a" },
];

/** Tegenstellingen voor "het omgekeerde". `zin` bepaalt de bouw van de zin. */
const TEGENSTELLINGEN = [
  { a: "meer", b: "minder", soort: "aantal" },
  { a: "langer", b: "korter", soort: "lengte" },
  { a: "zwaarder", b: "lichter", soort: "gewicht" },
  { a: "groter", b: "kleiner", soort: "grootte" },
  { a: "hoger", b: "lager", soort: "hoogte" },
];

const MENSEN_VOORWERP = {
  lengte: ["touw", "lint", "sjaal", "stok"],
  gewicht: ["pakket", "tas", "pompoen"],
  grootte: ["boom", "toren", "doos"],
  hoogte: ["vlieger", "ballon", "drone"],
};

/** Geeft twee verschillende willekeurige getallen terug tussen min en max. */
function tweeUniekeGetallen(min, max) {
  const a = randomGeheelGetal(min, max);
  let b = randomGeheelGetal(min, max);
  let pogingen = 0;
  while (b === a && pogingen < 30) {
    b = randomGeheelGetal(min, max);
    pogingen += 1;
  }
  if (b === a) b = a === max ? a - 1 : a + 1;
  return [a, b];
}

function tweeUniekeNamen() {
  const geschud = schudArray(NAMEN);
  return [geschud[0], geschud[1]];
}

function genereerAantalOpgave() {
  const voorwerp = kiesWillekeurig(AANTAL_VOORWERPEN);
  const [naamA, naamB] = tweeUniekeNamen();
  const [waardeA, waardeB] = tweeUniekeGetallen(2, 12);
  const richting = kiesWillekeurig(["meer", "minder"]);

  const opties = [
    { naam: naamA, waarde: waardeA, eenheid: voorwerp.naam, kleur: voorwerp.kleur },
    { naam: naamB, waarde: waardeB, eenheid: voorwerp.naam, kleur: voorwerp.kleur },
  ];
  const doelWaarde = richting === "meer" ? Math.max(waardeA, waardeB) : Math.min(waardeA, waardeB);
  for (const optie of opties) optie.correct = optie.waarde === doelWaarde;

  return {
    categorie: "aantal",
    vraagTekst: `${naamA} heeft ${waardeA} ${voorwerp.naam}. ${naamB} heeft ${waardeB} ${voorwerp.naam}. Wie heeft er ${richting} ${voorwerp.naam}?`,
    richting,
    opties,
    schaalMax: 12,
    meta: { voorwerp: voorwerp.naam, richting, waardeA, waardeB },
  };
}

function genereerGrootteOpgave() {
  const voorwerp = kiesWillekeurig(GROOTTE_VOORWERPEN);
  const [waardeA, waardeB] = tweeUniekeGetallen(voorwerp.min, voorwerp.max);
  const richting = kiesWillekeurig(["groter", "kleiner"]);

  const opties = [
    { naam: `${voorwerp.onderwerp} A`, waarde: waardeA, eenheid: voorwerp.eenheid, kleur: voorwerp.kleur },
    { naam: `${voorwerp.onderwerp} B`, waarde: waardeB, eenheid: voorwerp.eenheid, kleur: voorwerp.kleur },
  ];
  const doelWaarde = richting === "groter" ? Math.max(waardeA, waardeB) : Math.min(waardeA, waardeB);
  for (const optie of opties) optie.correct = optie.waarde === doelWaarde;

  return {
    categorie: "grootte",
    vraagTekst: `${lidwoord(voorwerp.onderwerp, true)} ene ${voorwerp.onderwerp} is ${waardeA} ${voorwerp.eenheid}, de andere is ${waardeB} ${voorwerp.eenheid}. ${welk(voorwerp.onderwerp)} ${voorwerp.onderwerp} is ${richting}?`,
    richting,
    opties,
    schaalMax: voorwerp.max,
    meta: { voorwerp: voorwerp.onderwerp, richting, waardeA, waardeB },
  };
}

function genereerHoogteOpgave() {
  const voorwerp = kiesWillekeurig(HOOGTE_VOORWERPEN);
  const [naamA, naamB] = tweeUniekeNamen();
  const [waardeA, waardeB] = tweeUniekeGetallen(voorwerp.min, voorwerp.max);
  const richting = kiesWillekeurig(["hoger", "lager"]);

  const opties = [
    { naam: `${voorwerp.onderwerp} van ${naamA}`, waarde: waardeA, eenheid: voorwerp.eenheid, kleur: voorwerp.kleur },
    { naam: `${voorwerp.onderwerp} van ${naamB}`, waarde: waardeB, eenheid: voorwerp.eenheid, kleur: voorwerp.kleur },
  ];
  const doelWaarde = richting === "hoger" ? Math.max(waardeA, waardeB) : Math.min(waardeA, waardeB);
  for (const optie of opties) optie.correct = optie.waarde === doelWaarde;

  return {
    categorie: "hoogte",
    vraagTekst: `${lidwoord(voorwerp.onderwerp, true)} ${voorwerp.onderwerp} van ${naamA} ${voorwerp.werkwoord} op ${waardeA} ${voorwerp.eenheid}. ${lidwoord(voorwerp.onderwerp, true)} ${voorwerp.onderwerp} van ${naamB} ${voorwerp.werkwoord} op ${waardeB} ${voorwerp.eenheid}. ${welk(voorwerp.onderwerp)} ${voorwerp.onderwerp} ${voorwerp.werkwoord} ${richting}?`,
    richting,
    opties,
    schaalMax: voorwerp.max,
    meta: { voorwerp: voorwerp.onderwerp, richting, waardeA, waardeB },
  };
}

/** Twee verschillende waarden op een vaste stap (bv. 100, 150, 200 gram). */
function tweeWaardenMetStap(voorwerp) {
  const stappen = Math.floor((voorwerp.max - voorwerp.min) / voorwerp.stap);
  const [i, j] = tweeUniekeGetallen(0, stappen);
  return [voorwerp.min + i * voorwerp.stap, voorwerp.min + j * voorwerp.stap];
}

function genereerVergelijkOpgave(categorie, voorwerp, richtingen, werkwoordVoor) {
  const [naamA, naamB] = tweeUniekeNamen();
  const [waardeA, waardeB] = tweeWaardenMetStap(voorwerp);
  const richting = kiesWillekeurig(richtingen);
  const opties = [
    { naam: `${voorwerp.onderwerp} van ${naamA}`, waarde: waardeA, eenheid: voorwerp.eenheid, kleur: voorwerp.kleur },
    { naam: `${voorwerp.onderwerp} van ${naamB}`, waarde: waardeB, eenheid: voorwerp.eenheid, kleur: voorwerp.kleur },
  ];
  const sterkste = richting === richtingen[0] ? Math.max(waardeA, waardeB) : Math.min(waardeA, waardeB);
  for (const optie of opties) optie.correct = optie.waarde === sterkste;
  return {
    categorie,
    vraagTekst: `${lidwoord(voorwerp.onderwerp, true)} ${voorwerp.onderwerp} van ${naamA} ${werkwoordVoor} ${waardeA} ${voorwerp.eenheid}. ${lidwoord(voorwerp.onderwerp, true)} ${voorwerp.onderwerp} van ${naamB} ${werkwoordVoor} ${waardeB} ${voorwerp.eenheid}. ${welk(voorwerp.onderwerp)} ${voorwerp.onderwerp} is ${richting}?`,
    richting,
    opties,
    schaalMax: voorwerp.max,
    meta: { voorwerp: voorwerp.onderwerp, richting, waardeA, waardeB },
  };
}

function genereerLengteOpgave() {
  return genereerVergelijkOpgave("lengte", kiesWillekeurig(LENGTE_VOORWERPEN), ["langer", "korter"], "is");
}

function genereerGewichtOpgave() {
  const voorwerp = kiesWillekeurig(GEWICHT_VOORWERPEN);
  return genereerVergelijkOpgave("gewicht", voorwerp, ["zwaarder", "lichter"], "weegt");
}

/** "A is korter dan B. B is ... dan A." Het kind kiest het tegenovergestelde woord. */
function genereerWoordenOpgave() {
  const paar = kiesWillekeurig(TEGENSTELLINGEN);
  const [naamA, naamB] = tweeUniekeNamen();
  const eerste = kiesWillekeurig(["a", "b"]);
  const gegeven = paar[eerste];
  const gevraagd = eerste === "a" ? paar.b : paar.a;
  let vraagTekst;
  if (paar.soort === "aantal") {
    const voorwerp = kiesWillekeurig(AANTAL_VOORWERPEN).naam;
    vraagTekst = `${naamA} heeft ${gegeven} ${voorwerp} dan ${naamB}. Dan heeft ${naamB} ... ${voorwerp} dan ${naamA}.`;
  } else {
    const ding = kiesWillekeurig(MENSEN_VOORWERP[paar.soort]);
    vraagTekst = `${lidwoord(ding, true)} ${ding} van ${naamA} is ${gegeven} dan ${lidwoord(ding)} ${ding} van ${naamB}. Dan is ${lidwoord(ding)} ${ding} van ${naamB} ... dan ${lidwoord(ding)} ${ding} van ${naamA}.`;
  }
  const woorden = schudArray([paar.a, paar.b]);
  const opties = woorden.map((w) => ({ naam: w, alleenTekst: true, correct: w === gevraagd }));
  return {
    categorie: "woorden",
    vraagTekst: `${vraagTekst} Welk woord past op de puntjes?`,
    richting: gegeven,
    opties,
    meta: { voorwerp: paar.soort, richting: gegeven, waardeA: paar.a, waardeB: paar.b },
  };
}

/** "Het touw is 40 cm. Het lint is langer. Welke lengte past bij het lint?" */
function genereerPastOpgave() {
  const soort = kiesWillekeurig(["aantal", "lengte", "gewicht"]);
  const [naamA, naamB] = tweeUniekeNamen();
  let vraag, eenheid, richting, referentie, goed, fout;
  if (soort === "aantal") {
    const voorwerp = kiesWillekeurig(AANTAL_VOORWERPEN).naam;
    referentie = randomGeheelGetal(4, 14);
    richting = kiesWillekeurig(["meer", "minder"]);
    const afstand = randomGeheelGetal(1, 3);
    goed = richting === "meer" ? referentie + afstand : referentie - afstand;
    fout = richting === "meer" ? referentie - afstand : referentie + afstand;
    eenheid = voorwerp;
    vraag = `${naamA} heeft ${referentie} ${voorwerp}. ${naamB} heeft ${richting} ${voorwerp} dan ${naamA}. Hoeveel ${voorwerp} kan ${naamB} hebben?`;
  } else {
    const voorwerp = soort === "lengte"
      ? kiesWillekeurig(LENGTE_VOORWERPEN.filter((v) => v.eenheid !== "meter"))
      : kiesWillekeurig(GEWICHT_VOORWERPEN);
    const stappen = Math.floor((voorwerp.max - voorwerp.min) / voorwerp.stap);
    const i = randomGeheelGetal(2, Math.max(2, stappen - 2));
    referentie = voorwerp.min + i * voorwerp.stap;
    const afstand = voorwerp.stap * randomGeheelGetal(1, 2);
    richting = kiesWillekeurig(soort === "lengte" ? ["langer", "korter"] : ["zwaarder", "lichter"]);
    const omhoog = richting === "langer" || richting === "zwaarder";
    goed = omhoog ? referentie + afstand : referentie - afstand;
    fout = omhoog ? referentie - afstand : referentie + afstand;
    eenheid = voorwerp.eenheid;
    const werkwoord = soort === "lengte" ? "is" : "weegt";
    const naam = voorwerp.onderwerp;
    vraag = `${lidwoord(naam, true)} ${naam} van ${naamA} ${werkwoord} ${referentie} ${eenheid}. ${lidwoord(naam, true)} ${naam} van ${naamB} is ${richting}. ${soort === "lengte" ? "Welke lengte" : "Welk gewicht"} kan ${lidwoord(naam)} ${naam} van ${naamB} hebben?`;
  }
  const opties = schudArray([
    { naam: `${goed} ${eenheid}`, alleenTekst: true, correct: true },
    { naam: `${fout} ${eenheid}`, alleenTekst: true, correct: false },
  ]);
  return {
    categorie: "past",
    vraagTekst: vraag,
    richting,
    opties,
    meta: { voorwerp: soort, richting, waardeA: referentie, waardeB: goed },
  };
}

const GENERATOREN = {
  aantal: genereerAantalOpgave,
  grootte: genereerGrootteOpgave,
  hoogte: genereerHoogteOpgave,
  lengte: genereerLengteOpgave,
  gewicht: genereerGewichtOpgave,
  woorden: genereerWoordenOpgave,
  past: genereerPastOpgave,
};

export const ALLE_CATEGORIEEN = ["aantal", "grootte", "hoogte", "lengte", "gewicht", "woorden", "past"];

/**
 * Genereert één opgave uit een van de gekozen categorieën.
 * @param {Object} instellingen - { categorieen: string[] }
 */
export function genereerOpgave(instellingen) {
  const categorieen = instellingen.categorieen && instellingen.categorieen.length > 0
    ? instellingen.categorieen
    : ALLE_CATEGORIEEN;
  const categorie = kiesWillekeurig(categorieen);
  return GENERATOREN[categorie]();
}

/** Unieke sleutel voor het voorkomen van identieke opgaven binnen één sessie. */
export function opgaveNaarSleutel(opgave) {
  return `${opgave.categorie}:${opgave.vraagTekst}`;
}
