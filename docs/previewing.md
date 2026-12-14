# Previewing a change

For maintainers. See [Making a change](../CONTRIBUTING.md) for the full workflow.

## The preview page

`preview/index.html` loads the CSS and JS from the same folder tree, so it always shows your working copy. Open it in a browser to see your change. Once deployed, it's also live at <https://mdlutoronto.github.io/libguide-toolkit/preview/>.

## The Preview workflow

The **Preview** workflow runs when a pull request or a push to `main` changes `css/`, `js/` or `preview/`. You can also run it by hand from the **Actions** tab once it's on `main`. A branch with no pull request doesn't trigger it.

It uploads a **theme-preview** artifact with the page, the CSS and JS, and full-page screenshots at desktop and phone widths. To see it, open the run, download the artifact from the link in its summary, unzip it, and open `preview/index.html`. GitHub keeps the artifact for 90 days.

## Keeping the preview page up to date

The workflow never edits `preview/index.html`. The page always shows the CSS and JS from the same commit, so a change to an existing component (a colour, spacing, a hover effect) shows up with no edit to the page.

Edit `preview/index.html` yourself when you:

- **Add a class or component:** add an example that uses it.
- **Change a component's markup**, such as adding a wrapper element: update its example. Staff copy the markup from the page.
- **Add a CSS or JS file:** add its `<link>` or `<script>` tag, and an example that uses it.

The workflow fails if a file in `css/` or `js/` isn't linked from the page, and names the file. It can't tell whether a class has an example, so check that yourself.

The **HTML** block under each example is copied from the example when the page opens, so it always matches and needs no editing.

## In LibGuides

The preview page doesn't load LibGuides' own styles, so check the final look on a test page. GitHub Pages only publishes `stable`, so preview a branch inside LibGuides through [jsDelivr](https://www.jsdelivr.com/) using its commit ID:

```bash
git push origin my-branch
git rev-parse HEAD        # copy the commit ID
```

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/MDLutoronto/libguide-toolkit@COMMIT-ID/css/libguide.css">
```

Add that link to an unpublished LibGuides test page. If the page also loads the live stylesheet, put the preview link after it so its rules win.

Use the commit ID, not the branch name. jsDelivr caches branch URLs for up to 12 hours and browsers keep them for up to 7 days, so a branch URL can show old files. A commit URL is new for every commit.

For quick tweaks without pushing anything, use your browser's DevTools on the live guide. In Chrome or Edge, **Sources → Overrides** lets you replace `libguide.css` with a local copy that only you see.
