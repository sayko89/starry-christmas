// The advent post box: 24 letters, one for each day from 1 to 24 December. Each letter holds the
// sender's note and the real sky over the recipient's city that evening.
//
// Everything travels in the link: the box is JSON, deflated and base64url-encoded into #b=…, so
// there is no server and nothing is stored anywhere but in the link itself (and, on the
// recipient's device, which letters they have already opened).

export const DAYS = 24;

export const NOTES = {
  tr: [
    'Aralık başladı. Bu ay her akşam sana küçük bir gökyüzü göndereceğim.',
    'Bu akşam başını kaldırıp bakarsan, aynı yıldızların altında olduğumuzu hatırla.',
    'Soğuk bir gece olabilir ama yıldızlar en net kışın görünür.',
    'Bugün sana iyi gelen küçük bir şey olsun: sıcak bir içecek, sevdiğin bir şarkı.',
    'Ay her gece biraz değişiyor. Bu mektuplarda onu da birlikte izleyeceğiz.',
    'Bu gece gökyüzündeki en parlak ışığı bul; bugünkü dileğin onun olsun.',
    'Bir haftadır her gün buradayım. Seni düşünmek iyi geliyor.',
    'Yıldızların ışığı bize yıllar sonra ulaşıyor. Bazı güzel şeyler de öyle, yavaş gelir.',
    'Bugün kendine biraz zaman ayır. Yıldızlar acele etmiyor, sen de etme.',
    'Bu gecenin gökyüzü yalnızca bu gece böyle. Tıpkı seninle geçen her gün gibi.',
    'Avcı takımyıldızı kışın gelir. Onu gördüğünde aklına ben geleyim.',
    'Yarı yoldayız. Noel’e on iki gün kaldı.',
    'Bugün bir şey için teşekkür et; belki de kendine.',
    'Karanlık ne kadar koyuysa yıldızlar o kadar parlak görünür.',
    'Bu akşam pencereden bak; gördüğün yıldızların adları bu mektupta.',
    'Bir dilek tut. Gerisini gökyüzüne bırak.',
    'Bugün güldün mü? Gülmediysen bu notu gülümsemek için bir bahane say.',
    'Bir hafta kaldı. Aralık seninle daha güzel.',
    'Eskiden yolcular yönlerini yıldızlarla bulurdu. Sen de benim için öylesin.',
    'Bu gece biraz erken yat; yarın güzel bir gün olacak.',
    'Yılın en uzun gecelerindeyiz. Ne güzel, daha çok yıldız demek.',
    'Uzun geceler bitiyor; bundan sonra her gün biraz daha aydınlık.',
    'Yarın Noel arifesi. Son mektuba bir gün kaldı.',
    'Mutlu Noeller. Bu gecenin gökyüzü, tam gece yarısı, senin için.',
  ],
  en: [
    'December is here. Every evening this month I will send you a little sky.',
    'If you look up tonight, remember we are under the same stars.',
    'It may be a cold night, but the stars are clearest in winter.',
    'Let something small be good to you today: a warm drink, a song you love.',
    'The Moon changes a little every night. We will watch it together in these letters.',
    'Find the brightest light in the sky tonight; let today’s wish be its.',
    'A week of letters already. Thinking of you every day feels good.',
    'Starlight takes years to reach us. Some good things are like that; they come slowly.',
    'Take a little time for yourself today. The stars are in no hurry, and neither are you.',
    'Tonight’s sky only looks like this tonight. Just like every day with you.',
    'Orion comes back every winter. When you see it, think of me.',
    'Halfway there. Twelve days to Christmas.',
    'Say thank you for something today, maybe to yourself.',
    'The darker the night, the brighter the stars look.',
    'Look out of the window tonight; the names of the stars you see are in this letter.',
    'Make a wish. Leave the rest to the sky.',
    'Did you laugh today? If not, take this note as an excuse to smile.',
    'One week to go. December is better with you.',
    'Travellers once found their way by the stars. That is what you are to me.',
    'Go to bed a little early tonight; tomorrow will be a good day.',
    'These are the longest nights of the year. Good: more stars.',
    'The long nights are ending; every day from now on is a little brighter.',
    'Tomorrow is Christmas Eve. One more letter to go.',
    'Merry Christmas. Tonight’s sky, at exactly midnight, is for you.',
  ],
};

/**
 * How the box looks and behaves, chosen in the composer (first of each list is the default):
 * opening - how a letter opens; lock - when letters unlock; world - the colours of the box and letters.
 */
export const STYLES = {
  opening: ['envelope', 'gift', 'globe'],
  lock: ['daily', 'countdown', 'open'],
  world: ['classic', 'aurora', 'silver'],
};
export const STYLE_KEYS = ['opening', 'lock', 'world'];

/** Time until a moment, as { d, h, m } (never negative). */
export function untilParts(target, now = new Date()) {
  const ms = Math.max(0, target - now);
  const m = Math.floor(ms / 60000);
  return { d: Math.floor(m / 1440), h: Math.floor((m % 1440) / 60), m: m % 60 };
}

/** The December the box is for: this year, or next year once Christmas has passed. */
export function boxYear(now = new Date()) {
  return now.getMonth() === 11 && now.getDate() > 25 ? now.getFullYear() + 1 : now.getFullYear();
}

/** When a letter's sky is drawn: 21:00 on its day, and Christmas midnight for the last one. */
export function skyMoment(box, day) {
  return day === DAYS ? { y: box.year, m: 12, d: 25, h: 0, min: 0 } : { y: box.year, m: 12, d: day, h: 21, min: 0 };
}

