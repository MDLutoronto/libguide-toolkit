# libguide-toolkit

Reusable styles and components for LibGuides, such as buttons, card grids, callouts and accordions.

## Add it to a guide

Paste these into the guide's custom JS/CSS (once per guide), or at the top of a content box:

To only import the CSS (for example, if you don't need accordions):
```html
<link rel="stylesheet" href="https://mdlutoronto.github.io/libguide-toolkit/css/libguide.css">
```

To import both CSS and JavaScript (for example, if you need accordions):
```html
<link rel="stylesheet" href="https://mdlutoronto.github.io/libguide-toolkit/css/libguide.css">
<script src="https://mdlutoronto.github.io/libguide-toolkit/js/accordion.js"></script>
```

The script is only needed on pages with accordions.

## Find a component

The [preview page](https://mdlutoronto.github.io/libguide-toolkit/preview/) shows every component, with the HTML to copy into your guide.

Choosing a colour? Use the [U of T brand colours](docs/brand-colours.md).

## For maintainers

- [Making a change](docs/contributing.md): files, branches, steps and checks
- [Previewing a change](docs/previewing.md): the preview page, the Preview workflow, and testing in LibGuides
- [Deploying and rolling back](docs/deploying.md)
