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

// The drawings themselves live in art.js.
export { envelope, postBoxSVG } from './art.js';
