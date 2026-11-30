// The advent post box: the sender's writing desk (24 envelopes to fill) and the recipient's post box
// (24 envelopes that open one a day). Each letter carries a note and that night's real sky.

import {
  DAYS, NOTES, isOpen, noteFor, encodeBox, boxId, openedLetters, markOpened, envelope, postBoxSVG,
} from './advent.js';

export const P = {
  tr: {
    month: 'Aralık',
    dayName: (d) => `${d} Aralık`,
    writeKicker: 'Posta masası',
    writeTitle: (to) => (to ? `${to} için 24 mektup` : '24 mektup'),
    writeSub: 'Bir zarfa dokun, o günün notunu yaz. Boş bıraktıklarına hazır, sıcak notlar konur.',
    count: (n) => `${n}/24 yazıldı`,
    filled: 'yazıldı', ready: 'hazır not',
    preview: 'Önizle', makeLink: 'Linki oluştur', back: 'Geri',
    linkTitle: 'Posta kutusu hazır',
    linkSub: (to) => `Bu linki gönder. ${to || 'O'} her mektubu kendi gününde, kendi takvimine göre açabilir. Notlar linkin içinde saklı; hiçbir sunucuya gitmez.`,
    copy: 'Kopyala', copied: 'Kopyalandı', share: 'Paylaş', openBox: 'Kutuyu aç', close: 'Kapat',
    notePh: (d) => NOTES.tr[d - 1],
    prev: 'Önceki', next: 'Sonraki', done: 'Tamam', chars: (n) => `${n}/280`,
    boxLabel: 'POSTA',
    boxTitle: (to) => (to ? `${to}, posta kutun burada` : 'Posta kutun burada'),
    boxSub: (from, place) => `${from ? `${from} yazdı` : 'Sana yazıldı'} · ${place} gökyüzü`,
    previewBanner: 'Önizleme: tüm mektuplar açık. Alıcı her mektubu kendi gününde açabilir.',
    backToDesk: 'Yazmaya dön',
    opensOn: (d) => `${d} Aralık'ta açılır`,
    tapToOpen: 'Aç',
    notYet: (y) => `İlk mektup 1 Aralık ${y}'de açılır.`,
    dear: (to) => (to ? `Sevgili ${to},` : 'Merhaba,'),
    tonight: 'Bu gece gökyüzünde',
    at: (h) => `${h} itibarıyla`,
    look: 'Gökyüzüne bak',
    moonPhase: ['Yeni ay', 'Büyüyen hilal', 'İlk dördün', 'Büyüyen şişkin ay', 'Dolunay', 'Küçülen şişkin ay', 'Son dördün', 'Küçülen hilal'],
    moonLine: (x) => (x.up ? `${x.phase}, %${x.lit} aydınlık · ${x.dir} ufkunda ${x.alt}°` : `${x.phase}, %${x.lit} aydınlık · bu saatte ufkun altında`),
    brightLine: (x) => `En parlak ışık: ${x.name} (${x.mag} kadir) · ${x.dir}, ${x.alt}°`,
    starsLine: (x) => `${x.naked} yıldız çıplak gözle görülebilir`,
    christmas: 'Mutlu Noeller',
    lock: 'Kilitli',
    badLink: 'Bu link açılamadı. Linkin tamamını kopyaladığından emin ol.',
  },
  en: {
    month: 'December',
    dayName: (d) => `${d} December`,
    writeKicker: 'The writing desk',
    writeTitle: (to) => (to ? `24 letters for ${to}` : '24 letters'),
    writeSub: 'Tap an envelope to write that day’s note. Any you leave empty get a warm ready-made note.',
    count: (n) => `${n}/24 written`,
    filled: 'written', ready: 'ready-made',
    preview: 'Preview', makeLink: 'Create the link', back: 'Back',
    linkTitle: 'The post box is ready',
    linkSub: (to) => `Send this link to ${to || 'them'}. Each letter opens on its own day, by their calendar. The notes live inside the link and never touch a server.`,
    copy: 'Copy', copied: 'Copied', share: 'Share', openBox: 'Open the box', close: 'Close',
    notePh: (d) => NOTES.en[d - 1],
    prev: 'Previous', next: 'Next', done: 'Done', chars: (n) => `${n}/280`,
    boxLabel: 'POST',
    boxTitle: (to) => (to ? `${to}’s post box` : 'Your post box'),
    boxSub: (from, place) => `${from ? `From ${from}` : 'For you'} · the sky over ${place}`,
    previewBanner: 'Preview: every letter is open. The recipient opens each one on its own day.',
    backToDesk: 'Back to writing',
    opensOn: (d) => `Opens ${d} Dec`,
    tapToOpen: 'Open',
    notYet: (y) => `The first letter opens on 1 December ${y}.`,
    dear: (to) => (to ? `Dear ${to},` : 'Hello,'),
    tonight: 'In tonight’s sky',
    at: (h) => `at ${h}`,
    look: 'Look at the sky',
    moonPhase: ['New Moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full Moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'],
    moonLine: (x) => (x.up ? `${x.phase}, ${x.lit}% lit · ${x.alt}° up in the ${x.dir}` : `${x.phase}, ${x.lit}% lit · below the horizon at this hour`),
    brightLine: (x) => `Brightest light: ${x.name} (magnitude ${x.mag}) · ${x.dir}, ${x.alt}° up`,
    starsLine: (x) => `${x.naked} stars visible to the naked eye`,
    christmas: 'Merry Christmas',
    lock: 'Locked',
    badLink: 'This link could not be opened. Make sure the whole link was copied.',
  },
};

