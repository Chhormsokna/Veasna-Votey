# Luxury Wedding E-Invitation

A premium, interactive digital wedding invitation built with **React + Vite + Bootstrap 5**. It opens like a real cream-and-gold wedding envelope, then guides guests through the couple's story, bilingual invitation, live countdown, schedule, photo gallery, venue directions, and an interactive RSVP.

No backend, no database, no TypeScript — everything runs in the browser.

---

## Features

- **Envelope opening experience** — folded CSS 3D envelope, embossed gold wax seal with couple initials, floral corners, animated seal-break, flap opening, rising invitation card, and smooth crossfade into the invitation.
- **Full-screen romantic cover** — photography, warm overlay, gold double border, monogram, names, date, and scroll indicator.
- **Bilingual Khmer / English (ខ្មែរ / English)** — instant language switch with no page reload, saved in LocalStorage. Uses *Noto Serif Khmer* for correct Khmer rendering and *Cormorant Garamond* / *Great Vibes* for English.
- **Live countdown** — updates every second from `weddingDateTime`, switches to "Today is our special day!" after the date passes.
- **Wedding schedule** — timeline cards driven entirely by `weddingData.js`.
- **Photo gallery** — responsive editorial grid with hover zoom and a full lightbox (previous / next / close / click outside / keyboard arrows & Escape).
- **Venue card** — photo, full address, and a **GET DIRECTIONS** button opening Google Maps in a new tab.
- **RSVP form** — validation, success state, multiple guest responses, and LocalStorage persistence with a clear disclosure that data never leaves the visitor's browser.
- **Background music** — floating circular play/pause button, looping local MP3, starts when the guest opens the invitation; degrades gracefully if the MP3 is missing.
- **Accessibility & performance** — `prefers-reduced-motion` support, keyboard navigable controls, image fallbacks, mobile-first layout with no horizontal scroll.

---

## Installation

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

Production build / local preview:

```bash
npm run build
npm run preview
```

---

## Project structure

```text
├── public/
│   ├── images/               # Replace these photos with your own (same filenames)
│   ├── music/                # Backup / drop-in location for wedding-music.mp3
│   ├── favicon.svg
│   └── placeholder.svg       # Local fallback image
├── src/
│   ├── assets/
│   │   ├── images/           # Optional bundled images
│   │   └── music/
│   │       └── wedding-music.mp3
│   ├── components/
│   │   ├── Decorations.jsx   # Shared ornaments, section headings, Reveal, SmartImage
│   │   ├── EnvelopeOpening.jsx
│   │   ├── Navbar.jsx
│   │   ├── WeddingCover.jsx
│   │   ├── InvitationSection.jsx
│   │   ├── CoupleSection.jsx
│   │   ├── Countdown.jsx
│   │   ├── WeddingSchedule.jsx
│   │   ├── Gallery.jsx
│   │   ├── Venue.jsx
│   │   ├── RSVP.jsx
│   │   ├── MusicPlayer.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── weddingData.js    # ALL wedding details, events, photos
│   │   └── translations.js   # ALL English & Khmer text
│   ├── styles/
│   │   ├── global.css
│   │   ├── envelope.css
│   │   ├── hero.css
│   │   ├── sections.css
│   │   └── responsive.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── netlify.toml
└── README.md
```

---

## Customising wedding details

Edit **`src/data/weddingData.js`** — no component edits required:

```js
export const weddingData = {
  groom: 'Dara',
  bride: 'Sophea',
  initials: 'D & S',
  weddingDate: 'January 16, 2027',       // shown on the invitation
  weddingDateTime: '2027-01-16T08:00:00', // used by the countdown
  venue: 'The Royal Garden Pavilion',
  address: 'Norodom Boulevard, Chamkarmon, Phnom Penh, Cambodia',
  googleMapsUrl: '',                      // optional direct Maps link
  groomParents: 'Mr. Sokha & Mrs. Rithy',
  brideParents: 'Mr. Piseth & Mrs. Chanthan',
  // ...images, bios, gallery[], events[]
};
```

- **Countdown:** set `weddingDateTime` in local time (`YYYY-MM-DDTHH:MM:SS`). Once the moment passes, the section displays the special-day message.
- **Schedule:** add/edit objects in `events[]` with `time`, `icon` (any Bootstrap Icons class, e.g. `bi-flower1`), and bilingual `title` / `description`.
- **Text & translations:** edit `src/data/translations.js` for any English or Khmer wording (navigation, invitation, RSVP, footer, etc.).
- **Site title:** update `<title>` in `index.html` and the couple initials in `public/favicon.svg`.

### Replacing images

All photos live in **`public/images/`**. Simply overwrite the files with your own photos (JPG or WebP) while keeping the same names, or change the paths in `weddingData.js`:

| File | Used for |
| --- | --- |
| `cover.jpg` | Full-screen hero background (landscape, high resolution) |
| `couple.jpg` | Featured photo in the gallery |
| `groom.jpg`, `bride.jpg` | Couple portrait cards (portrait 3:4 works best) |
| `venue.jpg` | Venue card photograph |
| `gallery-1.jpg` … `gallery-19.jpg` | Gallery / lightbox photos (your 24 photos are assigned across the cover, portraits, couple, venue, and gallery) |

Add as many gallery photos as you like by adding objects to `gallery[]` in `weddingData.js`:

```js
{ src: '/images/gallery-9.jpg', caption: { en: 'Our First Dance', km: 'រាំលើកដំបូង' } }
```

If any image fails to load, `SmartImage` automatically shows `public/images/placeholder.svg`, so guests never see a broken image.

Your 24 untouched high-resolution originals are kept in **`../photo-originals/`** (outside this project so they are not published). The files in `public/images/` are optimized copies (under 100 KB each). To change which photo appears in a slot, replace the corresponding optimized file in `public/images/` — or edit the `gallery[]` order in `weddingData.js`.

### Replacing background music

A gentle romantic piano/harp loop is included at **`src/assets/music/wedding-music.mp3`** (and copied to `public/music/wedding-music.mp3`).

To use your own song, replace `src/assets/music/wedding-music.mp3` (recommended: ~1–5 MB MP3) and rebuild — or overwrite `public/music/wedding-music.mp3` to swap the track without rebuilding. If you remove the MP3 entirely, the app still works and the music button hides itself gracefully.

---

## RSVP & privacy

RSVP responses are appended to the browser's LocalStorage under the key `wedding_rsvp_responses`. This is a **frontend demonstration**: responses stay only in the visitor's browser and are **not sent to the couple**. To collect real responses, connect the form to a form service (e.g. Netlify Forms, Formspree) or a backend.

---

## Deploy to Netlify

**Option A — Git-based:**
1. Push this folder to GitHub / GitLab / Bitbucket.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Build command: `npm run build` · Publish directory: `dist` (already set in `netlify.toml`).
4. Click **Deploy site**.

**Option B — Drag & drop:**
1. Run `npm run build`.
2. Drag the generated `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

Custom domain and HTTPS can be configured in Netlify's site settings.
