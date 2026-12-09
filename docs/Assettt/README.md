# akkurkreasi.com: Rebuild Source Kit

Everything collected from the current WordPress site **https://akkurkreasi.com** (PT. Akkur Kreasi Indonesia) on 2026-12-09, to rebuild it from scratch in **Laravel**.

This folder holds **content and brand only**, not the old layout or HTML. The redesign is free to change structure and look. Use this as the source of truth for *what* the site says and *which* assets exist.

---

## What's in this folder

```
akurkreasiRebuild/
├── README.md               ← you are here
├── INVENTORY.md            ← full audit: pages, every asset (source URL, size, usage), issues, low-quality list
├── brand.json              ← colors, fonts, type scale, logo files, favicon
├── content/
│   ├── home.md             ← Beranda          (https://akkurkreasi.com/)
│   ├── about.md            ← Tentang Kami     (/about/)
│   ├── services.md         ← Layanan          (/services/)
│   ├── contact.md          ← Kontak           (/contact/)
│   ├── customer-cabinet.md ← LatePoint booking login (probably drop)
│   ├── _global.md          ← header nav + footer content
│   ├── contact.json        ← address, phones, emails, WhatsApp, socials + flagged conflicts
│   ├── posts/
│   │   └── hello-world.md  ← WordPress default post (do NOT migrate)
│   └── popups/             ← 15 Popup Maker popups (14 training-program posters)
└── assets/
    ├── images/             ← 147 images, ORIGINAL full-size files (no WP resize suffixes)
    └── files/
        └── PT-AKKUR-COVER-COURSE-LIST-2026.pdf  ← 2026 training course catalog
```

### Content files (`content/*.md`)

Each file has a YAML front-matter header followed by clean Markdown:

```yaml
---
title: "Tentang Kami"
slug: "about"
type: "page"
source_url: "https://akkurkreasi.com/about/"
wp_id: 1490
modified: "..."
seo_title: "..."
meta_description: [...]      # often poor on the old site; rewrite
og_image: ["../assets/images/..."]
---
```

Conventions used in the Markdown body:

| Markup | Meaning |
|---|---|
| `#`–`######` | Original heading levels (kept as-is, even where the old site skipped levels) |
| `[Label](url) *(button)*` | A button / CTA on the old site |
| `[Label](popups/x.md)` | Button that opened a popup |
| `![alt](../assets/images/file)` | Image, pointing to the local original |
| `> Site bug: ...` / `> Note: ...` | Comments added during the audit (not site content) |
| `- *[form field: ...]*` | A form input that existed on the page |

The text is in **Indonesian, unchanged**. Nothing has been rewritten or translated.

---

## How to use this in the Laravel rebuild

### 1. Pages → routes + Blade views
| Old URL | Suggested route | Content source |
|---|---|---|
| `/` | `/` | `content/home.md` |
| `/about/` | `/about` (or `/tentang-kami`) | `content/about.md` |
| `/services/` | `/services` (or `/layanan`) | `content/services.md` + `content/popups/` |
| `/contact/` | `/contact` (or `/kontak`) | `content/contact.md` + `content/contact.json` |

- **Simplest:** copy the text from the `.md` files straight into Blade views.
- **Content-driven:** keep the `.md` files in `resources/content/` and render them with a front-matter parser + Markdown renderer (e.g. `spatie/yaml-front-matter` + `league/commonmark`, which ships with Laravel). The front matter gives you `<title>`, meta description and og:image per page.
- If you change URLs, add **301 redirects** from the old paths (`/about/`, `/services/`, `/contact/`) to keep SEO.
- Header/footer content (nav labels, tagline, address block, copyright) is in `content/_global.md`. Put it in a shared layout (`layouts/app.blade.php`).

### 2. Training programs → make them real pages
On the old site, each of the 14 programs (Operating System, Networking, Security, EC-Council, Programming, Database, Design & Multimedia, Application, Filling & Document Management, IT Management, ISO, Organization & Development, Outbound, New Training) is just a **poster image in a popup**, with all details baked into the picture.

For the rebuild, consider a `programs` table or config array with one page per program (better for SEO and mobile). The text must come from:
1. `assets/files/PT-AKKUR-COVER-COURSE-LIST-2026.pdf` (check if its text is selectable), or
2. the client's Canva/design sources, or
3. manual transcription from the posters (`assets/images/1.png` … `14-1.png`, `11-3.png`, `9.png`; mapping is in `INVENTORY.md` → Popups).

Pricing notes ("Keterangan") are at the bottom of the program list in `content/services.md`.

### 3. Brand → CSS / Tailwind tokens
From `brand.json`:

