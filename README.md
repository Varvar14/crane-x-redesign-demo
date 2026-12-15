# IKSCRANE / Crane-X — redesign demo

Public visual demo of the v1 redesign: laser splash → industrial hero → offer funnel.

- Brand: **IKSCRANE**
- Stack: static HTML/CSS/JS
- Live: https://varvar14.github.io/crane-x-redesign-demo/
- Splash: full-viewport **black** (blends with laser video); entire frame via `object-fit: contain` — no crop, no inset screen; Skip + KP at top so bottom laser title is clear; hard-cap ~4.8s; respects `prefers-reduced-motion`

## Pages

- `index.html` — homepage with splash
- `contacts.html` — КП form stub (honest client-side success)
- `arenda.html` — rental stub (what’s included → tonnage → risk → CTA)

## Local preview

```bash
npx --yes serve . -l 4173
```

## Splash

- Autoplays muted laser MP4 on homepage load
- Stage centered, max ~30% of viewport (letterboxed dark full-screen)
- Optional logo mark above the stage
- **Пропустить** (Skip), Esc, or background click after 0.8s
- Overlay CTA **Получить КП** → `contacts.html`
- Reduced motion: short poster pause, no video

## Logo

- `assets/img/logo.png` — chrome/orange X with tower crane + hardhat + banner «АРЕНДА. СЕРВИС. ПРОДАЖА»
- Source copy: `assets/img/logo-ikscrane-x.jpg`
- Used in header, footer, splash, favicon

## Image attribution

Stock crane photos in `assets/img/` (hero, catalog cards, section bands) are royalty-free images from **Unsplash**, **Pexels**, and **Pixabay**, used for this non-commercial redesign demo. Filenames preserve source family (`model-*.jpg`, `section-*.jpg`, `hero.jpg`). Replace with own site photography for production.
