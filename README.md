<p align="center">
  <img src="assets/banner.svg" alt="Starry Christmas — 24 letters, the real night sky over their city" width="100%">
</p>

<p align="center">
  <b>A starry advent post box: 24 letters for December, each with your note and the real night sky over their city that evening.</b><br>
  <i>Yıldızlı advent posta kutusu: Aralık'ın her günü için bir mektup — senin notun ve o akşam şehrinin üzerindeki gerçek gökyüzü.</i>
</p>

<p align="center">
  <a href="https://sayko89.github.io/starry-christmas/"><img alt="Live: make a post box" src="https://img.shields.io/badge/live-make%20a%20post%20box-c8102e?style=flat-square"></a>
  <img alt="Stars: 61,816" src="https://img.shields.io/badge/stars-61%2C816-1f6b45?style=flat-square">
  <img alt="Milky Way: Gaia EDR3" src="https://img.shields.io/badge/Milky%20Way-Gaia%20EDR3-b8862f?style=flat-square">
  <img alt="Tests: 18 passing" src="https://img.shields.io/badge/tests-18%20passing-1f6b45?style=flat-square">
  <img alt="Licence: MIT" src="https://img.shields.io/badge/licence-MIT-c8102e?style=flat-square">
</p>

<p align="center">
  <a href="https://sayko89.github.io/starry-christmas/"><b>Make a post box</b></a> &nbsp;·&nbsp;
  <a href="#how-it-works">How it works</a> &nbsp;·&nbsp;
  <a href="#how-the-sky-is-computed">The astronomy</a> &nbsp;·&nbsp;
  <a href="#run-it-locally">Run it locally</a>
</p>

<br>

## What it is

An advent calendar made of letters. You write a short note for each day from 1 to 24 December and
send **one link**. The person you send it to gets a red post box with 24 envelopes; each one opens on
its own day, and inside is your note and **the real sky over their city that evening** — the Moon in
that night's phase, the brightest planet, the stars they could see if they looked up. The last letter,
on the 24th, is the sky of Christmas midnight.

No sign-up, no server, no cost: everything travels inside the link.

<p align="center">
  <img src="assets/advent.jpg" alt="Four screens: 'Kutunu tasarla', three preview cards for how the letters open (envelope, gift box, snow globe); the writing desk with 24 airmail envelopes; the recipient's post box with five envelopes ready and the rest locked, and a countdown to the next letter; an opened letter, 'Sevgili Ayşe', with the note, the signature and a panel of that night's sky over Samsun." width="100%">
</p>

<br>

## How it works

```mermaid
flowchart LR
    A["Sender<br>3 questions"] --> B["Design the box<br>opening · lock · world"]
    B --> C["Writing desk<br>24 notes"]
    C -->|"one link<br>#b=…"| D["Recipient<br>post box"]
    D -->|"each day"| E["Letter<br>note + tonight's sky"]
    E --> F["Look at the sky<br>3D, named, PNG"]
    D -.->|"Make your own"| A
```

**1. Three questions.** A camera flies down a 3D Christmas street and rises into the stars. Over that
view: who the letters are for, which city's sky, and whose name to sign them with — each question
drifting down letter by letter like snow.

**2. Design the box.** Like a digital gift composer: three steps of preview cards, each with a small
live demo and a *Preview ↗* button that plays it on a sample letter.

| Step | Choices |
|---|---|
| **Opening** | *Envelope* — the seal lifts and the letter unfolds · *Gift box* — it shakes, the lid flies off, the letter rises out · *Snow globe* — snow swirls and the letter appears among the flakes |
| **Lock** | *One a day* · *Countdown* — a live timer to the next letter · *All open* — for late starters |
| **World** | *Classic Christmas* (red, gold, pine) · *Northern lights* (emerald, ice blue) · *Silver winter* (ice blue, silver) |

**3. The writing desk.** 24 airmail envelopes. Tap one to write that day's note on lined paper (up
to 280 characters), with previous / next to move along. Empty days get a warm ready-made note, so
the box is never half-full. *Preview* shows exactly what the recipient will see; *Create the link*
packs it all into one link, with *Copy* and *Share*. Drafts stay on the device.

**4. The post box.** The recipient opens the link, flies down the same street and finds their box:
*"Ayşe, you have 24 letters."* Envelopes unlock on their own day by the recipient's calendar and
stay sealed and grey until then. An opened letter shows the note, the signature and **in tonight's
sky** over their city at 21:00:

- the Moon's phase, drawn, how much of it is lit and where it is (or that it has not risen yet),
- the brightest light of the night with its magnitude and direction,
- how many stars the naked eye can see.

*Look at the sky* turns the camera to that very sky, every star and planet named, with the letter
written underneath — and it downloads as a PNG.

**5. Make your own.** Under the envelopes the box invites its reader to make one for someone else,
so every letter can lead to another.

