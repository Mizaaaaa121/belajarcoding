/**
 * Generator SVG pixel art 24x24 untuk ekspresi maskot Kibo.
 * Ekspresi: 'jebit' | 'senyum' | 'ketawa' | 'penasaran'
 */

const EXPRESSION_FEATURES = {
  jebit: `
    <!-- Mata -->
    <rect x="8" y="11" width="2" height="2" fill="#1E1E1C"/>
    <rect x="14" y="11" width="2" height="2" fill="#1E1E1C"/>
    <!-- Bibir jebit dikit -->
    <rect x="10" y="14" width="4" height="1" fill="#1E1E1C"/>
    <rect x="11" y="15" width="2" height="1" fill="#D96B43"/>
  `,
  senyum: `
    <!-- Mata ramah -->
    <rect x="8" y="11" width="2" height="2" fill="#1E1E1C"/>
    <rect x="14" y="11" width="2" height="2" fill="#1E1E1C"/>
    <!-- Senyum hangat -->
    <rect x="9" y="14" width="1" height="1" fill="#1E1E1C"/>
    <rect x="10" y="15" width="4" height="1" fill="#1E1E1C"/>
    <rect x="14" y="14" width="1" height="1" fill="#1E1E1C"/>
  `,
  ketawa: `
    <!-- Mata merem ketawa (^^) -->
    <rect x="7" y="11" width="3" height="1" fill="#1E1E1C"/>
    <rect x="8" y="10" width="1" height="1" fill="#1E1E1C"/>
    <rect x="14" y="11" width="3" height="1" fill="#1E1E1C"/>
    <rect x="15" y="10" width="1" height="1" fill="#1E1E1C"/>
    <!-- Mulut ketawa -->
    <rect x="9" y="14" width="6" height="1" fill="#1E1E1C"/>
    <rect x="10" y="15" width="4" height="1" fill="#D96B43"/>
  `,
  penasaran: `
    <!-- Mata melotot dikit + alis naik -->
    <rect x="8" y="9" width="2" height="1" fill="#1E1E1C"/>
    <rect x="8" y="11" width="2" height="2" fill="#1E1E1C"/>
    <rect x="14" y="10" width="2" height="1" fill="#1E1E1C"/>
    <rect x="14" y="11" width="2" height="2" fill="#1E1E1C"/>
    <!-- Mulut 'o' kecil -->
    <rect x="11" y="14" width="2" height="2" fill="#1E1E1C"/>
    <rect x="11" y="15" width="2" height="1" fill="#D96B43"/>
  `,
};

export function getKiboSvg(expression = 'jebit', className = 'bsn-mascot-pixel h-10 w-10') {
  const features = EXPRESSION_FEATURES[expression] || EXPRESSION_FEATURES.jebit;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" shape-rendering="crispEdges" class="${className}" aria-hidden="true">
    <rect x="0" y="0" width="24" height="24" rx="4" fill="#FAF7F2"/>
    <!-- Rambut kibo -->
    <rect x="6" y="2" width="12" height="2" fill="#1E1E1C"/>
    <rect x="4" y="3" width="16" height="3" fill="#1E1E1C"/>
    <rect x="3" y="5" width="18" height="6" fill="#1E1E1C"/>
    <rect x="4" y="10" width="16" height="3" fill="#1E1E1C"/>
    <!-- Highlight rambut -->
    <rect x="7" y="4" width="2" height="1" fill="#5C5B57"/>
    <rect x="11" y="3" width="3" height="1" fill="#5C5B57"/>
    <rect x="15" y="5" width="2" height="1" fill="#5C5B57"/>
    <rect x="5" y="7" width="1" height="2" fill="#5C5B57"/>
    <!-- Wajah chubby -->
    <rect x="6" y="8" width="12" height="9" fill="#F2C6A0"/>
    <rect x="5" y="10" width="14" height="6" fill="#F2C6A0"/>
    <!-- Pipi chubby -->
    <rect x="6" y="13" width="2" height="2" fill="#E39B7D"/>
    <rect x="16" y="13" width="2" height="2" fill="#E39B7D"/>
    ${features}
    <!-- Outline dagu & bahu -->
    <rect x="6" y="17" width="12" height="1" fill="#1E1E1C"/>
    <rect x="4" y="18" width="16" height="5" fill="#1E1E1C"/>
    <rect x="5" y="19" width="14" height="4" fill="#3A6B5C"/>
    <rect x="10" y="19" width="4" height="1" fill="#FAF7F2"/>
  </svg>`;
}
