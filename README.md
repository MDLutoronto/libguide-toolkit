# libguide-toolkit
Reusable elements in LibGuides: shared CSS and JavaScript, served from GitHub Pages.

## Files

| File | What it does |
|---|---|
| `css/libguide.css` | Shared styles: buttons, resource items, accordions, headings and heading anchor links |
| `js/accordion.js` | Opens and closes `.accordion` sections when their `.accordion-header` is clicked |

## Using them in a LibGuide

Paste these into the guide's custom JS/CSS (once per guide), or at the top of a content box:

```html
<link rel="stylesheet" href="https://mdlutoronto.github.io/libguide-toolkit/css/libguide.css">
<script src="https://mdlutoronto.github.io/libguide-toolkit/js/accordion.js"></script>
```

The script is only needed on pages with accordions.

## Updating

Changes pushed to `main` go live on every guide that links these files, usually within about 10 minutes (GitHub Pages caching).
