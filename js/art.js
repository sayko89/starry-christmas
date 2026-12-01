// Hand-drawn pieces of the post box, as SVG: envelopes with wax seals, illustrated stamps and
// postmarks, the pillar box, a gift box and a snow globe. Colours that change with the box's "world"
// come from CSS variables (--seal, --seal-hi, --seal-lo, --ribbon, --wrap, --wrap-hi, --wrap-lo).

const NS = 'http://www.w3.org/2000/svg';

/** Shared gradients and masks, put into the page once so hundreds of envelopes can reuse them. */
export function ensureDefs() {
  if (typeof document === 'undefined' || document.getElementById('art-defs')) return;
  const svg = document.createElementNS(NS, 'svg');
  svg.id = 'art-defs';
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.style.position = 'absolute';
  const holes = [];
  for (let x = 2; x <= 38; x += 4) holes.push(`<circle cx="${x}" cy="0" r="1.5"/><circle cx="${x}" cy="50" r="1.5"/>`);
  for (let y = 2; y <= 48; y += 4) holes.push(`<circle cx="0" cy="${y}" r="1.5"/><circle cx="40" cy="${y}" r="1.5"/>`);
  svg.innerHTML = `
    <defs>
      <radialGradient id="g-wax" cx="38%" cy="32%" r="75%">
        <stop offset="0" style="stop-color:var(--seal-hi, #e8475d)"/>
        <stop offset=".55" style="stop-color:var(--seal, #b3122b)"/>
        <stop offset="1" style="stop-color:var(--seal-lo, #6e0716)"/>
      </radialGradient>
      <radialGradient id="g-wax-in" cx="60%" cy="65%" r="70%">
        <stop offset="0" style="stop-color:var(--seal-hi, #e8475d)" stop-opacity=".5"/>
        <stop offset="1" style="stop-color:var(--seal-lo, #6e0716)" stop-opacity="0"/>
      </radialGradient>
      <mask id="m-perf" maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="50">
        <rect width="40" height="50" fill="#fff"/><g fill="#000">${holes.join('')}</g>
      </mask>
      <path id="p-mark" d="M7,20 a13,13 0 1,1 26,0 a13,13 0 1,1 -26,0"/>
      <linearGradient id="g-gold" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff1bf"/><stop offset=".45" stop-color="#e2b75c"/><stop offset=".7" stop-color="#b8862f"/><stop offset="1" stop-color="#f3d78c"/>
      </linearGradient>
      <linearGradient id="g-box" x1="0" x2="1">
        <stop offset="0" stop-color="#6d0614"/><stop offset=".22" stop-color="#b80f2b"/><stop offset=".42" stop-color="#d8213c"/>
        <stop offset=".62" stop-color="#b30e29"/><stop offset="1" stop-color="#5c0511"/>
      </linearGradient>
      <linearGradient id="g-box-v" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/>
      </linearGradient>
      <linearGradient id="g-snow" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6e2f2"/>
      </linearGradient>
      <linearGradient id="g-wrap" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" style="stop-color:var(--wrap-hi, #d42a43)"/><stop offset=".55" style="stop-color:var(--wrap, #a50d26)"/><stop offset="1" style="stop-color:var(--wrap-lo, #5f0613)"/>
      </linearGradient>
      <linearGradient id="g-ribbon" x1="0" x2="1">
        <stop offset="0" stop-color="#9a6a1f"/><stop offset=".3" stop-color="#f7dc8e"/><stop offset=".5" stop-color="#fff3c9"/><stop offset=".72" stop-color="#d9aa4c"/><stop offset="1" stop-color="#8f6119"/>
      </linearGradient>
      <linearGradient id="g-ribbon-h" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#9a6a1f"/><stop offset=".3" stop-color="#f7dc8e"/><stop offset=".5" stop-color="#fff3c9"/><stop offset=".72" stop-color="#d9aa4c"/><stop offset="1" stop-color="#8f6119"/>
      </linearGradient>
      <radialGradient id="g-glass" cx="40%" cy="35%" r="70%">
        <stop offset="0" stop-color="#2a4a7c"/><stop offset=".7" stop-color="#11264a"/><stop offset="1" stop-color="#0a1830"/>
      </radialGradient>
      <linearGradient id="g-wood" x1="0" x2="1">
        <stop offset="0" stop-color="#3b2211"/><stop offset=".3" stop-color="#7a4a26"/><stop offset=".5" stop-color="#9a6234"/><stop offset=".75" stop-color="#6b3e1d"/><stop offset="1" stop-color="#2e1a0c"/>
      </linearGradient>
      <radialGradient id="g-window" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#ffc861"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="c-globe"><circle cx="100" cy="96" r="80"/></clipPath>
    </defs>`;
  document.body.prepend(svg);
}

