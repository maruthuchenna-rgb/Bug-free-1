# Stackly Medical Diagnostic Center — Website

A complete, responsive, premium medical diagnostic center website built with
plain HTML, CSS and JavaScript (no build step required).

## Design system

- **Palette:** teal/aqua (`--primary #0C8FA3`, `--accent #14B8D4`, `--secondary #DFF7FB`, `--dark #0E3B44`) as specified in the brief.
- **Type:** Manrope (display/headings), Inter (body), IBM Plex Mono (data, eyebrows, stats) — loaded from Google Fonts.
- **Signature motif:** a recurring animated ECG waveform (`.ecg-line`) used as a section divider, tying every page back to "diagnostics."
- **Effects:** glassmorphism cards, soft gradients, floating hero imagery, AOS.js scroll reveals, animated counters, Chart.js dashboard charts.

## How to view it

Just open `index.html` in a browser — everything is static, no server or build tools needed.
For the smoothest experience (some browsers restrict local `fetch`/relative paths), serve the folder locally:

```bash
cd stackly-medical-center
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Pages

| File | Description |
|---|---|
| `index.html` | Home — hero, stats, services preview, why-us, testimonials, CTA |
| `about.html` | Who we are, mission/vision, values, doctors, gallery with lightbox |
| `services.html` | 6 service cards, why-choose-services checklist |
| `blog.html` | Blog grid, search/categories/recent-posts sidebar, pagination |
| `contact.html` | Contact cards, validated form, embedded map |
| `login.html` | Split-layout login with Admin/Doctor role redirect |
| `signup.html` | Account creation with Admin/Doctor role selection |
| `admin-dashboard.html` | Sidebar, KPI widgets, charts, appointments table, activity feed |
| `doctor-dashboard.html` | Sidebar, KPI widgets, chart, patient table, medical notes |
| `404.html` | Medical-themed error page |

## Auth flow (front-end demo only)

`login.html` / `signup.html` use `assets/js/auth.js` to validate fields and redirect
based on the selected role:
- **Admin** → `admin-dashboard.html`
- **Doctor** → `doctor-dashboard.html`

"Forgot password," Google/Facebook login, and all footer social icons redirect to `404.html`.

⚠️ There is no real backend — no data is persisted or authenticated. Wire up
`auth.js` to a real API before using this in production.

## Images

Photography uses [Lorem Picsum](https://picsum.photos) (`picsum.photos/seed/...`),
a placeholder service built on curated Unsplash-sourced stock photography.
Swap any `<img src="https://picsum.photos/seed/...">` for your own photos in
`assets/images/` before launch — the seeds in the URLs describe what each image
should be (e.g. `stackly-doctor-team`, `dr-anjali-rao`).

## Libraries used (via CDN)

- [AOS.js](https://michalsnik.github.io/aos/) — scroll animations
- [Chart.js](https://www.chartjs.org/) — dashboard charts
- Google Fonts — Manrope, Inter, IBM Plex Mono

## File structure

```
stackly-medical-center/
├── index.html, about.html, services.html, blog.html, contact.html
├── login.html, signup.html, admin-dashboard.html, doctor-dashboard.html, 404.html
├── assets/
│   ├── css/  style.css · dashboard.css · responsive.css
│   ├── js/   main.js · dashboard.js · auth.js
│   └── images/ (place production photography here)
└── README.md
```

## Notes / next steps

- Replace placeholder phone number (`+91 XXXXX XXXXX`) with a real number.
- Replace the embedded Google Map query with your exact address/coordinates.
- Connect the contact form and newsletter form to a real email/CRM endpoint.
- Connect `auth.js` to a real authentication backend before going live.
