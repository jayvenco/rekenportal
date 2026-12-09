// Test voor de opgaven van "Meer of minder?" — node js/exercises/meerminder/test/test.mjs
import assert from "node:assert/strict";
import { genereerOpgave, opgaveNaarSleutel, ALLE_CATEGORIEEN } from "../opgaven.js";

const TEGEN = { meer: "minder", minder: "meer", langer: "korter", korter: "langer", zwaarder: "lichter", lichter: "zwaarder", groter: "kleiner", kleiner: "groter", hoger: "lager", lager: "hoger" };
let aantal = 0;
for (const cat of ALLE_CATEGORIEEN) {
  for (let i = 0; i < 1500; i++) {
    const o = genereerOpgave({ categorieen: [cat] });
    aantal++;
    assert.equal(o.categorie, cat);
    assert.equal(o.opties.length, 2, `${cat}: twee opties`);
    assert.equal(o.opties.filter((x) => x.correct).length, 1, `${cat}: precies één goed: ${o.vraagTekst}`);
    assert.ok(opgaveNaarSleutel(o).length > 5);
    assert.ok(!/undefined|NaN/.test(o.vraagTekst), o.vraagTekst);
    if (["aantal", "grootte", "hoogte", "lengte", "gewicht"].includes(cat)) {
      const [a, b] = o.opties;
      assert.notEqual(a.waarde, b.waarde, "waarden verschillen");
      const hoogGoed = ["meer", "groter", "hoger", "langer", "zwaarder"].includes(o.richting);
      const winnaar = a.waarde > b.waarde ? a : b;
      const verliezer = winnaar === a ? b : a;
      assert.ok((hoogGoed ? winnaar : verliezer).correct, `${cat}: ${o.vraagTekst}`);
    }
    if (cat === "woorden") {
      const goed = o.opties.find((x) => x.correct).naam;
      assert.equal(goed, TEGEN[o.richting], o.vraagTekst);
    }
    if (cat === "past") {
      const goed = parseInt(o.opties.find((x) => x.correct).naam, 10);
      const fout = parseInt(o.opties.find((x) => !x.correct).naam, 10);
      const ref = o.meta.waardeA;
      assert.ok(goed > 0 && fout > 0, o.vraagTekst);
      const omhoog = ["meer", "langer", "zwaarder"].includes(o.richting);
      assert.ok(omhoog ? goed > ref && fout < ref : goed < ref && fout > ref, o.vraagTekst);
    }
  }
}
// Standaard (geen keuze) gebruikt alle soorten.
const gezien = new Set();
for (let i = 0; i < 500; i++) gezien.add(genereerOpgave({}).categorie);
assert.equal(gezien.size, ALLE_CATEGORIEEN.length);
console.log(`meerminder: ${aantal} opgaven gecontroleerd, alle tests geslaagd`);
