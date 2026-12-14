# IKSCRANE / Crane-X — redesign demo

Public visual demo of the v1 redesign: laser splash → industrial hero → offer funnel.

- Brand: **IKSCRANE**
- Stack: static HTML/CSS/JS
- Splash: plays on every load (demo mode); Skip + «Получить КП» on overlay; hard-cap 4s; respects `prefers-reduced-motion`

## Pages

- `index.html` — homepage with splash
- `contacts.html` — КП form stub (honest client-side success)
- `arenda.html` — thin rental stub

## Local preview

```bash
npx --yes serve . -l 4173
```

## Splash

- Autoplays muted laser MP4 on homepage load
- **Пропустить** (Skip), Esc, or background click after 0.8s
- Overlay CTA **Получить КП** → `contacts.html`
- Reduced motion: short poster pause, no video
