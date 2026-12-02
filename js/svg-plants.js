/**
 * Ilustraciones SVG botánicas para MIND GARDEN
 * 8 especies × 5 etapas de crecimiento (1: Semilla, 2: Brote, 3: Planta joven, 4: Planta madura, 5: Floración)
 */

export const STAGE_NAMES = {
  1: 'Semilla',
  2: 'Brote',
  3: 'Planta joven',
  4: 'Planta madura',
  5: 'Floración',
};

const SPECIES_PALETTES = {
  lavanda_serena: { leaf: '#557A46', leafDark: '#304B35', accent: '#8A6FA8', accentLight: '#B79FD1' },
  helecho_bosque: { leaf: '#4C7A4D', leafDark: '#2D4D32', accent: '#7DB06E', accentLight: '#B4D6A6' },
  suculenta_terracota: { leaf: '#5F8B6C', leafDark: '#395C46', accent: '#C97B55', accentLight: '#E9AA8A' },
  romero_estudio: { leaf: '#5B7C54', leafDark: '#365032', accent: '#7E9BC4', accentLight: '#B6CAE6' },
  girasol_constante: { leaf: '#557A46', leafDark: '#304B35', accent: '#E8C979', accentLight: '#D99B3C' },
  bambu_sabio: { leaf: '#618C4A', leafDark: '#385729', accent: '#8FB56B', accentLight: '#C6DFA9' },
  orquidea_nocturna: { leaf: '#4D7350', leafDark: '#2E4730', accent: '#B86B86', accentLight: '#E7AFC2' },
  loto_calma: { leaf: '#4E7D67', leafDark: '#2C5142', accent: '#E6B7B0', accentLight: '#F8DFDC' },
};

