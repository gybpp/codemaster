// Illustrations vectorielles générées en pur SVG (aucune ressource externe requise).
// Pour ajouter une image à une question : donnez-lui un champ `image: 'ma-cle'`
// puis ajoutez une entrée correspondante ci-dessous.

const ICONS = {
  stop: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <polygon points="60,10 140,10 190,60 190,140 140,190 60,190 10,140 10,60"
        fill="#d81e2c" stroke="#ffffff" stroke-width="6"/>
      <text x="100" y="118" font-family="Outfit, sans-serif" font-size="46" font-weight="900"
        fill="#ffffff" text-anchor="middle" letter-spacing="2">STOP</text>
    </svg>`,

  yield: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <polygon points="100,15 190,180 10,180" fill="#ffffff" stroke="#d81e2c" stroke-width="14"/>
    </svg>`,

  danger: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <polygon points="100,15 190,180 10,180" fill="#fff6e0" stroke="#d81e2c" stroke-width="12"/>
      <text x="100" y="150" font-family="Outfit, sans-serif" font-size="90" font-weight="900"
        fill="#1a1a1a" text-anchor="middle">!</text>
    </svg>`,

  'pedestrian-crossing': `
    <svg viewBox="0 0 220 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="220" height="200" fill="#141a30"/>
      <rect x="0" y="70" width="220" height="60" fill="#2a3358"/>
      <g fill="#ffffff" opacity="0.9">
        <rect x="10" y="75" width="16" height="50"/>
        <rect x="40" y="75" width="16" height="50"/>
        <rect x="70" y="75" width="16" height="50"/>
        <rect x="100" y="75" width="16" height="50"/>
        <rect x="130" y="75" width="16" height="50"/>
        <rect x="160" y="75" width="16" height="50"/>
        <rect x="190" y="75" width="16" height="50"/>
      </g>
      <g transform="translate(105,45)">
        <circle cx="0" cy="0" r="9" fill="#ffc857"/>
        <rect x="-7" y="10" width="14" height="24" rx="4" fill="#ffc857"/>
        <rect x="-9" y="34" width="7" height="20" rx="3" fill="#ffc857"/>
        <rect x="2" y="34" width="7" height="20" rx="3" fill="#ffc857"/>
      </g>
      <g transform="translate(40,150)">
        <rect x="-22" y="-14" width="60" height="28" rx="6" fill="#6c5cff"/>
        <circle cx="-14" cy="16" r="8" fill="#111"/>
        <circle cx="24" cy="16" r="8" fill="#111"/>
      </g>
    </svg>`,

  'crossroad-priority': `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="220" height="220" fill="#141a30"/>
      <rect x="90" y="0" width="40" height="220" fill="#2a3358"/>
      <rect x="0" y="90" width="220" height="40" fill="#2a3358"/>
      <g stroke="#4b5488" stroke-width="2" stroke-dasharray="6 6">
        <line x1="110" y1="0" x2="110" y2="220"/>
        <line x1="0" y1="110" x2="220" y2="110"/>
      </g>
      <!-- vehicule bleu (vous), venant du bas, allant vers le haut -->
      <g transform="translate(110,175) rotate(0)">
        <rect x="-14" y="-24" width="28" height="46" rx="6" fill="#4d7cff"/>
        <rect x="-10" y="-16" width="20" height="14" rx="3" fill="#bcd0ff"/>
      </g>
      <!-- vehicule rouge, venant de la droite -->
      <g transform="translate(175,110) rotate(90)">
        <rect x="-14" y="-24" width="28" height="46" rx="6" fill="#ff4f6d"/>
        <rect x="-10" y="-16" width="20" height="14" rx="3" fill="#ffd0d8"/>
      </g>
    </svg>`,

  roundabout: `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="220" height="220" fill="#141a30"/>
      <rect x="90" y="0" width="40" height="90" fill="#2a3358"/>
      <rect x="90" y="130" width="40" height="90" fill="#2a3358"/>
      <rect x="0" y="90" width="90" height="40" fill="#2a3358"/>
      <rect x="130" y="90" width="90" height="40" fill="#2a3358"/>
      <circle cx="110" cy="110" r="48" fill="#2a3358" stroke="#4b5488" stroke-width="2" stroke-dasharray="5 5"/>
      <circle cx="110" cy="110" r="24" fill="#22314f"/>
      <!-- vehicule orange deja dans l'anneau -->
      <g transform="translate(110,62) rotate(90)">
        <rect x="-13" y="-22" width="26" height="42" rx="6" fill="#ffb545"/>
        <rect x="-9" y="-14" width="18" height="12" rx="3" fill="#fff0d6"/>
      </g>
      <!-- vehicule bleu (vous) en attente -->
      <g transform="translate(30,110)">
        <rect x="-14" y="-24" width="28" height="46" rx="6" fill="#4d7cff"/>
        <rect x="-10" y="-16" width="20" height="14" rx="3" fill="#bcd0ff"/>
      </g>
    </svg>`,

  speed50: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="92" fill="#ffffff" stroke="#d81e2c" stroke-width="14"/>
      <text x="100" y="128" font-family="Outfit, sans-serif" font-size="72" font-weight="800"
        fill="#1a1a1a" text-anchor="middle">50</text>
    </svg>`
};

export function getSVG(key) {
  return ICONS[key] || '';
}
