// The welcome screen and the questions shown over the starry sky.
// Each question arrives letter by letter, drifting down like snowflakes.

const QUICK_CITIES = ['İstanbul', 'Ankara', 'İzmir', 'Samsun'];

export const Q = {
  tr: {
    kicker: (y) => `Aralık ${y}`,
    headline: 'Bu Aralık, ona her gün bir gökyüzü gönder.',
    sub: '24 mektup: her birinde senin notun ve o gece şehrinin üzerindeki gerçek yıldızlar.',
    start: 'Başla', skip: 'Geç', back: 'Geri', next: 'Devam', finish: 'Mektupları yazmaya geç',
    steps: [
      { q: 'Mektuplar kime gidecek?', hint: 'Mektuplarda "Sevgili …" diye başlayacak.' },
      { q: 'Hangi şehrin gökyüzü olsun?', hint: 'Listeden seç ya da konumunu kullan.' },
      { q: 'Mektupların altına hangi isim yazılsın?', hint: 'Senin adın.' },
    ],
    placeholders: ['Ayşe', 'Şehir ara…', 'Mehmet'],
    locate: 'Konumumu kullan', pickCity: 'Listeden bir şehir seç.',
  },
  en: {
    kicker: (y) => `December ${y}`,
    headline: 'This December, send them a sky every day.',
    sub: '24 letters: each one with your note and the real stars over their city that night.',
    start: 'Start', skip: 'Skip', back: 'Back', next: 'Next', finish: 'Write the letters',
    steps: [
      { q: 'Who are the letters for?', hint: 'Each letter will begin "Dear …".' },
      { q: "Whose city's sky should it be?", hint: 'Pick from the list or use your location.' },
      { q: 'Whose name goes at the bottom?', hint: 'Yours.' },
    ],
    placeholders: ['Emma', 'Search a city…', 'James'],
    locate: 'Use my location', pickCity: 'Pick a city from the list.',
  },
};

const $ = (sel, root = document) => root.querySelector(sel);

/** Write `text` into `el` as letters that fall like snow and settle. */
export function snowText(el, text, { delay = 0 } = {}) {
  el.textContent = '';
  el.setAttribute('aria-label', text);
  const words = text.split(' ');
  let i = 0;
  words.forEach((word, w) => {
    const span = document.createElement('span');
    span.className = 'word';
    span.setAttribute('aria-hidden', 'true');
    for (const ch of word) {
      const c = document.createElement('span');
      c.className = 'flake';
      c.textContent = ch;
      c.style.setProperty('--d', `${delay + i * 0.035 + Math.random() * 0.45}s`);
      c.style.setProperty('--x', `${(Math.random() - 0.5) * 80}px`);
      c.style.setProperty('--r', `${(Math.random() - 0.5) * 120}deg`);
      span.appendChild(c);
      i++;
    }
    el.appendChild(span);
    if (w < words.length - 1) el.appendChild(document.createTextNode(' '));
  });
  return delay + i * 0.035 + 0.45 + 1.1; // when the last letter has landed
}

/**
 * Run the welcome screen and the questions.
 * ctx: { lang, state, cities (Map of lower-case label -> row), year(), onLang(lang), locate(cb), onDone() }
 */