// --- little illustrations for the stamps -----------------------------------------------------------------

const leaf = (x, y, r, flip) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${flip ? -1 : 1} 1)"
  d="M0 0 C3 -2 5 -1 6 -4 C7 -1 9 0 11 -1 C10 2 12 3 14 3 C11 4 11 6 12 8 C9 7 7 8 6 10 C5 7 3 6 0 7 C2 5 1 2 0 0Z" fill="#2f7d4a" stroke="#1d5532" stroke-width=".5"/>`;
const berries = (x, y) => `<g fill="#d3203a" stroke="#7d0a18" stroke-width=".4"><circle cx="${x}" cy="${y}" r="2"/><circle cx="${x + 3.4}" cy="${y + 1.2}" r="2"/><circle cx="${x + 1.4}" cy="${y + 3.4}" r="2"/></g><circle cx="${x - .6}" cy="${y - .6}" r=".6" fill="#fff" opacity=".8"/>`;

const MOTIFS = [
  // holly
  { bg: '#1f5a3a', art: `<g transform="translate(20 25) scale(1.25)">${leaf(0, 0, 195)}${leaf(0, 0, -15, true)}${leaf(0, 0, 95)}${berries(-1.8, -2)}</g>` },
  // fir tree with a star
  { bg: '#173a63', art: `<path d="M20 9 l9 12 h-5 l7 9 h-6 l6 8 H9 l6-8 H9 l7-9 h-5z" fill="#2f7d4a" stroke="#1d5532" stroke-width=".6"/>
      <rect x="18.4" y="38" width="3.2" height="5" fill="#6b3e1d"/>
      <path d="M20 4.5 l1.4 3 3.2.3-2.4 2.1.8 3.2-3-1.8-3 1.8.8-3.2-2.4-2.1 3.2-.3z" fill="#f3d27a"/>
      <g fill="#e8475d"><circle cx="16" cy="24" r="1.1"/><circle cx="24" cy="31" r="1.1"/></g><g fill="#f3d27a"><circle cx="23" cy="20" r="1"/><circle cx="15" cy="34" r="1"/></g>` },
  // bauble
  { bg: '#7d0a1e', art: `<path d="M20 6 v6" stroke="#e2b75c" stroke-width="1"/><rect x="16.5" y="11" width="7" height="4" rx="1" fill="url(#g-gold)"/>
      <circle cx="20" cy="27" r="12" fill="#c9a24a"/><circle cx="20" cy="27" r="12" fill="#1f5a3a" opacity=".85"/>
      <path d="M8.5 24 q11.5 5 23 0 M8.5 30 q11.5 5 23 0" stroke="#f3d27a" stroke-width="1.2" fill="none"/>
      <ellipse cx="15.5" cy="21.5" rx="3" ry="4.5" fill="#fff" opacity=".35" transform="rotate(30 15.5 21.5)"/>` },
  // candle
  { bg: '#173a63', art: `<ellipse cx="20" cy="13" rx="6" ry="8" fill="#ffcf6b" opacity=".25"/>
      <path d="M20 7 q4 5 0 9 q-4 -4 0 -9z" fill="#ffd36e"/><path d="M20 10 q1.8 3 0 5 q-1.8 -2 0 -5z" fill="#fff6d6"/>
      <rect x="15.5" y="17" width="9" height="20" rx="1.2" fill="#f4ead2"/><path d="M15.5 19 q3 2 4 6 q1 -3 5 -5" fill="#fbf6ea"/>
      ${leaf(5, 38, -10)}${leaf(35, 38, 190, true)}${berries(18, 37)}` },
  // bell
  { bg: '#1f5a3a', art: `<path d="M20 9 c-7 0 -9 7 -9 13 c0 5 -3 7 -4 9 h26 c-1 -2 -4 -4 -4 -9 c0 -6 -2 -13 -9 -13z" fill="url(#g-gold)" stroke="#8f6119" stroke-width=".6"/>
      <circle cx="20" cy="33.5" r="2.6" fill="#b8862f"/><path d="M14 9 q6 -4 12 0 q-6 3 -12 0z" fill="#d3203a"/>
      <path d="M17 9 l-4 6 M23 9 l4 6" stroke="#d3203a" stroke-width="1.6" stroke-linecap="round"/>` },
  // star
  { bg: '#0f2747', art: `<g stroke="#f3d27a" stroke-width=".6" opacity=".6"><path d="M20 6 v34 M5 23 h30 M9 12 l22 22 M31 12 l-22 22"/></g>
      <path d="M20 9 l3.6 8.2 8.9.8-6.7 5.9 2 8.7L20 28 12.2 32.6l2-8.7-6.7-5.9 8.9-.8z" fill="url(#g-gold)" stroke="#8f6119" stroke-width=".5"/>
      <g fill="#fff"><circle cx="8" cy="9" r=".7"/><circle cx="33" cy="38" r=".7"/><circle cx="31" cy="8" r=".5"/><circle cx="9" cy="37" r=".5"/></g>` },
  // cottage in the snow
  { bg: '#173a63', art: `<g fill="#fff"><circle cx="7" cy="9" r=".8"/><circle cx="30" cy="7" r=".7"/><circle cx="34" cy="16" r=".6"/><circle cx="12" cy="15" r=".6"/></g>
      <path d="M2 40 q18 -6 36 0 v6 H2z" fill="#eef3fb"/>
      <rect x="10" y="24" width="20" height="15" fill="#7a2a1f"/><path d="M7 25 L20 13 L33 25z" fill="#eef3fb" stroke="#c9d6e8" stroke-width=".5"/>
      <rect x="13" y="28" width="5" height="5" fill="#ffc861"/><rect x="22.5" y="29" width="4.5" height="10" fill="#3b1a12"/>
      <rect x="25" y="14" width="3" height="7" fill="#5a2018"/><circle cx="15.5" cy="30.5" r="5" fill="url(#g-window)" opacity=".6"/>` },
  // snowflake
  { bg: '#24507f', art: `<g stroke="#f2f7ff" stroke-width="1.4" stroke-linecap="round" fill="none" transform="translate(20 24)">
      ${[0, 60, 120].map((a) => `<g transform="rotate(${a})"><path d="M0 -13 V13 M0 -8 l-3.5 -3.5 M0 -8 l3.5 -3.5 M0 8 l-3.5 3.5 M0 8 l3.5 3.5"/></g>`).join('')}</g>
      <circle cx="20" cy="24" r="2.2" fill="#f2f7ff"/>` },
];

/** A perforated postage stamp with a small Christmas illustration (one of eight, by day). */
export function stampSVG(day) {
  const m = MOTIFS[(day - 1) % MOTIFS.length];
  return `<svg class="stamp" viewBox="0 0 40 50" aria-hidden="true">
    <g mask="url(#m-perf)"><rect width="40" height="50" fill="#fbf6ea"/></g>
    <rect x="3.5" y="3.5" width="33" height="43" fill="${m.bg}"/>
    <g transform="translate(0 0)">${m.art}</g>
    <rect x="3.5" y="3.5" width="33" height="43" fill="none" stroke="#fbf6ea" stroke-width=".6" opacity=".5"/>
  </svg>`;
}

/** A round postmark with the date in the middle and cancellation waves trailing off to the left. */
export function postmarkSVG(day, text) {
  return `<svg class="postmark" viewBox="-36 0 76 40" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="1.1">
      <circle cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="10.5" stroke-width=".7"/>
      <path d="M-34 13 q4 -3 8 0 t8 0 t8 0 t7 0 M-34 20 q4 -3 8 0 t8 0 t8 0 t5 0 M-34 27 q4 -3 8 0 t8 0 t8 0 t7 0"/>
    </g>
    <text font-family="Inter, sans-serif" font-size="4.6" font-weight="700" letter-spacing=".6" fill="currentColor">
      <textPath href="#p-mark" startOffset="2">${text}</textPath></text>
    <text x="20" y="20" text-anchor="middle" font-family="Playfair Display, serif" font-size="8" font-weight="700" fill="currentColor">${day}</text>
    <text x="20" y="26" text-anchor="middle" font-family="Inter, sans-serif" font-size="3.6" font-weight="700" letter-spacing=".5" fill="currentColor">XII</text>
  </svg>`;
}

/** A wax seal: an uneven pool of wax, a pressed ring and the day's number. */
export function sealSVG(day) {
  const pts = [];
  const n = 18;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 21 + Math.sin(i * 2.7 + day) * 1.3 + Math.cos(i * 1.3 + day * 0.7) * 1.1;
    pts.push([25 + r * Math.cos(a), 25 + r * Math.sin(a)]);
  }
  const path = pts.map((p, i) => {
    const q = pts[(i + 1) % n];
    const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    return `${i ? '' : `M${((pts[n - 1][0] + p[0]) / 2).toFixed(1)},${((pts[n - 1][1] + p[1]) / 2).toFixed(1)} `}Q${p[0].toFixed(1)},${p[1].toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`;
  }).join(' ');
  return `<svg class="seal" viewBox="0 0 50 50" aria-hidden="true">
    <path d="${path}" fill="url(#g-wax)"/>
    <circle cx="25" cy="25" r="15" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.6"/>
    <circle cx="25.6" cy="25.6" r="15" fill="none" stroke="rgba(255,255,255,.22)" stroke-width=".8"/>
    <circle cx="25" cy="25" r="13.5" fill="url(#g-wax-in)"/>
    <g fill="rgba(0,0,0,.18)">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${25 + 17.6 * Math.cos(i * Math.PI / 4)}" cy="${25 + 17.6 * Math.sin(i * Math.PI / 4)}" r=".9"/>`).join('')}</g>
    <text x="25.5" y="30.6" text-anchor="middle" font-family="Playfair Display, serif" font-size="${day > 9 ? 14 : 16}" font-weight="700" fill="rgba(255,255,255,.28)">${day}</text>
    <text x="25" y="30" text-anchor="middle" font-family="Playfair Display, serif" font-size="${day > 9 ? 14 : 16}" font-weight="700" fill="rgba(0,0,0,.42)">${day}</text>
    <ellipse cx="17" cy="14" rx="5" ry="2.4" fill="#fff" opacity=".22" transform="rotate(-30 17 14)"/>
  </svg>`;
}

/** A sprig of holly for corners. */
export function hollySVG(cls = 'holly') {
  return `<svg class="${cls}" viewBox="0 0 80 52" aria-hidden="true">
    <g transform="translate(40 22)">
      <g transform="scale(1.8)">${leaf(0, 0, 192)}</g>
      <g transform="scale(1.8)">${leaf(0, 0, -12, true)}</g>
      <g transform="scale(1.5)">${leaf(0, 0, 100)}</g>
      <g transform="scale(1.5)">${berries(-1.8, -2.2)}</g>
    </g>
  </svg>`;
}

/**
 * One envelope of the box, seen from the back: the flap, a wax seal with the day, a stamp and a
 * postmark. state: locked | ready | opened | written | empty.
 */
export function envelope(day, state, caption = '', { mark = 'NOEL POSTASI · 2026 ·' } = {}) {
  ensureDefs();
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `env ${state}`;
  b.dataset.day = day;
  b.disabled = state === 'locked';
  b.innerHTML = `
    <span class="env-paper">
      <span class="env-letter" aria-hidden="true"></span>
      <span class="env-stamp" aria-hidden="true">${stampSVG(day)}</span>
      <span class="env-postmark" aria-hidden="true">${postmarkSVG(day, mark)}</span>
      <span class="env-flap" aria-hidden="true"></span>
      <span class="env-seal" aria-hidden="true">${sealSVG(day)}</span>
    </span>
    <span class="env-caption"></span>`;
  b.querySelector('.env-caption').textContent = caption;
  return b;
}

/** A red pillar post box with a snow cap, holly and a lamp-lit plate. */
export function postBoxSVG(label) {
  ensureDefs();
  return `
  <svg class="postbox" viewBox="0 0 160 220" role="img" aria-label="${label}">
    <ellipse cx="80" cy="212" rx="58" ry="6" fill="#000" opacity=".35"/>
    <path d="M30 196 h100 l4 14 H26z" fill="#3a060f"/>
    <rect x="36" y="186" width="88" height="12" rx="2" fill="url(#g-box)"/>
    <rect x="40" y="72" width="80" height="118" fill="url(#g-box)"/>
    <rect x="40" y="72" width="80" height="118" fill="url(#g-box-v)"/>
    <rect x="34" y="62" width="92" height="12" rx="3" fill="url(#g-box)"/>
    <rect x="37" y="56" width="86" height="8" rx="3" fill="url(#g-box)"/>
    <path d="M38 57 C38 20 122 20 122 57z" fill="url(#g-box)"/>
    <path d="M52 36 C66 26 94 26 108 36" stroke="#ff6b7f" stroke-width="1.5" fill="none" opacity=".35"/>
    <rect x="40" y="80" width="80" height="2" fill="#000" opacity=".25"/>
    <rect x="52" y="90" width="56" height="11" rx="2" fill="#5c0511"/>
    <rect x="54" y="92" width="52" height="6" rx="1.5" fill="#160106"/>
    <rect x="52" y="100" width="56" height="2.5" rx="1" fill="#ff6b7f" opacity=".35"/>
    <rect x="54" y="112" width="52" height="24" rx="2" fill="url(#g-gold)"/>
    <rect x="56.5" y="114.5" width="47" height="19" rx="1.5" fill="#f6efdd"/>
    <text x="80" y="127.8" text-anchor="middle" font-family="Playfair Display, serif" font-size="10" font-weight="700" letter-spacing="2.2" fill="#7d0a1e">${label}</text>
    <rect x="60" y="144" width="40" height="22" rx="2" fill="#5c0511" opacity=".55"/>
    <g stroke="#f6efdd" stroke-width="1" opacity=".5"><path d="M64 150 h32 M64 155 h26 M64 160 h30"/></g>
    <circle cx="80" cy="178" r="0" fill="none"/>
    <g transform="translate(80 46)">
      <circle r="9" fill="none" stroke="url(#g-gold)" stroke-width="2"/>
      <path d="M0 -6 l1.7 3.8 4.1.4-3.1 2.7 1 4-3.7-2.2-3.7 2.2 1-4-3.1-2.7 4.1-.4z" fill="url(#g-gold)"/>
    </g>
    <path d="M30 60 C32 48 42 44 50 46 C56 34 74 32 82 38 C92 30 112 34 116 46 C126 46 132 54 130 62
      C126 66 122 62 120 70 C118 64 112 66 110 62 C104 64 98 60 92 64 C86 60 80 62 74 61 C68 66 62 60 56 63
      C50 60 46 68 42 64 C38 62 34 66 30 60z" fill="url(#g-snow)"/>
    <path d="M42 64 q1 6 0 8 q-2 -3 0 -8z M74 61 q1 7 -.5 9 q-2 -4 .5 -9z M110 62 q1 5 0 7 q-2 -3 0 -7z" fill="#eef3fb"/>
    <g fill="#fff"><circle cx="62" cy="40" r="1"/><circle cx="98" cy="38" r=".8"/><circle cx="118" cy="50" r=".8"/></g>
    <g transform="translate(104 40) scale(1.25)">${hollyInline()}</g>
    <path d="M28 205 C44 196 62 202 80 198 C100 202 118 196 134 205z" fill="url(#g-snow)"/>
  </svg>`;
}

function hollyInline() {
  return `${leaf(0, 0, 192)}${leaf(0, 0, -12, true)}${leaf(0, 0, 100)}${berries(-1.8, -2.2)}`;
}

/** A wrapped present with a satin ribbon, a bow and a gift tag. */
export function giftSVG(tag = '') {
  ensureDefs();
  return `<svg class="gift-art" viewBox="0 0 200 210" aria-hidden="true">
    <ellipse cx="100" cy="200" rx="78" ry="7" fill="#000" opacity=".35"/>
    <g class="gift-body">
      <rect x="26" y="84" width="148" height="114" rx="4" fill="url(#g-wrap)"/>
      <g opacity=".14" fill="#fff">${Array.from({ length: 30 }, (_, i) => {
        const x = 36 + (i % 6) * 26 + ((i / 6 | 0) % 2) * 13, y = 98 + (i / 6 | 0) * 22;
        return `<path transform="translate(${x} ${y}) scale(.5)" d="M0 -8 l2 6 6 0-5 4 2 6-5-4-5 4 2-6-5-4 6 0z"/>`;
      }).join('')}</g>
      <rect x="26" y="84" width="148" height="114" rx="4" fill="url(#g-box-v)"/>
      <rect class="ribbon-v" x="90" y="84" width="20" height="114" fill="url(#g-ribbon)"/>
    </g>
    <g class="gift-lid">
      <rect x="18" y="64" width="164" height="26" rx="4" fill="url(#g-wrap)"/>
      <rect x="18" y="84" width="164" height="6" fill="#000" opacity=".22"/>
      <rect class="ribbon-l" x="90" y="64" width="20" height="26" fill="url(#g-ribbon)"/>
      <g class="bow">
        <path class="loop l" d="M100 66 C80 36 46 40 56 58 C62 68 86 70 100 66z" fill="url(#g-ribbon-h)" stroke="#8f6119" stroke-width=".8"/>
        <path class="loop r" d="M100 66 C120 36 154 40 144 58 C138 68 114 70 100 66z" fill="url(#g-ribbon-h)" stroke="#8f6119" stroke-width=".8"/>
        <path class="tail l" d="M96 68 C88 80 80 92 70 100 L80 102 L84 112 C92 98 98 84 100 70z" fill="url(#g-ribbon)"/>
        <path class="tail r" d="M104 68 C112 80 120 92 130 100 L120 102 L116 112 C108 98 102 84 100 70z" fill="url(#g-ribbon)"/>
        <ellipse cx="100" cy="66" rx="9" ry="7" fill="url(#g-ribbon-h)" stroke="#8f6119" stroke-width=".8"/>
      </g>
    </g>
    ${tag ? `<g class="gift-tag" transform="translate(140 118) rotate(10)">
      <path d="M-8 -24 C-20 -36 -26 -44 -30 -50" stroke="#c9a24a" stroke-width="1" fill="none"/>
      <path d="M-14 -24 h34 v40 h-34 l-8 -20z" fill="#f6efdd" stroke="#c9b48a" stroke-width=".8"/>
      <circle cx="-14" cy="-4" r="2.4" fill="#c9b48a"/>
      <text x="4" y="0" text-anchor="middle" font-family="Great Vibes, cursive" font-size="13" fill="#7d0a1e">${tag}</text>
    </g>` : ''}
  </svg>`;
}

/** A snow globe on a turned wooden base: a cottage with a lit window, two firs, a star. */
export function globeSVG(plate = '') {
  ensureDefs();
  const flakes = Array.from({ length: 46 }, (_, i) => {
    const x = 28 + ((i * 53) % 144), y = 24 + ((i * 37) % 120), r = 0.9 + (i % 4) * 0.5;
    return `<circle class="flake" cx="${x}" cy="${y}" r="${r}" style="--dx:${((i * 29) % 40) - 20}px;--dy:${((i * 17) % 30) - 40}px;--t:${(1.6 + (i % 5) * 0.35).toFixed(2)}s;--d:${(-(i % 9) * 0.27).toFixed(2)}s"/>`;
  }).join('');
  return `<svg class="globe-art" viewBox="0 0 200 250" aria-hidden="true">
    <ellipse cx="100" cy="240" rx="70" ry="7" fill="#000" opacity=".35"/>
    <circle cx="100" cy="96" r="80" fill="url(#g-glass)"/>
    <g clip-path="url(#c-globe)">
      <g fill="#fff" opacity=".8"><circle cx="60" cy="50" r=".9"/><circle cx="140" cy="44" r=".8"/><circle cx="118" cy="70" r=".7"/><circle cx="74" cy="78" r=".6"/></g>
      <path d="M100 30 l2.2 5 5.4.4-4.1 3.6 1.3 5.3-4.8-2.9-4.8 2.9 1.3-5.3-4.1-3.6 5.4-.4z" fill="url(#g-gold)"/>
      <path d="M16 150 C50 128 150 128 184 150 V200 H16z" fill="url(#g-snow)"/>
      <g transform="translate(58 104)">
        <path d="M0 -26 l12 16 h-6 l10 13 h-7 l9 12 H-18 l9 -12 h-7 l10 -13 h-6z" fill="#245c3a"/>
        <path d="M-6 -12 q6 3 12 0 M-10 2 q10 4 20 0" stroke="#eef3fb" stroke-width="2" fill="none" stroke-linecap="round"/>
        <rect x="-2" y="15" width="4" height="6" fill="#4a2a14"/>
      </g>
      <g transform="translate(144 112)">
        <path d="M0 -18 l9 12 h-5 l7 10 h-5 l6 9 H-12 l6 -9 h-5 l7 -10 h-5z" fill="#2f7d4a"/>
        <path d="M-5 -5 q5 3 10 0" stroke="#eef3fb" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </g>
      <g transform="translate(100 118)">
        <circle cx="-6" cy="4" r="16" fill="url(#g-window)" opacity=".55" class="glow"/>
        <rect x="-20" y="-6" width="40" height="28" fill="#8a2f22"/>
        <path d="M-26 -4 L0 -26 L26 -4z" fill="#eef3fb"/><path d="M-26 -4 L0 -26 L26 -4" fill="none" stroke="#c9d6e8" stroke-width="1"/>
        <rect x="9" y="-24" width="6" height="12" fill="#5a2018"/><rect x="8" y="-26" width="8" height="3" fill="#eef3fb"/>
        <rect x="-14" y="1" width="10" height="9" fill="#ffc861"/><path d="M-9 1 v9 M-14 5.5 h10" stroke="#8a2f22" stroke-width="1"/>
        <rect x="5" y="4" width="8" height="18" fill="#3b1a12"/><circle cx="11" cy="13" r=".9" fill="#e2b75c"/>
        <path d="M-22 22 q22 -4 44 0" stroke="#eef3fb" stroke-width="3" fill="none"/>
      </g>
      <g class="flakes" fill="#fff">${flakes}</g>
    </g>
    <circle cx="100" cy="96" r="80" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
    <path d="M44 52 C56 32 78 22 98 20" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".28"/>
    <path d="M150 140 C160 126 166 112 168 100" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".16"/>
    <path d="M40 170 C40 160 160 160 160 170 L170 222 C170 232 30 232 30 222z" fill="url(#g-wood)"/>
    <path d="M36 172 C60 180 140 180 164 172" stroke="#000" stroke-opacity=".25" stroke-width="2" fill="none"/>
    <path d="M32 214 C60 222 140 222 168 214" stroke="#c48a52" stroke-opacity=".35" stroke-width="1.5" fill="none"/>
    <rect x="66" y="188" width="68" height="20" rx="3" fill="url(#g-gold)"/>
    <text x="100" y="201.6" text-anchor="middle" font-family="Playfair Display, serif" font-size="9" font-weight="700" letter-spacing="1.2" fill="#5a3a12">${plate}</text>
  </svg>`;
}
