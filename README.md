# libguide-toolkit
Reusable elements in LibGuides: shared CSS and JavaScript, served from GitHub Pages.

## Files

| File | What it does |
|---|---|
| `css/libguide.css` | Shared styles: buttons, resource items, card grids, callouts, accordions, headings and heading anchor links |
| `js/accordion.js` | Opens and closes `.accordion` sections when their `.accordion-header` is clicked |
| `preview/index.html` | A page showing every component, with its HTML to copy. When you add a component, add an example here. |
| `docs/brand-colours.md` | The U of T brand palette and its usage rules, with a link to the source. Check it before choosing a colour. |
| `.nojekyll` | Tells GitHub Pages to publish the files as they are, without a Jekyll build. Keep it. |

## Using them in a LibGuide

Paste these into the guide's custom JS/CSS (once per guide), or at the top of a content box:

```html
<link rel="stylesheet" href="https://mdlutoronto.github.io/libguide-toolkit/css/libguide.css">
<script src="https://mdlutoronto.github.io/libguide-toolkit/js/accordion.js"></script>
```

The script is only needed on pages with accordions.

## Branches

| Branch | Purpose |
|---|---|
| `main` | Development. Open pull requests against `main`. Nothing on `main` is live. |
| `stable` | Live. GitHub Pages publishes this branch, so every guide that links these files uses it. |

`stable` is protected by two repository rulesets (**Settings → Rules → Rulesets**):

- Only repository admins and maintainers can push to it.
- Nobody can force-push to it or delete it, admins included.

## Making a change

1. Create a branch from `main` and make your change. If it adds a component or a file, or changes a component's markup, update `preview/index.html` too (see [Keeping the preview page up to date](#keeping-the-preview-page-up-to-date)).
2. Preview it (see below).
3. Open a pull request into `main` and merge it.
4. Deploy it to `stable` (see below).

## Checks

The **Validate** workflow runs on every pull request and every push to `main`:

- **JavaScript:** `node --check` catches syntax errors in `js/*.js`.
- **CSS:** [Stylelint](https://stylelint.io/) catches syntax errors, unknown properties, invalid values, invalid hex colours, empty blocks and duplicate properties or selectors. The rules are in `.stylelintrc.json`.

Only deploy a commit whose checks passed. To run the CSS check locally (Node 24.15 or newer): `npx stylelint@18 "css/**/*.css"`.

## Previewing a change

### The preview page

`preview/index.html` loads the CSS and JS from the same folder tree, so it always shows your working copy. Open it in a browser to see your change. Once deployed, it's also live at <https://mdlutoronto.github.io/libguide-toolkit/preview/>.

### The Preview workflow

The **Preview** workflow runs when a pull request or a push to `main` changes `css/`, `js/` or `preview/`. You can also run it by hand from the **Actions** tab once it's on `main`. A branch with no pull request doesn't trigger it.

It uploads a **theme-preview** artifact with the page, the CSS and JS, and full-page screenshots at desktop and phone widths. To see it, open the run, download the artifact from the link in its summary, unzip it, and open `preview/index.html`. GitHub keeps the artifact for 90 days.

### Keeping the preview page up to date

The workflow never edits `preview/index.html`. The page always shows the CSS and JS from the same commit, so a change to an existing component (a colour, spacing, a hover effect) shows up with no edit to the page.

Edit `preview/index.html` yourself when you:

- **Add a class or component:** add an example that uses it.
- **Change a component's markup**, such as adding a wrapper element: update its example. Staff copy the markup from the page.
- **Add a CSS or JS file:** add its `<link>` or `<script>` tag, and an example that uses it.

The workflow fails if a file in `css/` or `js/` isn't linked from the page, and names the file. It can't tell whether a class has an example, so check that yourself.

The **HTML** block under each example is copied from the example when the page opens, so it always matches and needs no editing.

### In LibGuides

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

## Deploying

From an up-to-date `main`:

```bash
git switch main
git pull
git push origin main:stable
```

The push only succeeds if `stable` can move forward to `main` without losing commits.

GitHub replies with `Bypassed rule violations for refs/heads/stable` and `Cannot update this protected ref`. This is expected: you're an admin or maintainer, so the push-restriction ruleset lets you through and logs it. The push worked if the last line shows `main -> stable`.

- GitHub Pages rebuilds in under a minute. Check the build in the **Actions** tab, or with `gh run list -R MDLutoronto/libguide-toolkit -L 1`.
- Browsers and GitHub's CDN can keep the old files for up to 10 minutes. Hard-refresh the guide (Ctrl+Shift+R) to see your change sooner.
- Optionally, tag the release so you can find it later: `git tag v1.1.0 && git push origin v1.1.0`.

## Rolling back

Revert the bad commit on `main`, then deploy again:

```bash
git switch main
git pull
git revert COMMIT-ID
git push origin main
git push origin main:stable
```

Force-pushing `stable` back to an older commit is blocked, so always roll back with a revert.