/** Phase angle (0 new, 90 first quarter, 180 full, 270 last quarter) -> index into moonPhase. */
export function phaseIndex(angle, fraction) {
  if (fraction < 0.03) return 0;
  if (fraction > 0.97) return 4;
  const a = ((angle % 360) + 360) % 360;
  if (Math.abs(a - 90) < 8) return 2;
  if (Math.abs(a - 270) < 8) return 6;
  if (a < 90) return 1;
  if (a < 180) return 3;
  if (a < 270) return 5;
  return 7;
}

/** A little Moon in its phase, lit side on the right while waxing (as seen from the north). */
export function moonSVG(angle, size = 44) {
  const r = 20;
  const a = ((angle % 360) + 360) % 360;
  const k = Math.abs(Math.cos((a * Math.PI) / 180)) * r;
  const waxing = a < 180;
  const gibbous = a > 90 && a < 270;
  const lit = waxing
    ? `M0,-${r} A${r},${r} 0 0 1 0,${r} A${k},${r} 0 0 ${gibbous ? 1 : 0} 0,-${r}Z`
    : `M0,-${r} A${r},${r} 0 0 0 0,${r} A${k},${r} 0 0 ${gibbous ? 0 : 1} 0,-${r}Z`;
  return `<svg class="moon-icon" width="${size}" height="${size}" viewBox="-24 -24 48 48" aria-hidden="true">
    <circle r="${r}" fill="#1b2638" stroke="rgba(246,239,225,.25)"/><path d="${lit}" fill="#efe9d8"/></svg>`;
}

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
const btn = (cls, text) => { const b = el('button', cls, text); b.type = 'button'; return b; };

const DRAFT = 'sc-advent-draft';

export function loadDraft() {
  try { return JSON.parse(localStorage.getItem(DRAFT) || 'null'); } catch { return null; }
}
function saveDraft(state) {
  try {
    localStorage.setItem(DRAFT, JSON.stringify({ to: state.name, from: state.from, notes: state.notes }));
  } catch { /* nothing to do */ }
}

/**
 * ctx: {
 *   root, state, lang(), year(),
 *   letterSky(box, day) -> { sky, time } the sky for that letter (computeSky result) and its clock time
 *   dirOf(az) -> localized direction,
 *   onLook(box, day) turn to that letter's sky,
 *   onBackground(box, day) quietly show a letter's sky behind the box,
 *   now() -> Date
 * }
 */
