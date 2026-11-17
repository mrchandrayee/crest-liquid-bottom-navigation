# CREST — Liquid Bottom Navigation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/crest-liquid-bottom-navigation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Runnable HTML/CSS/JavaScript recreation of the uploaded **5.07-second** screen recording (720 × 1280, 30 fps).

## Run
1. Extract `crest-liquid-bottom-navigation.zip`.
2. Open `index.html` in Chrome, Edge, Firefox or Safari.
3. Click any of the five icons in the purple pill.
4. The title/subtitle and active icon update; the liquid marker follows the selected tab.

No npm install, build tool, backend, or API key is required.

Optional local server:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

## What the video shows

A minimalist dark-purple mobile navigation demo branded **CREST**. The top browser-like bar reads `CREST — HTML CSS JS` and `localhost / crest`.

The centre copy changes with the selected navigation item:
- **Home** — “Everything, in one place.”
- **Messages** — “Three unread. All of them polite.”
- **Profile** — “You, as the system sees you.”

Five icon tabs appear in a floating purple pill:
1. Home
2. Messages (unread indicator)
3. Files
4. Notifications (small notification indicator)
5. Profile

A small hint below says “Pick a tab — watch the bottom edge.” Three small dots sit underneath. At the bottom are three code preview panels labelled `index.html`, `style.css` and `app.js`.

## Readable source fragments transcribed from the video

The original code panels are small, but these fragments are legible when enlarged. Formatting is normalized.

### `index.html`
```html
<!-- ONE disc, drawn twice:
     as ink, and as a hole in
     the outline it replaces -->
<mask id="cm-home-cut">
  <rect fill="#fff" />
  <circle class="ic__cut" />
</mask>

<g class="ic__line"
   mask="url(#cm-home-cut)">

  <circle class="ic__flood"
    mask="url(#cm-home)" />
</g>
```

### `style.css`
```css
/* both copies carry the SAME
   scale, so the liquid level
   is one edge, never two */
.ic__flood, .ic__cut {
  transform: scale(var(--k));
  transform-origin: 12px 24px;
}

/* every length is a fraction
   of ONE token: the pitch */
:root {
  --bar-h: calc(var(--pitch)
    * 1.19);
}
```

### `app.js`
```js
// a moving body of liquid
// cannot hold a peak — speed
// flattens it, and the height
// spring lags behind that:
const q = Math.abs(v) / V_MAX;

front = hillW * (1 - .50 * q);
back  = hillW * (1 + .85 * q);
hT    = hillH * (1 - .32 * q);

hv += (K*(hT - h) - C*hv) * dt;
h  += hv * dt;
```

These are visible excerpts, not the complete original application. The supplied app.js implements a related spring-following liquid marker with plain JavaScript and CSS. The original helper variables/functions and full icon mask definitions are not all shown in the video.

## Implemented
- Five selectable bottom-navigation tabs.
- Animated liquid marker follows the selected icon with a damped spring.
- Active icon fill/colour state and unread/notification dots.
- Home, Messages, Files, Notifications and Profile title/subtitle states.
- Three lower pagination dots for Home / Messages / Profile.
- Arrow-key navigation and focus handling.
- Responsive layout for mobile and desktop.
- Respects reduced-motion preference.

## Project files
- `index.html` — screen layout, SVG icons and visible code preview panels.
- `styles.css` — dark purple theme, pill navigation, liquid marker and responsive layout.
- `app.js` — tab state and spring animation.
- `README.md` — source fragments and run guide.

## Accuracy / limitations
This is a screen-based recreation, not the original CREST source repository. The code snippets above are transcribed from the visible code cards. Other implementation details are reconstructed to make the interaction runnable. The video does not show backend or application data; this demo is a standalone navigation component.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