```css
:root {
  --color-primary:       #FD9800; /* brand orange: buttons, accents */
  --color-primary-hover: #E98C00;
  --color-heading:       #0F172A; /* navy */
  --color-body:          #454F5E;
  --color-dark-bg:       #474747;
  --color-cream:         #F9F0C8;
  --color-white:         #FFFFFF;
  /* #00FFEA (cyan) exists in the old palette; confirm with client before using */
}
/* Headings: Poppins 700 · Body: Open Sans 400 (both free Google Fonts) */
```

Tailwind equivalent: put these under `theme.extend.colors` and `fontFamily` in `tailwind.config.js`.

Logos (`assets/images/`):
- `PT-AKKI-font-Poppins-no-color.png`: full wordmark, best-quality master (6250×1534)
- `Logo-PT-AKKI.png`: square logo mark (1563×1563), use for favicon / app icons
- `cropped-cropped-cropped-PT-AKKI-font-Poppins-no-color-scaled-1.png`: exactly what the old header showed

No SVG logo exists. **Ask the client for vector files.**

### 4. Images → optimize before using
The files in `assets/images/` are **untouched originals**, some very large (posters 4419×6250, banners up to 6.7 MB). Don't ship them raw:
- Copy only what you use into `public/images/` (or `resources/images/` with Vite).
- Convert to **WebP/AVIF** and generate responsive sizes (e.g. 640 / 1280 / 1920 px wide), e.g. with `spatie/image` or `intervention/image`, or any image tool.
- Give them meaningful names (`1.png` → `program-operating-system.png`). The mapping is in `INVENTORY.md`.
- Write proper `alt` text. The old alts are mostly file names ("WhatsApp Image 2026 …").

What is used where is listed in **INVENTORY.md → "Assets used on the live site"**. Images marked ★ under "Unused media library files" (logos, course catalog, BNSP certification poster, Public Class poster, service icons) are good candidates for new sections.

### 5. Contact → config + clickable links
Use `content/contact.json` to fill a `config/company.php` (or `.env`) so the details live in one place:
- Make phones `tel:` links and email a `mailto:` link (the old site had none clickable).
- WhatsApp CTA: `https://wa.me/6281298819679?text=...` (prefilled message in the JSON).
- The old contact page had **no form and no map**. Consider adding a Laravel contact form + Google Maps embed for *Gedung Arva Gondangdia, Jl. RP. Soeroso No. 40 BC, Menteng, Jakarta Pusat 10350*.

---

## Do NOT carry over

| Item | Why |
|---|---|
| `ABSEN-*.jpeg` | Attendance sheets, likely contain participants' personal data |
| istockphoto / pngtree / Shutterstock (`600nw`) / `*act-consulting*` images | License unknown or copied from another company. Replace or buy licenses |
| Pre-2026 images (`team-*`, `portfolio*`, `home-hero-bg.jpg`, `about-bg-img.jpg`, …) | Astra theme demo leftovers, not client content |
| `content/posts/hello-world.md`, "Uncategorized" category, example popup | WordPress defaults |
| `content/customer-cabinet.md` | LatePoint plugin login screen. Only rebuild if they really need online booking |
| Old meta descriptions | Mostly broken ("Lihat Semua Layanan →"). Write new ones per page |

---

## Questions for the client before launch

1. **Which email is official?** `akkur.kreasi@gmail.com` (shown on site) or `kreasiindonesia@akkurkreasi.com` (used in the footer icon link)?
2. **LinkedIn and Instagram URLs.** The icons on the old site link nowhere.
3. **Vector logo** (SVG/AI/PDF), and is there a colored version of the "no-color" wordmark?
4. **Is `#00FFEA` (bright cyan) really a brand color?**
5. **Editable source for training posters / course catalog** (Canva link or text) so programs become real HTML.
6. **Original photos** of training sessions and the training room (current ones are compressed WhatsApp images, one only 560×298).
7. Was the deleted home popup (#4423, probably "Public Class April–Juni 2026") still needed? Should public-class schedules be a feature?
8. Office hours? (Only training hours 09.00–15.00 WIB are on the site.)

---

## Known issues on the old site (for reference)

Details in `INVENTORY.md` → "Site issues found":
- Services: "Filling and Document Management" button opened the wrong popup.
- Home: CTA box triggered a deleted popup.
- Home slider: all 3 slides captioned "Pelatihan Video AI".
- Home "Fokus Layanan Kami": images paired with the wrong titles.
- Two SEO plugins outputting conflicting tags.

---

## How this was collected

- Source: public WordPress REST API (`/wp-json/wp/v2/pages|posts|media|popups`) + rendered page HTML + `sitemap.xml`.
- Requests were throttled (one at a time, ~1.5 s apart); only `akkurkreasi.com` was contacted.
- Images: the media API `original_image` was used to fetch true originals (no `-scaled` / `-1024x683` copies); byte-identical duplicates were skipped.
- Google Fonts files were **not** downloaded (off-domain). Get Poppins and Open Sans from fonts.google.com or load them via Google Fonts.
- No packages were installed; collection used Python standard library + curl.
