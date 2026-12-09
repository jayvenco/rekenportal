// exercises/meerminder/illustraties.js
// -----------------------------------------------------------------------------
// Zelfgetekende SVG-illustraties bij de "Meer of minder?"-opgaven: een grid
// van bolletjes voor de "aantal"-categorie, en een geschaalde staaf (met een
// klein bolletje erboven) voor de "grootte"- en "hoogte"-categorie. Geen
// externe afbeeldingen of libraries.
// -----------------------------------------------------------------------------

/** Rij(en) bolletjes die het aantal voorstellen (max 12, in rijen van 4). */
export function bouwAantalIllustratie(aantal, kleur) {
  const perRij = 4;
  const rijen = Math.ceil(aantal / perRij);
  const cirkels = [];
  for (let i = 0; i < aantal; i += 1) {
    const rij = Math.floor(i / perRij);
    const kolom = i % perRij;
    const itemsInRij = Math.min(perRij, aantal - rij * perRij);
    const rijBreedte = itemsInRij * 22;
    const startX = (perRij * 22 - rijBreedte) / 2 + 11;
    const cx = startX + kolom * 22;
    const cy = 14 + rij * 22;
    cirkels.push(`<circle cx="${cx}" cy="${cy}" r="8" fill="${kleur}" stroke="rgba(0,0,0,0.15)" stroke-width="1" />`);
  }
  const hoogte = 14 + rijen * 22;
  return `
    <svg viewBox="0 0 88 ${hoogte}" width="100%" height="${Math.max(60, hoogte)}" aria-hidden="true">
      ${cirkels.join("")}
    </svg>
  `;
}

/**
 * Verticale staaf, geschaald t.o.v. schaalMax, met een klein bolletje erboven.
 * Gebruikt voor zowel "grootte" (toren/boom/doos) als "hoogte" (vlieger/ballon/drone).
 */
export function bouwStaafIllustratie(waarde, schaalMax, kleur) {
  const maxHoogte = 80;
  const staafHoogte = Math.max(6, Math.round((waarde / schaalMax) * maxHoogte));
  const grondY = 96;
  const staafY = grondY - staafHoogte;
  const bolY = staafY - 6;

  return `
    <svg viewBox="0 0 60 104" width="100%" height="120" aria-hidden="true">
      <line x1="4" y1="${grondY}" x2="56" y2="${grondY}" stroke="#c9d3e0" stroke-width="3" stroke-linecap="round" />
      <rect x="20" y="${staafY}" width="20" height="${staafHoogte}" rx="4" fill="${kleur}" opacity="0.85" />
      <circle cx="30" cy="${bolY}" r="7" fill="${kleur}" stroke="rgba(0,0,0,0.15)" stroke-width="1" />
    </svg>
  `;
}

/** Horizontale balk (liniaal-stijl) voor "langer / korter". */
export function bouwLengteIllustratie(waarde, schaalMax, kleur) {
  const maxBreedte = 104;
  const breedte = Math.max(8, Math.round((waarde / schaalMax) * maxBreedte));
  return `
    <svg viewBox="0 0 120 44" width="100%" height="70" aria-hidden="true">
      <rect x="8" y="14" width="${breedte}" height="16" rx="4" fill="${kleur}" opacity="0.85" />
      <line x1="8" y1="8" x2="8" y2="36" stroke="#5b6472" stroke-width="2" stroke-linecap="round" />
      <line x1="${8 + breedte}" y1="8" x2="${8 + breedte}" y2="36" stroke="#5b6472" stroke-width="2" stroke-linecap="round" />
    </svg>
  `;
}

/** Gewicht: een blokje dat groter wordt naarmate het zwaarder is, met een zwaarte-kenmerk. */
export function bouwGewichtIllustratie(waarde, schaalMax, kleur) {
  const verhouding = Math.max(0.25, Math.min(1, waarde / schaalMax));
  const zijde = Math.round(28 + verhouding * 52);
  const x = 30 - zijde / 2;
  const y = 92 - zijde;
  return `
    <svg viewBox="0 0 60 104" width="100%" height="125" aria-hidden="true">
      <polygon points="22,96 38,96 30,84" fill="#c9d3e0" />
      <rect x="${x}" y="${y}" width="${zijde}" height="${zijde}" rx="6" fill="${kleur}" opacity="0.88" stroke="rgba(0,0,0,0.18)" stroke-width="1.5" />
      <text x="30" y="${y + zijde / 2 + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">kg</text>
    </svg>
  `;
}