<p align="center">
  <img src="assets/letter-sky.jpg" alt="A letter's sky: the Milky Way over Samsun at 21:00 on 3 December, Vega marked, constellation lines and names, a panel of numbers top left; underneath in script '3 Aralık', 'Sevgili Ayşe,', the note, the place, date, time and coordinates, and buttons to go back to the post box or download a PNG." width="760">
</p>

### Inside the link

The box is a small JSON array — names, city, coordinates, time zone, year, language, the style
choices and the notes — compressed with deflate (`CompressionStream`) and written in base64url after
`#b=`. The part after `#` is never sent to a server, so the notes stay between the two people. 24
full notes still make a link of about 3,000 characters. Opened letters are remembered with
`localStorage` on the recipient's device. Old single-card links (`?place=…`) still open.

Shared links show a preview card on WhatsApp, Instagram and X (Open Graph / Twitter tags,
[`assets/og.jpg`](assets/og.jpg), made from [`tools/og.html`](tools/og.html) over a real render).

<br>

## The sky in every letter

| | |
|---|---|
| **Stars** | 61,816 stars down to magnitude 8.5 from the HYG catalogue (Hipparcos, Yale, Gliese), each where it really is for that place and moment. A small shader draws them: brightness from magnitude, colour from temperature, dimmer, redder and twinklier near the horizon. |
| **Milky Way** | A rendering of the Galaxy made from ESA's Gaia EDR3, turned pixel by pixel from the local sky to galactic coordinates — so its dust lanes, the Orion Nebula and the Magellanic Clouds are where they really are that night. |
| **Moon and planets** | The Moon in its real phase, with its maria, Tycho and Copernicus, its lit side turned towards the Sun; Mercury to Saturn in their real places. |
| **Names and grid** | Bright stars, planets, the Moon and the main constellations are named, with gold constellation figures, a faint altitude/azimuth grid and compass points on the horizon. Names never overlap each other or the words. |
| **The numbers** | A panel shows how many stars are above the horizon and how many of them the eye can see, the Moon's phase and position, the brightest light's magnitude and position, and where the camera looks. |
| **Framing** | The camera tries every direction and picks the one that shows the brightest light, the Moon and the most Milky Way above the words, with a wide view (80°, 92° on phones). |
| **The opening** | A 3D Christmas town built entirely from code with [three.js](https://threejs.org): snowy roofs and chimneys, lit windows, slushy streets, pools of lantern light on the snow, a crowd in winter coats, a fir made of about 1,500 branches. Bloom makes the lights glow and switches itself off on slow phones. |
| **The PNG** | *Download PNG* (1200 × 1800): the letter's sky, its names, the numbers and the words, ready to keep or post. |

Turkish and English throughout. With reduced motion turned on, the flight is skipped.

The 24th letter is the sky of Christmas midnight. Downloaded as PNGs for two cities:

<p align="center">
  <img src="assets/card-samsun.jpg" alt="Samsun, Türkiye, 25 December 2026 at midnight: Jupiter in Leo marked as the Christmas star, Mars below, constellation lines in gold; 'Mutlu Noeller' in gold script with the name, message, place, date and coordinates." width="360">
  &nbsp;
  <img src="assets/card-sydney.jpg" alt="Sydney, Australia, at the same moment: Sirius marked as the Christmas star, Orion upside down as seen from the southern hemisphere, the Milky Way across the sky; 'Merry Christmas' at the bottom." width="360">
</p>

<br>

## How the sky is computed

The astronomy is written from scratch in [`js/astro.js`](js/astro.js), following Jean Meeus,
*Astronomical Algorithms*:

```mermaid
flowchart LR
    A["City + that evening<br>21:00 local time"] -->|IANA time zone| B["UTC instant"]
    B --> C["Julian Date"]
    C --> D["Sidereal time<br>(Meeus 12.4)"]
    E["Star catalogue<br>RA/Dec, J2000"] -->|"precession<br>(Meeus 21)"| F["RA/Dec of date"]
    D --> G["Hour angle"]
    F --> G
    G -->|latitude| H["Altitude / azimuth"]
    H --> I["3D sky dome<br>(three.js)"]
```

1. **Local time to UTC.** Letters 1–23 show 21:00 on their day, letter 24 shows midnight going into
   Christmas Day. `zonedTime()` uses the browser's time-zone database (`Intl`), so daylight-saving
   time is handled: midnight in Sydney on 25 December is 13:00 UTC the day before.
2. **Sidereal time.** Which part of the sky is overhead depends on the Earth's rotation relative to
   the stars, not the Sun.
3. **Precession.** Catalogue positions are for the year 2000; the Earth's axis wobbles, so they are
   moved to the date of the letter (about a third of a degree by 2026).
4. **Altitude and azimuth** for the observer's latitude. Anything below the horizon is left out.
5. **Onto the sky.** Each altitude/azimuth becomes a direction in the 3D scene (north is down the
   street), seen as a person standing in the town would see it.

Star colours come from the B–V colour index, through temperature, to a blackbody colour. For the
Milky Way, the dome's shader runs the chain backwards for every pixel — altitude/azimuth to hour
angle and declination, to right ascension, to galactic longitude and latitude — and samples the Gaia
picture there. The Moon's phase and the planets come from
[Astronomy Engine](https://github.com/cosinekitty/astronomy).

### Tested against known answers

`npm test` (18 tests) checks the formulas against the worked examples in Meeus (sidereal time,
precession) and against Astronomy Engine, an independent full-precision library: for six bright stars
seen from Samsun, New York, Sydney and Tromsø, the positions agree to within **0.05°**, a tenth of the
Moon's width. It also checks that the packed 61,816-star file decodes correctly (Sirius first,
Betelgeuse red, Rigel blue), and that a post box survives the trip through its link, that empty
days get ready-made notes and that each letter unlocks on the right day.

<br>

## Project structure

| File | Purpose |
|---|---|
| [`index.html`](index.html), [`css/style.css`](css/style.css) | The page: 3D stage, questions, composer, envelopes, letters, final screen; link-preview tags |
| [`js/astro.js`](js/astro.js) | Time zones, sidereal time, precession, altitude/azimuth, star colours |
| [`js/sky.js`](js/sky.js) | What is above the horizon from one place at one moment: stars, Moon, planets, galactic latitude |
| [`js/intro.js`](js/intro.js) | The 3D scene: the town, the real sky and its names, the camera, the PNG still |
| [`js/quiz.js`](js/quiz.js) | The welcome line and the three questions, with letters falling like snow |
| [`js/advent.js`](js/advent.js) | The post box itself: ready-made notes, which day's sky, when a letter unlocks, packing it into a link, envelopes |
| [`js/art.js`](js/art.js) | The drawings, as SVG: envelopes with wax seals, eight illustrated stamps (holly, fir, bauble, candle, bell, star, cottage, snowflake) and postmarks, the pillar box, the gift box and the snow globe |
| [`js/postbox.js`](js/postbox.js) | The composer, the writing desk, the recipient's post box, the openings, the letters and their night-sky facts |
| [`js/app.js`](js/app.js) | The flow (sender, recipient, old card links), framing, data panel, Turkish/English text |
| [`js/finale.js`](js/finale.js) | Draws the names, numbers and words onto the PNG |
| [`tools/build_data.py`](tools/build_data.py) | Builds `data/` from the open catalogues, including the packed `stars-deep.bin` |
| [`tools/og.html`](tools/og.html) | The link-preview image, screenshotted at 1200 × 630 into `assets/og.jpg` |
| [`textures/`](textures) | The Gaia EDR3 Milky Way picture |
| [`tests/`](tests) | Astronomy, data and post-box tests (`node --test`) |

Plain HTML, CSS and JavaScript modules: no framework and no build step. The whole page — 3D scene,
61,816 stars (360 KB), the Milky Way picture (520 KB) and fonts — is about 2.3 MB.

<br>

## Run it locally

```bash
git clone https://github.com/sayko89/starry-christmas.git
cd starry-christmas
python3 -m http.server 8000      # then open http://localhost:8000
```

Run the tests (Node 20+):

```bash
npm install
npm test
```

Rebuild the data files from the original catalogues:

```bash
python3 tools/build_data.py path/to/d3-celestial/data path/to/city-timezones/data/cityMap.json path/to/HYG-Database/hyg/CURRENT/hygdata_v41.csv
```

<br>

## Ideas for later

- [ ] A New Year box: seven letters for the last week of December
- [ ] A photo or a song link in a letter
- [ ] Choose the hour of each letter's sky, not only 21:00
- [ ] Deep-sky objects (nebulae, clusters) with names
- [ ] A short video of the flight to share

<br>

## Credits

Stars from the [HYG database](https://github.com/astronexus/HYG-Database) v4.1 (CC BY-SA 4.0);
the Milky Way from Kevinmloch's Gaia EDR3 rendering (ESA/Gaia/DPAC, CC BY-SA 4.0); star names and
constellations from [d3-celestial](https://github.com/ofrohn/d3-celestial) (BSD); cities from
[city-timezones](https://github.com/kevinroberts/city-timezones) (MIT); Moon and planets from
[Astronomy Engine](https://github.com/cosinekitty/astronomy) (MIT); 3D with [three.js](https://threejs.org)
(MIT); fonts Great Vibes, Playfair Display and Inter (SIL OFL). Details in [THIRD_PARTY.md](THIRD_PARTY.md).
Code: MIT.

<p align="center"><sub>Starry Christmas · Safiye Özkan · 2026</sub></p>