export function createPostBox(ctx) {
  const L = () => P[ctx.lang()];
  const s = ctx.state;
  let mode = null;        // 'write' | 'box'
  let box = null;         // the box being read (recipient) or previewed (sender)
  let preview = false;
  let link = '';

  // --- the screens ---
  const desk = el('section', 'screen advent', null); desk.id = 'advent-desk'; desk.hidden = true;
  const mailbox = el('section', 'screen advent', null); mailbox.id = 'advent-box'; mailbox.hidden = true;
  const modal = el('div', 'letter-modal', null); modal.hidden = true;
  modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true');
  ctx.root.append(desk, mailbox, modal);

  function boxFromState() {
    return { to: s.name.trim(), from: s.from.trim(), place: s.place, lat: s.lat, lon: s.lon, tz: s.tz,
      year: ctx.year(), lang: s.lang, notes: s.notes.slice() };
  }

  // --- sender: the writing desk ---------------------------------------------------------------------

  function renderDesk() {
    const l = L();
    desk.textContent = '';
    const head = el('header', 'advent-head');
    head.append(el('p', 'kicker', `${l.writeKicker} · ${l.month} ${ctx.year()}`),
      el('h2', 'advent-title', l.writeTitle(s.name.trim())), el('p', 'sub', l.writeSub));
    const grid = el('div', 'env-grid');
    for (let d = 1; d <= DAYS; d++) {
      const own = (s.notes[d - 1] || '').trim();
      const b = envelope(d, own ? 'written' : 'empty', own ? l.filled : l.ready);
      b.setAttribute('aria-label', `${l.dayName(d)} · ${own ? l.filled : l.ready}`);
      b.style.setProperty('--i', d);
      b.addEventListener('click', () => openWriter(d));
      grid.append(b);
    }
    const n = s.notes.filter((x) => (x || '').trim()).length;
    const bar = el('div', 'advent-bar');
    const count = el('p', 'advent-count', l.count(n));
    const meter = el('span', 'meter'); meter.style.setProperty('--p', n / DAYS);
    count.prepend(meter);
    const prev = btn('secondary', l.preview);
    prev.addEventListener('click', () => openBox(boxFromState(), { preview: true }));
    const make = btn('primary', l.makeLink);
    make.addEventListener('click', makeLink);
    bar.append(count, el('span', 'grow'), prev, make);
    desk.append(head, grid, bar);
  }

  function openWriter(day) {
    const l = L();
    modal.textContent = '';
    modal.className = 'letter-modal writing';
    const card = el('div', 'letter paper');
    const top = el('div', 'letter-top');
    top.append(el('span', 'letter-day', l.dayName(day)), el('span', 'letter-year', String(ctx.year())));
    const dear = el('p', 'letter-dear', l.dear(s.name.trim()));
    const ta = el('textarea', 'letter-input');
    ta.maxLength = 280; ta.rows = 6; ta.value = s.notes[day - 1] || ''; ta.placeholder = l.notePh(day);
    ta.setAttribute('aria-label', l.dayName(day));
    const meta = el('div', 'letter-meta');
    const chars = el('span', 'chars', l.chars(ta.value.length));
    meta.append(chars, el('span', 'letter-sign', s.from.trim() ? `— ${s.from.trim()}` : ''));
    ta.addEventListener('input', () => {
      s.notes[day - 1] = ta.value;
      chars.textContent = l.chars(ta.value.length);
      saveDraft(s);
    });
    const nav = el('div', 'letter-nav');
    const prev = btn('secondary', l.prev); prev.disabled = day === 1;
    const next = btn('secondary', l.next); next.disabled = day === DAYS;
    const done = btn('primary', l.done);
    prev.addEventListener('click', () => openWriter(day - 1));
    next.addEventListener('click', () => openWriter(day + 1));
    done.addEventListener('click', closeModal);
    nav.append(prev, next, el('span', 'grow'), done);
    card.append(top, dear, ta, meta, nav);
    modal.append(card);
    showModal();
    setTimeout(() => ta.focus({ preventScroll: true }), 60);
  }

  async function makeLink() {
    const l = L();
    const code = await encodeBox(boxFromState());
    link = `${location.origin}${location.pathname}#b=${code}`;
    modal.textContent = '';
    modal.className = 'letter-modal linking';
    const card = el('div', 'letter link-card');
    const out = el('input', 'link-out'); out.readOnly = true; out.value = link;
    out.addEventListener('focus', () => out.select());
    const row = el('div', 'letter-nav');
    const copy = btn('primary', l.copy);
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(link); copy.textContent = l.copied; } catch { out.select(); }
    });
    row.append(copy);
    if (navigator.share) {
      const sh = btn('secondary', l.share);
      sh.addEventListener('click', () => navigator.share({ title: l.boxTitle(s.name.trim()), url: link }).catch(() => {}));
      row.append(sh);
    }
    const open = btn('secondary', l.openBox);
    open.addEventListener('click', () => window.open(link, '_blank'));
    const close = btn('secondary ghost', l.close);
    close.addEventListener('click', closeModal);
    row.append(open, el('span', 'grow'), close);
    card.append(postBoxMini(), el('h3', 'link-title', l.linkTitle), el('p', 'link-sub', l.linkSub(s.name.trim())), out, row);
    modal.append(card);
    showModal();
  }

  function postBoxMini() {
    const d = el('div', 'postbox-mini');
    d.innerHTML = postBoxSVG(L().boxLabel);
    return d;
  }

  // --- recipient: the post box --------------------------------------------------------------------

  function renderBox() {
    const l = L();
    const now = ctx.now();
    const opened = preview ? new Set() : openedLetters(box.id);
    mailbox.textContent = '';
    if (preview) {
      const banner = el('div', 'preview-banner');
      const back = btn('secondary', l.backToDesk);
      back.addEventListener('click', () => { closeModal(); showDesk(); });
      banner.append(el('span', null, l.previewBanner), back);
      mailbox.append(banner);
    }
    const head = el('header', 'advent-head box-head');
    const pb = el('div', 'postbox-wrap'); pb.innerHTML = postBoxSVG(l.boxLabel);
    const words = el('div', 'box-words');
    words.append(el('p', 'kicker', `${l.month} ${box.year}`), el('h2', 'advent-title', l.boxTitle(box.to)),
      el('p', 'sub', l.boxSub(box.from, box.place.split(',')[0])));
    if (!preview && !isOpen(box, 1, now)) words.append(el('p', 'not-yet', l.notYet(box.year)));
    head.append(pb, words);
    const grid = el('div', 'env-grid');
    let latest = 1;
    for (let d = 1; d <= DAYS; d++) {
      const open = isOpen(box, d, now, preview);
      if (open) latest = d;
      const st = !open ? 'locked' : opened.has(d) ? 'opened' : 'ready';
      const cap = st === 'locked' ? l.lock : st === 'ready' ? l.tapToOpen : l.dayName(d);
      const b = envelope(d, st, cap);
      b.setAttribute('aria-label', `${l.dayName(d)} · ${st === 'locked' ? l.opensOn(d) : cap}`);
      if (st === 'locked') b.title = l.opensOn(d);
      b.style.setProperty('--i', d);
      b.addEventListener('click', () => openLetter(d, b));
      grid.append(b);
    }
    mailbox.append(head, grid);
    return latest;
  }

  function openLetter(day, envEl) {
    const l = L();
    if (!preview) markOpened(box.id, day);
    if (envEl) {
      envEl.classList.remove('ready', 'locked');
      envEl.classList.add('opening');
    }
    const { sky, time } = ctx.letterSky(box, day);
    const nf = new Intl.NumberFormat(ctx.lang());
    modal.textContent = '';
    modal.className = 'letter-modal reading';
    const card = el('div', 'letter paper unfold');
    const top = el('div', 'letter-top');
    top.append(el('span', 'letter-day', day === DAYS ? `${l.dayName(day)} · ${l.christmas}` : l.dayName(day)),
      el('span', 'letter-year', String(box.year)));
    const note = el('p', 'letter-note', noteFor(box, day));
    const sign = el('p', 'letter-sign', box.from ? `— ${box.from}` : '');
    const facts = el('div', 'letter-sky');
    const m = sky.moon;
    const pi = phaseIndex(m.phase, m.fraction);
    const moonRow = el('div', 'sky-row');
    const icon = el('span', 'icon'); icon.innerHTML = moonSVG(m.phase, 34);
    moonRow.append(icon, el('span', null, l.moonLine({
      up: m.alt > 0, phase: l.moonPhase[pi], lit: Math.round(m.fraction * 100), alt: Math.round(m.alt), dir: ctx.dirOf(m.az),
    })));
    facts.append(el('p', 'sky-title', `${l.tonight} · ${box.place.split(',')[0]} · ${l.at(time)}`), moonRow);
    const b = sky.brightest;
    if (b) {
      const row = el('div', 'sky-row');
      row.append(el('span', 'icon dot'), el('span', null, l.brightLine({
        name: ctx.lang() === 'tr' ? b.tr : b.name, mag: nf.format(Math.round(b.mag * 10) / 10), dir: ctx.dirOf(b.az), alt: Math.round(b.alt),
      })));
      facts.append(row);
    }
    const sr = el('div', 'sky-row');
    sr.append(el('span', 'icon dots'), el('span', null, l.starsLine({ naked: nf.format(sky.nakedEye) })));
    facts.append(sr);
    const nav = el('div', 'letter-nav');
    const look = btn('primary', l.look);
    look.addEventListener('click', () => { closeModal(); hideAll(); ctx.onLook(box, day); });
    const close = btn('secondary', l.close);
    close.addEventListener('click', closeModal);
    nav.append(close, el('span', 'grow'), look);
    card.append(top, el('p', 'letter-dear', l.dear(box.to)), note, sign, facts, nav);
    modal.append(card);
    setTimeout(showModal, envEl ? 650 : 0);
  }

  // --- plumbing ---------------------------------------------------------------------------------------

  function showModal() {
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('shown'));
  }
  function closeModal() {
    modal.classList.remove('shown');
    modal.hidden = true;
    if (mode === 'write') renderDesk();
    else if (mode === 'box' && !mailbox.hidden) renderBox();
  }
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  function hideAll() {
    desk.hidden = true;
    mailbox.hidden = true;
    desk.classList.remove('shown');
    mailbox.classList.remove('shown');
  }

  function showDesk() {
    mode = 'write';
    preview = false;
    hideAll();
    renderDesk();
    desk.hidden = false;
    requestAnimationFrame(() => desk.classList.add('shown'));
  }

  function openBox(b, { preview: pv = false, code = '' } = {}) {
    mode = 'box';
    preview = pv;
    box = { ...b, id: code ? boxId(code) : 'preview' };
    hideAll();
    ctx.onBackground(box, renderBox());
    mailbox.hidden = false;
    mailbox.scrollTop = 0;
    requestAnimationFrame(() => mailbox.classList.add('shown'));
  }

  return {
    showDesk,
    openBox,
    /** Back from a letter's sky to wherever the reader was. */
    back() {
      if (mode === 'box') { renderBox(); mailbox.hidden = false; requestAnimationFrame(() => mailbox.classList.add('shown')); }
      else showDesk();
    },
    get box() { return box; },
    get active() { return mode !== null; },
    refresh() {
      if (!desk.hidden) renderDesk();
      if (!mailbox.hidden) renderBox();
    },
    badLink() {
      mode = 'box';
      mailbox.textContent = '';
      mailbox.append(el('p', 'sub', L().badLink));
      mailbox.hidden = false;
      mailbox.classList.add('shown');
    },
  };
}