export function runQuiz(root, ctx) {
  let step = -1;
  const L = () => Q[ctx.lang()];

  const welcome = $('#welcome', root);
  const quiz = $('#quiz', root);
  const qTitle = $('#q-title', root);
  const qHint = $('#q-hint', root);
  const body = $('#q-body', root);
  const back = $('#q-back', root);
  const next = $('#q-next', root);
  const dots = [...root.querySelectorAll('.ornaments i')];

  let custom = null; // a different welcome (the recipient's), with its own start button

  function showWelcome(opts = custom) {
    custom = opts;
    const l = L();
    const w = opts ? opts.text() : { kicker: l.kicker(ctx.year()), headline: l.headline, sub: l.sub, start: l.start };
    $('#w-kicker', root).textContent = w.kicker;
    snowText($('#w-title', root), w.headline, { delay: 0.2 });
    $('#w-sub', root).textContent = w.sub;
    $('#w-start', root).textContent = w.start;
    welcome.hidden = false;
    welcome.classList.remove('leaving');
    requestAnimationFrame(() => welcome.classList.add('shown'));
  }

  function input(type, attrs) {
    const el = document.createElement(type);
    Object.assign(el, attrs);
    return el;
  }

  function cityRow(value) {
    return ctx.cities.get(value.trim().toLocaleLowerCase('tr'));
  }

  function validate() {
    if (step === 1) next.disabled = !cityRow($('#q-city', root)?.value || '');
  }

  function renderStep() {
    const l = L(), s = ctx.state;
    quiz.classList.remove('shown');
    void quiz.offsetWidth; // restart the entrance animation
    quiz.classList.add('shown');
    const landed = snowText(qTitle, l.steps[step].q);
    qHint.textContent = l.steps[step].hint;
    body.style.setProperty('--appear', `${Math.min(landed, 1.6)}s`);
    body.textContent = '';
    dots.forEach((d, i) => d.classList.toggle('done', i <= step));
    back.textContent = l.back;
    back.hidden = step === 0;
    const last = l.steps.length - 1;
    next.textContent = step === last ? l.finish : l.next;
    next.disabled = false;

    if (step === 0 || step === 2) {
      const key = step === 0 ? 'name' : 'from';
      const el = input('input', { id: `q-${key}`, value: s[key] || '', placeholder: l.placeholders[step], maxLength: 40, autocomplete: 'off' });
      el.addEventListener('input', () => { s[key] = el.value; });
      body.append(el);
    } else {
      const el = input('input', { id: 'q-city', value: s.placeChosen ? s.place : '', autocomplete: 'off',
        placeholder: l.placeholders[1] });
      el.setAttribute('list', 'cities');
      el.addEventListener('input', validate);
      el.addEventListener('change', validate);
      const chips = document.createElement('div');
      chips.className = 'chips';
      for (const name of QUICK_CITIES) {
        const b = input('button', { type: 'button', className: 'chip', textContent: name });
        b.addEventListener('click', () => { el.value = `${name}, Türkiye`; validate(); });
        chips.append(b);
      }
      const loc = input('button', { type: 'button', className: 'chip locate', textContent: l.locate });
      loc.addEventListener('click', () => ctx.locate((label) => { el.value = label; s.placeChosen = 'geo'; validate(); }));
      chips.append(loc);
      body.append(el, chips);
      validate();
    }
    setTimeout(() => body.querySelector('input')?.focus({ preventScroll: true }), 900);
  }

  function go() {
    if (step === 1) {
      const el = $('#q-city', root);
      const row = cityRow(el.value);
      if (!row) return;
      if (ctx.state.placeChosen !== 'geo' || el.value !== ctx.state.place) {
        Object.assign(ctx.state, { place: `${row[0]}, ${row[1]}`, lat: row[2], lon: row[3], tz: row[4], placeChosen: true });
      }
    }
    if (step === L().steps.length - 1) {
      quiz.classList.add('leaving');
      ctx.onDone();
      return;
    }
    leaveThen(() => { step++; renderStep(); });
  }

  function leaveThen(fn) {
    quiz.classList.add('leaving');
    setTimeout(() => { quiz.classList.remove('leaving'); fn(); }, 380);
  }

  $('#w-start', root).addEventListener('click', () => {
    welcome.classList.add('leaving');
    setTimeout(() => {
      welcome.hidden = true;
      if (custom) { custom.onStart(); return; }
      quiz.hidden = false;
      step = 0;
      renderStep();
    }, 450);
  });
  next.addEventListener('click', go);
  back.addEventListener('click', () => leaveThen(() => { step--; renderStep(); }));
  quiz.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      if (!next.disabled) go();
    }
  });

  return {
    showWelcome,
    /** Re-render the visible screen in the current language. */
    refresh() {
      if (!welcome.hidden) showWelcome();
      if (!quiz.hidden && step >= 0) renderStep();
    },
  };
}
