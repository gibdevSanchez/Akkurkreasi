# akkurkreasi.com: Content & Asset Inventory

Collected 2026-12-09 from https://akkurkreasi.com for the Laravel rebuild. Source: public WordPress REST API (pages, posts, media, popups) plus the rendered HTML of each page (for header/footer, slider, SEO tags and theme CSS).

## Summary

| Item | Count |
|---|---|
| Pages | 5 |
| Posts | 1 (WordPress default "Hello world!") |
| Popups (Popup Maker) | 15 (13 service posters, 1 unlinked, 1 plugin example) |
| Media library items | 196 |
| Unique files downloaded | 148 (85.2 MB) |
| Byte-identical duplicates skipped | 48 |
| Unique files used on the live site | 35 |
| Failed downloads | 0 |
| Originals recovered (not the -scaled/resized copy) | 196 of 196 |

Output layout:

```
content/<slug>.md          pages (YAML front matter + Markdown)
content/posts/*.md         posts
content/popups/*.md        Popup Maker popups (service training posters)
content/_global.md         header nav + footer
content/contact.json       contact details + conflicts
brand.json                 colors, fonts, logos
assets/images/             all images (original full-size files)
assets/files/              PDF
```

## Pages

| Page | URL | File | Words | Images | Notes |
|---|---|---|---|---|---|
| Contact | https://akkurkreasi.com/contact/ | `content/contact.md` | 59 | 0 | Address, mobile, email only. No form, no map. |
| Services | https://akkurkreasi.com/services/ | `content/services.md` | 458 | 4 | 8 business lines, 14 training-program buttons → popups, pricing notes, training-room photos (WhatsApp), CTA. |
| About | https://akkurkreasi.com/about/ | `content/about.md` | 363 | 0 | Profile, vision/mission, business lines, 5 values spelling **AKKUR**, 6 strengths, CTA. No `<img>` in body (images are CSS backgrounds). |
| Konsultan IT dan Pengembangan SDM | https://akkurkreasi.com/ | `content/home.md` | 425 | 7 | Hero, 2 service pillars, 4 focus cards, training slider (Smart Slider), CTA. CTA box triggers a deleted popup (#4423). |
| Customer Cabinet | https://akkurkreasi.com/customer-cabinet/ | `content/customer-cabinet.md` | 28 | 0 | LatePoint booking plugin customer login screen. Not real content; probably drop or replace in Laravel. |
| Hello world! | https://akkurkreasi.com/hello-world/ | `content/posts/hello-world.md` | 163 | 1 | WordPress default post + default comment. Delete; still listed in sitemap. |

Nav order (header): Beranda → Tentang Kami → Layanan → Kontak. Same 4 links in the footer "Company" column. Category archive `/category/uncategorized/` exists in the sitemap (empty WordPress default).

### Popups (content/popups/)

Each training-program popup is **one poster image** (4419×6250 original) with the syllabus/details baked into the image. That text could not be extracted as Markdown. The same programs appear to come from `assets/files/PT-AKKUR-COVER-COURSE-LIST-2026.pdf` (course catalog), which may contain selectable text.

| Popup | File | Opened from | Image |
|---|---|---|---|
| aplikasi | `content/popups/aplikasi.md` | services | `assets/images/8.png` |
| Council | `content/popups/council.md` | services | `assets/images/4.png` |
| Database | `content/popups/database.md` | services | `assets/images/6.png` |
| desain multimedia | `content/popups/desain-multimedia.md` | services | `assets/images/7.png` |
| Example: Auto-opening announcement popup | `content/popups/example-auto-opening-announcement-popup.md` | **nothing (unlinked)** | - |
| filling doc | `content/popups/filling-doc.md` | **nothing (unlinked)** | `assets/images/9.png` |
| ISO | `content/popups/iso.md` | services | `assets/images/12-1.png` |
| IT MANAGEMENT | `content/popups/it-management.md` | services | `assets/images/10.png` |
| Networking | `content/popups/networking-2.md` | services | `assets/images/2.png` |
| NEW TRAINING | `content/popups/new-training.md` | services | `assets/images/11-3.png` |
| Operating System | `content/popups/operating-system-2.md` | services | `assets/images/1.png` |
| ORGANIZATION AND DEVELOP | `content/popups/organization-and-develop.md` | services | `assets/images/13-1.png` |
| OUTBOUND | `content/popups/outbound.md` | services | `assets/images/14-1.png` |
| Programming | `content/popups/programming.md` | services | `assets/images/5.png` |
| Security | `content/popups/security.md` | services | `assets/images/3.png` |

## Site issues found (fix or decide in the rebuild)