export function renderPlantSVG(speciesId = 'lavanda_serena', stage = 5, size = 120) {
  const palette = SPECIES_PALETTES[speciesId] || SPECIES_PALETTES.lavanda_serena;
  const clampedStage = Math.max(1, Math.min(5, Number(stage) || 1));

  // Terracotta pot base shared across all stages
  const potSvg = `
    <ellipse cx="60" cy="108" rx="30" ry="5.5" fill="rgba(44,53,43,0.10)" />
    <path d="M38 82 L82 82 L75 106 C74.5 108 72 109 60 109 C48 109 45.5 108 45 106 Z" fill="#C97B55" />
    <path d="M35 76 C35 74 37 73 39 73 L81 73 C83 73 85 74 85 76 L84 82 L36 82 Z" fill="#D88D68" />
    <ellipse cx="60" cy="76" rx="22" ry="3.5" fill="#6F513D" />
  `;

  let foliageSvg = '';

  if (clampedStage === 1) {
    // Stage 1: Semilla
    foliageSvg = `
      <path d="M52 76 Q60 70 68 76" fill="#5D4130" />
      <ellipse cx="60" cy="71" rx="6" ry="4.5" transform="rotate(-14 60 71)" fill="#A8764D" stroke="#6E4A2E" stroke-width="1.2" />
      <path d="M59 67 Q61 63 64 62" stroke="${palette.leaf}" stroke-width="2" stroke-linecap="round" fill="none" />
    `;
  } else if (clampedStage === 2) {
    // Stage 2: Brote
    foliageSvg = `
      <path d="M60 75 Q60 60 60 53" stroke="${palette.leafDark}" stroke-width="2.6" stroke-linecap="round" fill="none" />
      <path d="M60 60 C53 56 49 51 51 47 C55 47 59 52 60 60Z" fill="${palette.leaf}" />
      <path d="M60 58 C67 54 71 49 69 45 C65 45 61 50 60 58Z" fill="${palette.leafDark}" />
    `;
  } else if (clampedStage === 3) {
    // Stage 3: Planta joven
    foliageSvg = `
      <path d="M60 75 Q59 55 60 40" stroke="${palette.leafDark}" stroke-width="3" stroke-linecap="round" fill="none" />
      <path d="M60 64 C50 60 43 52 46 47 C52 47 58 55 60 64Z" fill="${palette.leaf}" />
      <path d="M60 61 C70 57 77 49 74 44 C68 44 62 52 60 61Z" fill="${palette.leafDark}" />
      <path d="M60 49 C53 43 51 35 55 32 C60 35 61 42 60 49Z" fill="${palette.leaf}" />
      <path d="M60 47 C67 41 69 33 65 30 C60 33 59 40 60 47Z" fill="${palette.leafDark}" />
    `;
  } else if (clampedStage === 4) {
    // Stage 4: Planta madura
    foliageSvg = `
      <path d="M60 75 Q58 50 60 28" stroke="${palette.leafDark}" stroke-width="3.2" stroke-linecap="round" fill="none" />
      <path d="M58 75 Q48 58 43 44" stroke="${palette.leafDark}" stroke-width="2.4" stroke-linecap="round" fill="none" />
      <path d="M62 75 Q72 58 77 44" stroke="${palette.leafDark}" stroke-width="2.4" stroke-linecap="round" fill="none" />
      <path d="M60 64 C47 61 38 51 41 44 C49 44 57 54 60 64Z" fill="${palette.leaf}" />
      <path d="M60 62 C73 59 82 49 79 42 C71 42 63 52 60 62Z" fill="${palette.leafDark}" />
      <path d="M59 48 C48 43 43 32 48 27 C55 29 59 38 59 48Z" fill="${palette.leaf}" />
      <path d="M61 46 C72 41 77 30 72 25 C65 27 61 36 61 46Z" fill="${palette.leafDark}" />
      <path d="M60 35 C55 26 57 18 60 16 C63 18 65 26 60 35Z" fill="${palette.leaf}" />
    `;
  } else {
    // Stage 5: Floración (distinct floral crown per species)
    const baseLeaves = `
      <path d="M60 75 Q59 52 60 26" stroke="${palette.leafDark}" stroke-width="3.2" stroke-linecap="round" fill="none" />
      <path d="M57 75 Q46 58 41 43" stroke="${palette.leafDark}" stroke-width="2.4" stroke-linecap="round" fill="none" />
      <path d="M63 75 Q74 58 79 43" stroke="${palette.leafDark}" stroke-width="2.4" stroke-linecap="round" fill="none" />
      <path d="M60 66 C46 63 36 53 40 46 C48 46 56 56 60 66Z" fill="${palette.leaf}" />
      <path d="M60 64 C74 61 84 51 80 44 C72 44 64 54 60 64Z" fill="${palette.leafDark}" />
      <path d="M59 50 C48 45 43 35 48 30 C55 32 59 40 59 50Z" fill="${palette.leaf}" />
      <path d="M61 48 C72 43 77 33 72 28 C65 30 61 38 61 48Z" fill="${palette.leafDark}" />
    `;

    let bloom = '';
    if (speciesId === 'girasol_constante') {
      bloom = `
        <g transform="translate(60,26)">
          ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
            .map(
              (deg) =>
                `<ellipse cx="0" cy="-12" rx="3.4" ry="7.5" transform="rotate(${deg})" fill="${palette.accent}" />`
            )
            .join('')}
          <circle cx="0" cy="0" r="7.5" fill="#6F4C30" />
          <circle cx="-2" cy="-2" r="2" fill="#8C6444" />
        </g>
      `;
    } else if (speciesId === 'lavanda_serena' || speciesId === 'romero_estudio') {
      bloom = `
        <g fill="${palette.accent}">
          <ellipse cx="60" cy="18" rx="4.5" ry="6" />
          <ellipse cx="55" cy="24" rx="4" ry="4.5" fill="${palette.accentLight}" />
          <ellipse cx="65" cy="24" rx="4" ry="4.5" />
          <ellipse cx="56" cy="31" rx="3.8" ry="4" />
          <ellipse cx="64" cy="31" rx="3.8" ry="4" fill="${palette.accentLight}" />
          <circle cx="41" cy="39" r="4" fill="${palette.accentLight}" />
          <circle cx="79" cy="39" r="4" />
        </g>
      `;
    } else if (speciesId === 'bambu_sabio') {
      bloom = `
        <rect x="57" y="20" width="6" height="54" rx="2" fill="${palette.leaf}" />
        <line x1="56" y1="36" x2="64" y2="36" stroke="${palette.leafDark}" stroke-width="1.6" />
        <line x1="56" y1="54" x2="64" y2="54" stroke="${palette.leafDark}" stroke-width="1.6" />
        <path d="M60 22 C50 14 42 15 41 21 C47 25 54 24 60 22Z" fill="${palette.accent}" />
        <path d="M60 22 C70 14 78 15 79 21 C73 25 66 24 60 22Z" fill="${palette.accentLight}" />
        <circle cx="60" cy="16" r="4" fill="#E8C979" />
      `;
    } else if (speciesId === 'suculenta_terracota') {
      bloom = `
        <g transform="translate(60,52)">
          <path d="M0 14 C-14 8 -18 -4 -10 -12 C-3 -8 0 4 0 14Z" fill="${palette.leaf}" />
          <path d="M0 14 C14 8 18 -4 10 -12 C3 -8 0 4 0 14Z" fill="${palette.leafDark}" />
          <path d="M0 10 C-8 -2 -6 -16 0 -22 C6 -16 8 -2 0 10Z" fill="${palette.leaf}" />
          <circle cx="0" cy="-25" r="5" fill="${palette.accent}" />
          <circle cx="-5" cy="-21" r="3.2" fill="${palette.accentLight}" />
          <circle cx="5" cy="-21" r="3.2" fill="${palette.accentLight}" />
        </g>
      `;
    } else {
      // Orquídea, Loto, Helecho floración
      bloom = `
        <g transform="translate(60,26)">
          <path d="M0 2 C-12 -4 -14 -16 -4 -18 C2 -14 2 -4 0 2Z" fill="${palette.accentLight}" />
          <path d="M0 2 C12 -4 14 -16 4 -18 C-2 -14 -2 -4 0 2Z" fill="${palette.accent}" />
          <path d="M0 4 C-7 -6 -5 -19 0 -22 C5 -19 7 -6 0 4Z" fill="${palette.accentLight}" />
          <circle cx="0" cy="-4" r="4.2" fill="#E8C979" />
          <circle cx="-18" cy="16" r="4.2" fill="${palette.accent}" />
          <circle cx="18" cy="16" r="4.2" fill="${palette.accentLight}" />
        </g>
      `;
    }

    foliageSvg = baseLeaves + bloom;
  }

  return `
    <svg viewBox="0 0 120 116" width="${size}" height="${Math.round((size * 116) / 120)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Planta en etapa ${STAGE_NAMES[clampedStage]}">
      ${foliageSvg}
      ${potSvg}
    </svg>
  `;
}

export function renderEmptyGardenSVG() {
  return `
    <svg viewBox="0 0 220 120" width="200" height="109" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="110" cy="104" rx="88" ry="10" fill="#DCE8D2" />
      <path d="M74 96 L96 96 L92 106 L78 106 Z" fill="#C97B55" opacity="0.45" />
      <path d="M126 96 L148 96 L144 106 L130 106 Z" fill="#C97B55" opacity="0.45" />
      <path d="M110 92 V60" stroke="#557A46" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 4" />
      <circle cx="110" cy="52" r="14" fill="#FFFFFF" stroke="#557A46" stroke-width="2" />
      <path d="M104 52 H116 M110 46 V58" stroke="#557A46" stroke-width="2.2" stroke-linecap="round" />
    </svg>
  `;
}