/** A letter opens on its own day, by the calendar of the device it is read on. */
export function isOpen(box, day, now = new Date(), preview = false) {
  if (preview || box.lock === 'open') return true;
  return now >= new Date(box.year, 11, day);
}

/** The note for a day: the sender's, or the ready-made one if they left it empty. */
export function noteFor(box, day) {
  const own = (box.notes[day - 1] || '').trim();
  return own || NOTES[box.lang === 'en' ? 'en' : 'tr'][day - 1];
}

// --- Link encoding -----------------------------------------------------------------------------------

const toB64url = (bytes) => {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const fromB64url = (text) => {
  const b64 = text.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((text.length + 3) % 4);
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
};

async function pipe(bytes, transform) {
  const stream = new Blob([bytes]).stream().pipeThrough(transform);
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

/** Box -> short string for the link. */
export async function encodeBox(box) {
  const notes = box.notes.map((n) => (n || '').trim());
  while (notes.length && !notes[notes.length - 1]) notes.pop(); // trailing empty notes cost nothing
  const style = STYLE_KEYS.map((k) => STYLES[k].indexOf(box[k]));
  const json = JSON.stringify([2, box.to, box.from, box.place, +(+box.lat).toFixed(3), +(+box.lon).toFixed(3),
    box.tz, box.year, box.lang, notes, ...style.map((i) => Math.max(0, i))]);
  return toB64url(await pipe(new TextEncoder().encode(json), new CompressionStream('deflate-raw')));
}

/** String from the link -> box (throws if it is not a box). */
export async function decodeBox(text) {
  const json = new TextDecoder().decode(await pipe(fromB64url(text), new DecompressionStream('deflate-raw')));
  const [version, to, from, place, lat, lon, tz, year, lang, notes, ...style] = JSON.parse(json);
  if (version !== 1 && version !== 2) throw new Error('Unknown box version');
  const all = Array.from({ length: DAYS }, (_, i) => notes[i] || '');
  const box = { to, from, place, lat, lon, tz, year, lang, notes: all };
  STYLE_KEYS.forEach((k, i) => { box[k] = STYLES[k][style[i] | 0] || STYLES[k][0]; });
  return box;
}

/** A short id for a box, to remember on this device which letters have been opened. */
export function boxId(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

export function openedLetters(id) {
  try {
    return new Set(JSON.parse(localStorage.getItem(`sc-opened-${id}`) || '[]'));
  } catch {
    return new Set();
  }
}

export function markOpened(id, day) {
  const set = openedLetters(id);
  set.add(day);
  try {
    localStorage.setItem(`sc-opened-${id}`, JSON.stringify([...set]));
  } catch {
    // private mode or storage full: the letter simply is not remembered
  }
  return set;
}

// --- Drawing envelopes and the post box ---------------------------------------------------------------

/**
 * One envelope, seen from the back: airmail border in red and green, a flap with a red wax seal
 * carrying the day, a stamp and a postmark. state: locked | ready | opened | written | empty.
 */
export function envelope(day, state, caption = '') {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `env ${state}`;
  b.dataset.day = day;
  b.disabled = state === 'locked';
  b.innerHTML = `
    <span class="env-paper">
      <span class="env-stamp" aria-hidden="true"><i></i></span>
      <span class="env-postmark" aria-hidden="true"></span>
      <span class="env-flap" aria-hidden="true"></span>
      <span class="env-seal"><b></b></span>
      <span class="env-caption"></span>
    </span>`;
  b.querySelector('.env-seal b').textContent = day;
  b.querySelector('.env-caption').textContent = caption;
  return b;
}

/** A red pillar post box with snow on top, drawn as SVG. */
export function postBoxSVG(label) {
  return `
  <svg class="postbox" viewBox="0 0 140 190" role="img" aria-label="${label}">
    <defs>
      <linearGradient id="pb-red" x1="0" x2="1"><stop offset="0" stop-color="#7a0718"/><stop offset=".35" stop-color="#d0122f"/><stop offset=".7" stop-color="#b30f2a"/><stop offset="1" stop-color="#6b0615"/></linearGradient>
      <linearGradient id="pb-gold" x1="0" x2="1"><stop offset="0" stop-color="#a8782c"/><stop offset=".5" stop-color="#f6dc8e"/><stop offset="1" stop-color="#a8782c"/></linearGradient>
    </defs>
    <rect x="30" y="170" width="80" height="14" rx="3" fill="#3a0a12"/>
    <rect x="34" y="52" width="72" height="122" rx="6" fill="url(#pb-red)"/>
    <path d="M30 56 Q70 4 110 56 Z" fill="url(#pb-red)"/>
    <rect x="28" y="52" width="84" height="10" rx="3" fill="#8e0b20"/>
    <rect x="46" y="74" width="48" height="8" rx="4" fill="#2a0309"/>
    <rect x="44" y="92" width="52" height="22" rx="3" fill="#f4ecda"/>
    <text x="70" y="107" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" letter-spacing="2" fill="#8e0b20">${label}</text>
    <circle cx="70" cy="140" r="11" fill="none" stroke="url(#pb-gold)" stroke-width="2.5"/>
    <path d="M70 132 l2.4 5.4 5.8.5-4.4 3.8 1.4 5.7-5.2-3.1-5.2 3.1 1.4-5.7-4.4-3.8 5.8-.5z" fill="url(#pb-gold)"/>
    <path d="M26 54 Q36 40 48 44 Q60 30 74 36 Q90 28 100 42 Q112 42 114 54 Q96 50 82 54 Q64 48 46 55 Q36 50 26 54Z" fill="#eef3fb"/>
    <path d="M34 174 Q50 168 70 172 Q92 167 106 174Z" fill="#eef3fb"/>
  </svg>`;
}