- **Email conflict:** footer and contact page show `akkur.kreasi@gmail.com`, but the footer email icon links to `kreasiindonesia@akkurkreasi.com`. See `content/contact.json`.
- **Empty social links:** LinkedIn and Instagram icons in the footer have `href=""`.
- **Phone numbers are not clickable** (no `tel:` links); landline `021 390 5967` appears only in the footer.
- **Wrong popup:** Services → "FILLING AND DOCUMENT MANAGEMENT" opens the APPLICATION popup (#4157); the correct "filling doc" popup (#4414) is never opened.
- **Dead popup trigger:** Home → "Mulai Konsultasi dengan Kami" box triggers popup #4423, which is deleted (API 404). Media #4424 "Public-Class-April-Juni-2026" was likely its content.
- **Slider captions:** all 3 home slides share the same caption "Pelatihan Video AI".
- **Image/caption mismatch (home "Fokus Layanan Kami"):** image files are paired with different titles (e.g. `Pengembangan-Sistem-Informasi.png` sits above "Transformasi Digital"). Re-pair in the redesign.
- **SEO:** two SEO plugins (All in One SEO + SureRank) both output tags. Meta description on home is "Lihat Semua Layanan →" (button text), and og:image differs between the two plugins. Write proper meta descriptions per page.
- **Default WordPress content still public:** "Hello world!" post + sample comment, "Uncategorized" category, Popup Maker example popup.
- **Theme demo leftovers still used:** `home-hero-bg.jpg` (2020) and `about-bg-img.jpg` (2020) from the Astra starter template are live section backgrounds.
- **Leftover template CSS** with comment "ganti dengan warna brand kamu" (`#00c4b4`) in a services block.
- **Brand color `#00FFEA`** (Astra global color 4) is a saturated cyan used as a section background. Confirm it is intentional.

## Assets used on the live site

Source URL = the exact original file downloaded (WordPress size suffixes and `-scaled` removed via the media API `original_image`).

| Local file | Source URL | Dimensions | Size | Used on | Flags |
|---|---|---|---|---|---|
| `assets/images/1.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/1.png | 4419×6250 | 639 KB | operating-system-2, services | poster: text baked into image |
| `assets/images/10.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/10.png | 4419×6250 | 797 KB | it-management, services | poster: text baked into image |
| `assets/images/11-3.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/11-3.png | 4419×6250 | 823 KB | new-training, services | poster: text baked into image |
| `assets/images/12-1.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/12-1.png | 4419×6250 | 751 KB | iso, services | poster: text baked into image |
| `assets/images/13-1.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/13-1.png | 4419×6250 | 621 KB | organization-and-develop, services | poster: text baked into image |
| `assets/images/14-1.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/14-1.png | 4419×6250 | 563 KB | outbound, services | poster: text baked into image |
| `assets/images/2.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/2.png | 4419×6250 | 757 KB | networking-2, services | poster: text baked into image |
| `assets/images/3.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/3.png | 4419×6250 | 642 KB | security, services | poster: text baked into image |
| `assets/images/4.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/4.png | 4419×6250 | 765 KB | council, services | poster: text baked into image |
| `assets/images/5.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/5.png | 4419×6250 | 812 KB | programming, services | poster: text baked into image |
| `assets/images/6.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/6.png | 4419×6250 | 777 KB | database, services | poster: text baked into image |
| `assets/images/7.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/7.png | 4419×6250 | 686 KB | desain-multimedia, services | poster: text baked into image |
| `assets/images/8.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/8.png | 4419×6250 | 617 KB | aplikasi, services | poster: text baked into image |
| `assets/images/9.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/9.png | 4419×6250 | 577 KB | filling-doc | poster: text baked into image |
| `assets/images/Desain-tanpa-judul-1-1.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-1-1.png | 2659×984 | 2.7 MB | services |  |
| `assets/images/Desain-tanpa-judul-2-1.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-2-1.png | 4000×2250 | 6.7 MB | home |  |
| `assets/images/Desain-tanpa-judul-3.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-3.png | 2659×984 | 2.4 MB | about |  |
| `assets/images/Desain-tanpa-judul-6.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-6.png | 2659×984 | 1.6 MB | contact |  |
| `assets/images/Desain-tanpa-judul-8.png` | https://akkurkreasi.com/wp-content/uploads/2026/04/Desain-tanpa-judul-8.png | 2659×984 | 83 KB | about, home |  |
| `assets/images/Implementasi-dan-Integrasi-Sistem.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/Implementasi-dan-Integrasi-Sistem.png | 1875×1250 | 1.5 MB | home |  |
| `assets/images/Konsultasi-Teknologi-Informasi.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/Konsultasi-Teknologi-Informasi.png | 1875×1250 | 2.0 MB | home |  |
| `assets/images/Pelatihan-dan-Workshop.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/Pelatihan-dan-Workshop.png | 1875×1250 | 2.2 MB | home |  |
| `assets/images/Pengembangan-Sistem-Informasi.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/Pengembangan-Sistem-Informasi.png | 1875×1250 | 1.6 MB | home |  |
| `assets/images/WhatsApp-Image-2025-01-23-at-19.46.27.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2025-01-23-at-19.46.27.jpeg | 900×1600 | 106 KB | services | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2025-01-23-at-19.46.28.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2025-01-23-at-19.46.28.jpeg | 1600×1201 | 144 KB | services | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-05-25-at-16.55.36.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/06/WhatsApp-Image-2026-05-25-at-16.55.36.jpeg | 1600×738 | 171 KB | home | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-06-02-at-21.28.08.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-02-at-21.28.08.jpeg | 1600×738 | 201 KB | home | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-06-03-at-21.04.00.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-03-at-21.04.00.jpeg | 4080×2304 | 998 KB | home | WhatsApp image (recompressed) |
| `assets/images/about-bg-img.jpg` | https://akkurkreasi.com/wp-content/uploads/2020/01/about-bg-img.jpg | 1920×1078 | 1.1 MB | about, contact, services | theme demo/template leftover |
| `assets/images/cropped-Logo-PT-AKKI.png` | https://akkurkreasi.com/wp-content/uploads/2026/02/cropped-Logo-PT-AKKI.png | 512×512 | 49 KB | about, contact, customer-cabinet, favicon, home, services |  |
| `assets/images/cropped-cropped-cropped-PT-AKKI-font-Poppins-no-color-scaled-1.png` | https://akkurkreasi.com/wp-content/uploads/2026/02/cropped-cropped-cropped-PT-AKKI-font-Poppins-no-color-scaled-1.png | 2528×625 | 183 KB | about, contact, customer-cabinet, home, services |  |
| `assets/images/home-hero-bg.jpg` | https://akkurkreasi.com/wp-content/uploads/2020/06/home-hero-bg.jpg | 1920×1080 | 129 KB | home | theme demo/template leftover |
| `assets/images/pngtree-digital-technology-of-hr-and-applicant-management-image_20736449.png` | https://akkurkreasi.com/wp-content/uploads/2026/02/pngtree-digital-technology-of-hr-and-applicant-management-image_20736449.png | 960×540 | 166 KB | about | stock/third-party: check license |
| `assets/images/WhatsApp-Image-2026-02-23-at-11.20.0988-1.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.20.0988-1.jpeg | 560×298 | 37 KB | services | WhatsApp image (recompressed); small (<800px) |
| `assets/images/WhatsApp-Image-2026-02-23-at-11.47.57-4.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.57-4.jpeg | 1280×720 | 124 KB | services | WhatsApp image (recompressed) |

Also used: favicon/site icon = `assets/images/cropped-Logo-PT-AKKI.png` (WordPress serves 32/180/192 px crops of it). og:image = `cropped-cropped-cropped-PT-AKKI-font-Poppins-no-color-scaled-1.png` (AIOSEO) and `Pengembangan-Sistem-Informasi.png` (SureRank).

## Unused media library files (downloaded, not on any page)

Grouped by what they are. Useful candidates for the redesign are marked ★.

### ★ Brand / logos (4)

| Local file | Source URL | Dimensions | Size | Used on | Flags |
|---|---|---|---|---|---|
| `assets/images/Logo-PT-AKKI.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/Logo-PT-AKKI.png | 1563×1563 | 405 KB | - |  |
| `assets/images/PT-AKKI-font-Poppins-no-color.png` | https://akkurkreasi.com/wp-content/uploads/2026/02/PT-AKKI-font-Poppins-no-color.png | 6250×1534 | 858 KB | - |  |
| `assets/images/cropped-PT-AKKI-font-Poppins-no-color-scaled-1.png` | https://akkurkreasi.com/wp-content/uploads/2026/02/cropped-PT-AKKI-font-Poppins-no-color-scaled-1.png | 2534×627 | 183 KB | - |  |
| `assets/images/cropped-cropped-PT-AKKI-font-Poppins-no-color-scaled-1.png` | https://akkurkreasi.com/wp-content/uploads/2026/02/cropped-cropped-PT-AKKI-font-Poppins-no-color-scaled-1.png | 2529×626 | 183 KB | - |  |

### ★ Course catalog 2026 (PDF + page renders) (15)

| Local file | Source URL | Dimensions | Size | Used on | Flags |
|---|---|---|---|---|---|
| `assets/files/PT-AKKUR-COVER-COURSE-LIST-2026.pdf` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026.pdf | n/a (PDF) | 6.4 MB | - |  |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-7.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-7.jpg | 1241×1755 | 296 KB | - | poster: text baked into image |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0003-1.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0003-1.jpg | 1241×1755 | 354 KB | - | poster: text baked into image |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0004.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0004.jpg | 1241×1755 | 309 KB | - | poster: text baked into image |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0005.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0005.jpg | 1241×1755 | 372 KB | - | poster: text baked into image |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0006.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0006.jpg | 1241×1755 | 398 KB | - | poster: text baked into image |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0007.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0007.jpg | 1241×1755 | 376 KB | - | poster: text baked into image |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0008.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0008.jpg | 1241×1755 | 330 KB | - | poster: text baked into image |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0009.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0009.jpg | 1241×1755 | 375 KB | - | poster: text baked into image |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0010.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0010.jpg | 1241×1755 | 391 KB | - | poster: text baked into image |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0011-1.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0011-1.jpg | 1241×1755 | 393 KB | - | poster: text baked into image |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0012.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0012.jpg | 1241×1755 | 375 KB | - | poster: text baked into image |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0013.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0013.jpg | 1241×1755 | 300 KB | - | poster: text baked into image |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0014-1.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0014-1.jpg | 1241×603 | 65 KB | - |  |
| `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0014.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0014.jpg | 1241×1755 | 330 KB | - | poster: text baked into image |

### ★ Training posters & announcements (20)

| Local file | Source URL | Dimensions | Size | Used on | Flags |
|---|---|---|---|---|---|
| `assets/images/1.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/1.jpg | 2651×3750 | 1.0 MB | - | poster: text baked into image |
| `assets/images/10.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/10.jpg | 2651×3750 | 1.2 MB | - | poster: text baked into image |
| `assets/images/11-2.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/11-2.png | 978×960 | 144 KB | - |  |
| `assets/images/11.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/11.jpg | 2651×3750 | 1.0 MB | - | poster: text baked into image |
| `assets/images/11.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/11.png | 1600×1600 | 129 KB | - |  |
| `assets/images/12.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/12.jpg | 2651×3750 | 1.0 MB | - | poster: text baked into image |
| `assets/images/12.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/12.png | 1600×1600 | 121 KB | - |  |
| `assets/images/13.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/13.jpg | 2651×3750 | 1.3 MB | - | poster: text baked into image |
| `assets/images/13.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/13.png | 1600×1600 | 158 KB | - |  |
| `assets/images/14.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/14.png | 1600×1600 | 139 KB | - |  |
| `assets/images/2.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/2.jpg | 2651×3750 | 1.2 MB | - | poster: text baked into image |
| `assets/images/3.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/3.jpg | 2651×3750 | 1.1 MB | - | poster: text baked into image |
| `assets/images/4.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/4.jpg | 2651×3750 | 1.2 MB | - | poster: text baked into image |
| `assets/images/5.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/5.jpg | 2651×3750 | 1.3 MB | - | poster: text baked into image |
| `assets/images/6.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/6.jpg | 2651×3750 | 1.2 MB | - | poster: text baked into image |
| `assets/images/7.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/7.jpg | 2651×3750 | 1.1 MB | - | poster: text baked into image |
| `assets/images/8.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/8.jpg | 2651×3750 | 1.2 MB | - | poster: text baked into image |
| `assets/images/9.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/9.jpg | 2651×3750 | 1.3 MB | - | poster: text baked into image |
| `assets/images/Public-Class-April-Juni-2026_page-0001.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/04/Public-Class-April-Juni-2026_page-0001.jpg | 1241×1755 | 459 KB | - | poster: text baked into image |
| `assets/images/SERTIFIKASI-BNSP.png` | https://akkurkreasi.com/wp-content/uploads/2026/04/SERTIFIKASI-BNSP.png | 4419×6250 | 5.9 MB | - | poster: text baked into image |

### ★ Service icons (SVG/PNG) (14)

| Local file | Source URL | Dimensions | Size | Used on | Flags |
|---|---|---|---|---|---|
| `assets/images/Asesmen-dan-Evaluasi-Kompetensi-1.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Asesmen-dan-Evaluasi-Kompetensi-1.svg | 512×512 (svg) | 21 KB | - |  |
| `assets/images/Asesmen-dan-Evaluasi-Kompetensi.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/Asesmen-dan-Evaluasi-Kompetensi.png | 1600×1600 | 78 KB | - |  |
| `assets/images/Asesmen-dan-Evaluasi-Kompetensi.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Asesmen-dan-Evaluasi-Kompetensi.svg | 512×512 (svg) | 29 KB | - |  |
| `assets/images/Implementasi-dan-Integrasi-Sistem.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Implementasi-dan-Integrasi-Sistem.svg | 512×512 (svg) | 42 KB | - |  |
| `assets/images/Konsultasi-Manajemen-SDM.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Konsultasi-Manajemen-SDM.svg | 512×512 (svg) | 21 KB | - |  |
| `assets/images/Konsultasi-Teknologi-Informasi.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Konsultasi-Teknologi-Informasi.svg | 512×512 (svg) | 119 KB | - |  |
| `assets/images/Pelatihan-dan-Workshop.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Pelatihan-dan-Workshop.svg | 512×512 (svg) | 22 KB | - |  |
| `assets/images/Pemeliharaan-dan-Dukungan-Sistem.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Pemeliharaan-dan-Dukungan-Sistem.svg | 512×512 (svg) | 17 KB | - |  |
| `assets/images/Pengembangan-Sistem-Informasi.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Pengembangan-Sistem-Informasi.svg | 512×512 (svg) | 20 KB | - |  |
| `assets/images/Program-Pengembangan-Kapasitas-1-1.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Program-Pengembangan-Kapasitas-1-1.svg | 512×512 (svg) | 26 KB | - |  |
| `assets/images/Program-Pengembangan-Kapasitas-1-2.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Program-Pengembangan-Kapasitas-1-2.svg | 512×512 (svg) | 25 KB | - |  |
| `assets/images/Program-Pengembangan-Kapasitas-1.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Program-Pengembangan-Kapasitas-1.svg | 512×512 (svg) | 26 KB | - |  |
| `assets/images/Program-Pengembangan-Kapasitas.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Program-Pengembangan-Kapasitas.svg | 512×512 (svg) | 25 KB | - |  |
| `assets/images/gambar-2-pelatihan-dan-sertifikasi-msdm-act-consulting-1.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/gambar-2-pelatihan-dan-sertifikasi-msdm-act-consulting-1.jpg | 813×569 | 87 KB | - | stock/third-party: check license; appears copied from another company site |

### Design exports ("Desain tanpa judul" = Canva "Untitled design") (13)

| Local file | Source URL | Dimensions | Size | Used on | Flags |
|---|---|---|---|---|---|
| `assets/images/Desain-tanpa-judul-1.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-1.svg | 512×512 (svg) | 11 KB | - |  |
| `assets/images/Desain-tanpa-judul-2-1.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-2-1.svg | 512×512 (svg) | 11 KB | - |  |
| `assets/images/Desain-tanpa-judul-2.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-2.png | 1600×1600 | 101 KB | - |  |
| `assets/images/Desain-tanpa-judul-2.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-2.svg | 512×512 (svg) | 11 KB | - |  |
| `assets/images/Desain-tanpa-judul-3.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-3.svg | 1600×1600 (svg) | 88 KB | - |  |
| `assets/images/Desain-tanpa-judul-4.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-4.png | 4000×2250 | 7.5 MB | - |  |
| `assets/images/Desain-tanpa-judul-4.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-4.svg | 512×512 (svg) | 2 KB | - |  |
| `assets/images/Desain-tanpa-judul-5.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-5.png | 2659×984 | 2.3 MB | - |  |
| `assets/images/Desain-tanpa-judul-5.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-5.svg | 512×512 (svg) | 20 KB | - |  |
| `assets/images/Desain-tanpa-judul-6.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-6.svg | 512×512 (svg) | 20 KB | - |  |
| `assets/images/Desain-tanpa-judul-7.png` | https://akkurkreasi.com/wp-content/uploads/2026/04/Desain-tanpa-judul-7.png | 1600×1600 | 220 KB | - |  |
| `assets/images/Desain-tanpa-judul-8.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-8.svg | 512×512 (svg) | 16 KB | - |  |
| `assets/images/Desain-tanpa-judul-9.png` | https://akkurkreasi.com/wp-content/uploads/2026/04/Desain-tanpa-judul-9.png | 1600×1600 | 137 KB | - |  |

### Activity / training photos (WhatsApp) (10)

| Local file | Source URL | Dimensions | Size | Used on | Flags |
|---|---|---|---|---|---|
| `assets/images/WhatsApp-Image-2025-01-23-at-19.49.29.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2025-01-23-at-19.49.29.jpeg | 1600×900 | 187 KB | - | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-02-08-at-15.44.31.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-08-at-15.44.31.jpeg | 1131×1600 | 93 KB | - | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-02-08-at-15.44.311.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-08-at-15.44.311.jpeg | 421×336 | 19 KB | - | WhatsApp image (recompressed); small (<800px) |
| `assets/images/WhatsApp-Image-2026-02-23-at-11.20.09-3.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.20.09-3.jpeg | 720×809 | 65 KB | - | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-02-23-at-11.47.58-4.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.58-4.jpeg | 1600×900 | 178 KB | - | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-03-05-at-17.12.24.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-05-at-17.12.24.jpeg | 1600×738 | 126 KB | - | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-03-05-at-17.12.25.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-05-at-17.12.25.jpeg | 1600×900 | 323 KB | - | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-06-02-at-21.28.08-1.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-02-at-21.28.08-1.jpeg | 1600×738 | 162 KB | - | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-06-07-at-16.35.16.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-07-at-16.35.16.jpeg | 1600×738 | 136 KB | - | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-06-07-at-16.35.18-1.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-07-at-16.35.18-1.jpeg | 1600×738 | 147 KB | - | WhatsApp image (recompressed) |

### ⚠ Attendance sheets (personal data; the 15 uploads are only 2 distinct images) (2)

| Local file | Source URL | Dimensions | Size | Used on | Flags |
|---|---|---|---|---|---|
| `assets/images/ABSEN-1-3.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-1-3.jpeg | 1130×1600 | 162 KB | - | attendance sheet: may contain personal data, do NOT publish |
| `assets/images/ABSEN-2-11.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-2-11.jpeg | 1178×1600 | 115 KB | - | attendance sheet: may contain personal data, do NOT publish |

### ⚠ Stock / third-party images (7)

| Local file | Source URL | Dimensions | Size | Used on | Flags |
|---|---|---|---|---|---|
| `assets/images/12131.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/02/12131.jpg | 617×360 | 34 KB | - | small (<800px) |
| `assets/images/1566ba83360d909ebacba6ecd10289bc-1.webp` | https://akkurkreasi.com/wp-content/uploads/2026/03/1566ba83360d909ebacba6ecd10289bc-1.webp | 550×550 | 39 KB | - | small (<800px) |
| `assets/images/abstract-technology-background-free-vector.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/02/abstract-technology-background-free-vector.jpg | 547×350 | 27 KB | - | small (<800px); stock/third-party: check license |
| `assets/images/contact-us-customer-support-hotline-600nw-2561218445.webp` | https://akkurkreasi.com/wp-content/uploads/2026/03/contact-us-customer-support-hotline-600nw-2561218445.webp | 600×315 | 17 KB | - | small (<800px); stock/third-party: check license |
| `assets/images/istockphoto-2188211582-612x612-2.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/istockphoto-2188211582-612x612-2.jpg | 612×306 | 16 KB | - | small (<800px); stock/third-party: check license |
| `assets/images/pngtree-digital-technology-of-hr-and-applicant-management-image_20736449.webp` | https://akkurkreasi.com/wp-content/uploads/2026/03/pngtree-digital-technology-of-hr-and-applicant-management-image_20736449.webp | 960×540 | 26 KB | - | stock/third-party: check license |
| `assets/images/sertifikasi-sdm.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/sertifikasi-sdm.jpg | 900×450 | 50 KB | - |  |

### Theme demo leftovers (pre-2026, not client content) (23)

| Local file | Source URL | Dimensions | Size | Used on | Flags |
|---|---|---|---|---|---|
| `assets/images/2020-08_demo-screenshot.jpg` | https://akkurkreasi.com/wp-content/uploads/2020/08/demo-screenshot.jpg | 1200×630 | 73 KB | - | theme demo/template leftover |
| `assets/images/cropped-favicon-free-img.png` | https://akkurkreasi.com/wp-content/uploads/2017/06/cropped-favicon-free-img.png | 512×512 | 6 KB | - | theme demo/template leftover |
| `assets/images/cropped-space-logo-free-img.png` | https://akkurkreasi.com/wp-content/uploads/2017/09/cropped-space-logo-free-img.png | 105×35 | 0 KB | - | theme demo/template leftover |
| `assets/images/default.png` | https://akkurkreasi.com/wp-content/uploads/2025/09/default.png | 48×64 | 0 KB | - | small (<800px); theme demo/template leftover |
| `assets/images/demo-screenshot.jpg` | https://akkurkreasi.com/wp-content/uploads/2022/08/demo-screenshot.jpg | 1200×630 | 70 KB | - | theme demo/template leftover |
| `assets/images/favicon-free-img.png` | https://akkurkreasi.com/wp-content/uploads/2017/06/favicon-free-img.png | 75×75 | 0 KB | - | theme demo/template leftover |
| `assets/images/footer-bg.jpg` | https://akkurkreasi.com/wp-content/uploads/2019/12/footer-bg.jpg | 1920×1080 | 98 KB | - | theme demo/template leftover; heavily compressed |
| `assets/images/logo-2.svg` | https://akkurkreasi.com/wp-content/uploads/2021/03/logo-2.svg | 143×80 (svg) | 8 KB | - | theme demo/template leftover |
| `assets/images/logo-3.svg` | https://akkurkreasi.com/wp-content/uploads/2021/03/logo-3.svg | 143×80 (svg) | 6 KB | - | theme demo/template leftover |
| `assets/images/logo-4.svg` | https://akkurkreasi.com/wp-content/uploads/2021/03/logo-4.svg | 143×80 (svg) | 6 KB | - | theme demo/template leftover |
| `assets/images/logo-5.svg` | https://akkurkreasi.com/wp-content/uploads/2021/03/logo-5.svg | 144×80 (svg) | 3 KB | - | theme demo/template leftover |
| `assets/images/pexels-sound-on-3756879.jpg` | https://akkurkreasi.com/wp-content/uploads/2020/09/pexels-sound-on-3756879.jpg | 640×958 | 43 KB | - | theme demo/template leftover |
| `assets/images/portfolio1.jpg` | https://akkurkreasi.com/wp-content/uploads/2020/06/portfolio1.jpg | 625×625 | 51 KB | - | small (<800px); theme demo/template leftover |
| `assets/images/portfolio2.jpg` | https://akkurkreasi.com/wp-content/uploads/2020/06/portfolio2.jpg | 625×625 | 53 KB | - | small (<800px); theme demo/template leftover |
| `assets/images/portfolio3.jpg` | https://akkurkreasi.com/wp-content/uploads/2020/06/portfolio3.jpg | 625×625 | 64 KB | - | small (<800px); theme demo/template leftover |
| `assets/images/portfolio4-1.jpg` | https://akkurkreasi.com/wp-content/uploads/2020/06/portfolio4-1.jpg | 625×625 | 58 KB | - | small (<800px); theme demo/template leftover |
| `assets/images/site-logo-white-1.png` | https://akkurkreasi.com/wp-content/uploads/2023/02/site-logo-white-1.png | 300×72 | 7 KB | - | theme demo/template leftover |
| `assets/images/site-logo-white.svg` | https://akkurkreasi.com/wp-content/uploads/2020/06/site-logo-white.svg | 100×100 (svg) | 5 KB | - | theme demo/template leftover |
| `assets/images/team-1.jpg` | https://akkurkreasi.com/wp-content/uploads/2020/01/team-1.jpg | 400×400 | 97 KB | - | small (<800px); theme demo/template leftover |
| `assets/images/team-2.jpg` | https://akkurkreasi.com/wp-content/uploads/2020/01/team-2.jpg | 400×400 | 96 KB | - | small (<800px); theme demo/template leftover |
| `assets/images/team-3.jpg` | https://akkurkreasi.com/wp-content/uploads/2020/01/team-3.jpg | 400×400 | 138 KB | - | small (<800px); theme demo/template leftover |
| `assets/images/testimonial.jpg` | https://akkurkreasi.com/wp-content/uploads/2020/08/testimonial.jpg | 60×60 | 2 KB | - | small (<800px); theme demo/template leftover |
| `assets/images/why-choose-us.jpg` | https://akkurkreasi.com/wp-content/uploads/2020/01/why-choose-us.jpg | 1000×667 | 493 KB | - | theme demo/template leftover |

### Other (5)

| Local file | Source URL | Dimensions | Size | Used on | Flags |
|---|---|---|---|---|---|
| `assets/images/11.svg` | https://akkurkreasi.com/wp-content/uploads/2026/03/11.svg | 512×512 (svg) | 2 KB | - |  |
| `assets/images/133.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/03/133.jpeg | 960×1280 | 142 KB | - |  |
| `assets/images/3xx4.jpg` | https://akkurkreasi.com/wp-content/uploads/2026/03/3xx4.jpg | 1449×1932 | 1.2 MB | - |  |
| `assets/images/c0a77fa8-f395-4d93-a48b-c5fd495601db.png` | https://akkurkreasi.com/wp-content/uploads/2026/03/c0a77fa8-f395-4d93-a48b-c5fd495601db.png | 864×1184 | 1.1 MB | - |  |
| `assets/images/q.jpeg` | https://akkurkreasi.com/wp-content/uploads/2026/03/q.jpeg | 736×1308 | 104 KB | - |  |

## Duplicates skipped (48)

These library items are byte-for-byte identical to a file already saved, so they were not saved again.

| Duplicate source URL | Same as local file |
|---|---|
| https://akkurkreasi.com/wp-content/uploads/2026/02/Logo-PT-AKKI.png | `assets/images/Logo-PT-AKKI.png` |
| https://akkurkreasi.com/wp-content/uploads/2026/02/gambar-2-pelatihan-dan-sertifikasi-msdm-act-consulting-1.jpg | `assets/images/gambar-2-pelatihan-dan-sertifikasi-msdm-act-consulting-1.jpg` |
| https://akkurkreasi.com/wp-content/uploads/2026/02/sertifikasi-sdm.jpg | `assets/images/sertifikasi-sdm.jpg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/11-1.png | `assets/images/11-2.png` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/1566ba83360d909ebacba6ecd10289bc.webp | `assets/images/1566ba83360d909ebacba6ecd10289bc-1.webp` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul-1.png | `assets/images/Desain-tanpa-judul-2.png` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/Desain-tanpa-judul.png | `assets/images/Desain-tanpa-judul-2.png` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-1.jpg | `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-7.jpg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-2.jpg | `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-7.jpg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-3.jpg | `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-7.jpg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-4.jpg | `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-7.jpg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-5.jpg | `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-7.jpg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-6.jpg | `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-7.jpg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002.jpg | `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0002-7.jpg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0003.jpg | `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0003-1.jpg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/PT-AKKUR-COVER-COURSE-LIST-2026_page-0011.jpg | `assets/images/PT-AKKUR-COVER-COURSE-LIST-2026_page-0011-1.jpg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.20.09-1.jpeg | `assets/images/WhatsApp-Image-2026-02-23-at-11.20.09-3.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.20.09-2.jpeg | `assets/images/WhatsApp-Image-2026-02-23-at-11.20.09-3.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.20.09.jpeg | `assets/images/WhatsApp-Image-2026-02-23-at-11.20.09-3.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.20.0988.jpeg | `assets/images/WhatsApp-Image-2026-02-23-at-11.20.0988-1.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.57-1.jpeg | `assets/images/WhatsApp-Image-2026-02-23-at-11.47.57-4.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.57-2.jpeg | `assets/images/WhatsApp-Image-2026-02-23-at-11.47.57-4.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.57-3.jpeg | `assets/images/WhatsApp-Image-2026-02-23-at-11.47.57-4.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.57.jpeg | `assets/images/WhatsApp-Image-2026-02-23-at-11.47.57-4.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.58-1-1.jpeg | `assets/images/WhatsApp-Image-2025-01-23-at-19.49.29.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.58-1-2.jpeg | `assets/images/WhatsApp-Image-2025-01-23-at-19.49.29.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.58-1-3.jpeg | `assets/images/WhatsApp-Image-2025-01-23-at-19.49.29.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.58-1-4.jpeg | `assets/images/WhatsApp-Image-2025-01-23-at-19.49.29.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.58-1.jpeg | `assets/images/WhatsApp-Image-2025-01-23-at-19.49.29.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.58-2.jpeg | `assets/images/WhatsApp-Image-2026-02-23-at-11.47.58-4.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.58-3.jpeg | `assets/images/WhatsApp-Image-2026-02-23-at-11.47.58-4.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-23-at-11.47.58.jpeg | `assets/images/WhatsApp-Image-2026-02-23-at-11.47.58-4.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/03/istockphoto-2188211582-612x612-1.jpg | `assets/images/istockphoto-2188211582-612x612-2.jpg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-1-1.jpeg | `assets/images/ABSEN-1-3.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-1-2.jpeg | `assets/images/ABSEN-1-3.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-1.jpeg | `assets/images/ABSEN-1-3.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-2-1.jpeg | `assets/images/ABSEN-2-11.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-2-10.jpeg | `assets/images/ABSEN-2-11.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-2-2.jpeg | `assets/images/ABSEN-2-11.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-2-3.jpeg | `assets/images/ABSEN-2-11.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-2-4.jpeg | `assets/images/ABSEN-2-11.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-2-5.jpeg | `assets/images/ABSEN-2-11.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-2-6.jpeg | `assets/images/ABSEN-2-11.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-2-7.jpeg | `assets/images/ABSEN-2-11.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-2-8.jpeg | `assets/images/ABSEN-2-11.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-2-9.jpeg | `assets/images/ABSEN-2-11.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/ABSEN-2.jpeg | `assets/images/ABSEN-2-11.jpeg` |
| https://akkurkreasi.com/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-07-at-16.35.18.jpeg | `assets/images/WhatsApp-Image-2026-06-07-at-16.35.18-1.jpeg` |

## Failed / not downloaded

- **No failed downloads.** All 196 media items fetched; every `-scaled` item resolved to its true original upload.
- Not downloaded on purpose: Google Fonts files (Poppins, Open Sans) are on fonts.gstatic.com, so only their names/URLs are recorded in `brand.json`; WordPress default-commenter Gravatar on the Hello-world post (placeholder, off-domain); plugin/theme UI icons under `/wp-content/plugins` and `/themes`.
- Popup #4423 content: deleted on the site (404), not recoverable via the public API.

## Low quality / needs attention

| Local file | Dimensions | Size | Used on site | Why |
|---|---|---|---|---|
| `assets/images/WhatsApp-Image-2025-01-23-at-19.46.27.jpeg` | 900×1600 | 106 KB | yes | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2025-01-23-at-19.46.28.jpeg` | 1600×1201 | 144 KB | yes | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-02-23-at-11.20.0988-1.jpeg` | 560×298 | 37 KB | yes | WhatsApp image (recompressed); small (<800px) |
| `assets/images/WhatsApp-Image-2026-02-23-at-11.47.57-4.jpeg` | 1280×720 | 124 KB | yes | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-05-25-at-16.55.36.jpeg` | 1600×738 | 171 KB | yes | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-06-02-at-21.28.08.jpeg` | 1600×738 | 201 KB | yes | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-06-03-at-21.04.00.jpeg` | 4080×2304 | 998 KB | yes | WhatsApp image (recompressed) |
| `assets/images/12131.jpg` | 617×360 | 34 KB | no | small (<800px) |
| `assets/images/1566ba83360d909ebacba6ecd10289bc-1.webp` | 550×550 | 39 KB | no | small (<800px) |
| `assets/images/WhatsApp-Image-2025-01-23-at-19.49.29.jpeg` | 1600×900 | 187 KB | no | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-02-08-at-15.44.31.jpeg` | 1131×1600 | 93 KB | no | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-02-08-at-15.44.311.jpeg` | 421×336 | 19 KB | no | WhatsApp image (recompressed); small (<800px) |
| `assets/images/WhatsApp-Image-2026-02-23-at-11.20.09-3.jpeg` | 720×809 | 65 KB | no | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-02-23-at-11.47.58-4.jpeg` | 1600×900 | 178 KB | no | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-03-05-at-17.12.24.jpeg` | 1600×738 | 126 KB | no | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-03-05-at-17.12.25.jpeg` | 1600×900 | 323 KB | no | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-06-02-at-21.28.08-1.jpeg` | 1600×738 | 162 KB | no | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-06-07-at-16.35.16.jpeg` | 1600×738 | 136 KB | no | WhatsApp image (recompressed) |
| `assets/images/WhatsApp-Image-2026-06-07-at-16.35.18-1.jpeg` | 1600×738 | 147 KB | no | WhatsApp image (recompressed) |
| `assets/images/abstract-technology-background-free-vector.jpg` | 547×350 | 27 KB | no | small (<800px) |
| `assets/images/contact-us-customer-support-hotline-600nw-2561218445.webp` | 600×315 | 17 KB | no | small (<800px) |
| `assets/images/default.png` | 48×64 | 0 KB | no | small (<800px) |
| `assets/images/footer-bg.jpg` | 1920×1080 | 98 KB | no | heavily compressed |
| `assets/images/istockphoto-2188211582-612x612-2.jpg` | 612×306 | 16 KB | no | small (<800px) |
| `assets/images/portfolio1.jpg` | 625×625 | 51 KB | no | small (<800px) |
| `assets/images/portfolio2.jpg` | 625×625 | 53 KB | no | small (<800px) |
| `assets/images/portfolio3.jpg` | 625×625 | 64 KB | no | small (<800px) |
| `assets/images/portfolio4-1.jpg` | 625×625 | 58 KB | no | small (<800px) |
| `assets/images/team-1.jpg` | 400×400 | 97 KB | no | small (<800px) |
| `assets/images/team-2.jpg` | 400×400 | 96 KB | no | small (<800px) |
| `assets/images/team-3.jpg` | 400×400 | 138 KB | no | small (<800px) |
| `assets/images/testimonial.jpg` | 60×60 | 2 KB | no | small (<800px) |

Worst offenders on the live site: `WhatsApp-Image-2026-02-23-at-11.20.0988-1.jpeg` (560×298, services "Ruang Pelatihan"). Ask the client for original camera photos of the training room and activities.

## Content that is not extractable as text

- 14 training-program posters (popups) and the 2026 course-catalog page images: all program names, syllabi and prices are inside images. To build real HTML program pages, get the source (Canva / the course-list PDF) or transcribe them.
- The 4 home "Fokus Layanan Kami" illustrations and the banner images (`Desain-tanpa-judul-*`) are Canva exports with text inside the image.
