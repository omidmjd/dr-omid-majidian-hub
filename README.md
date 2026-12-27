# Dr. Omid Majidian — Urology Education Hub

A bilingual (Persian / English) patient-education website for **Dr. Omid Majidian**, board-certified urologist and Assistant Professor of Urology at Ardabil University of Medical Sciences.

Built as a static site with plain HTML, CSS and JavaScript — no build step, no frameworks, no external dependencies beyond Google Fonts.

## Open the site

Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari).

For nicer URLs and reliable "copy link" sharing, serve the folder locally:

```powershell
cd "C:\Users\EMPIRE\Documents\Default Project\dr-omid-majidian-hub"
python -m http.server 8080
# then open http://localhost:8080
```

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home: hero, health topics, featured guides, surgical videos, about, research & contact |
| `articles.html` | Article library with live search + category filters (supports `?cat=stones` etc.) |
| `article.html?slug=...` | Article reader with key takeaways, table of contents, FAQ and related articles |

## Features

- **Persian (RTL) + English (LTR)** toggle with saved preference (`localStorage`); add `?lang=en` or `?lang=fa` to any URL to force a language.
- **9 patient-education articles** in both languages, covering:
  - BPH / enlarged prostate
  - Kidney stones
  - Blood in urine (hematuria)
  - Prostate cancer screening & PSA
  - Urinary tract infections
  - Varicocele & male fertility
  - Ureteral stents after surgery
  - Undescended testis in children
  - Testicular self-examination
- Search and category filtering on the article library.
- Reading progress bar, copy-link sharing, sticky table of contents and collapsible FAQs on article pages.
- Fully responsive layout with mobile navigation and reduced-motion support.
- Links to public profiles: ORCID, ResearchGate, Instagram, YouTube and Doctoreto booking.

## Project structure

```
dr-omid-majidian-hub/
├── index.html
├── articles.html
├── article.html
├── assets/
│   ├── css/styles.css      # all styles, design tokens at the top
│   ├── js/app.js           # language switch, rendering, filters, reader
│   ├── js/data.js          # bilingual articles + categories (edit content here)
│   └── img/favicon.svg
└── README.md
```

## Editing content

All article content lives in `assets/js/data.js`:

- `URO_CATEGORIES` — topic tiles (id, icon, Persian/English name and description).
- `URO_ARTICLES` — each article has `slug`, `category`, `read` (minutes), `date`, `title`, `excerpt`, `takeaways`, `body` (HTML) and `faq`.

To publish a new article, copy an existing object and change the `slug` (used in `article.html?slug=...`). Body HTML supports `<h2>`, `<p>`, `<ul>/<ol>`, `<strong>` and `<div class="note">…</div>` callouts; the table of contents is generated automatically from the `<h2>` headings.

## Publishing

Upload the folder to any static host — GitHub Pages, Netlify, Cloudflare Pages or your own domain. No server code is required.

## Contact information used (public sources)

- Department of Urology, Ardabil University of Medical Sciences, Ardabil, Iran
- Imam Reza Hospital, Ardabil (per the Paziresh24 directory listing)
- Emails: `o.majidian@arums.ac.ir`, `omidmajidi387@yahoo.com`
- Booking: [Doctoreto](https://doctoreto.com/doctor/dr-omid-majidian/MzKPAN) · [Paziresh24](https://www.paziresh24.com/s/ardabil/urology/)
- Video: [YouTube — Dr omid majidian urology surgery](https://www.youtube.com/channel/UCbz-Y3Lj0A0E9P-pY4FkfPw)

Please confirm clinic hours, address and booking details with the doctor's office before publishing.

## Medical disclaimer

The content is for general patient education only and is not a substitute for professional medical advice, diagnosis or treatment. Readers with concerning symptoms should seek medical care promptly.
