# Making a change

For maintainers. To use the components in a guide, see the [README](README.md).

## Files

| File | What it does |
|---|---|
| `css/libguide.css` | Shared styles: buttons, resource items, card grids, callouts, accordions, headings and heading anchor links |
| `js/accordion.js` | Opens and closes `.accordion` sections inside an `.accordion-container` when their `.accordion-header` is clicked |
| `preview/index.html` | A page showing every component, with its HTML to copy. When you add a component, add an example here. |
| `docs/` | The other maintainer guides, and [`brand-colours.md`](docs/brand-colours.md): the U of T brand palette and its usage rules, with a link to the source. Check it before choosing a colour. |
| `.nojekyll` | Tells GitHub Pages to publish the files as they are, without a Jekyll build. Keep it. |

## Branches

| Branch | Purpose |
|---|---|
| `main` | Development. Open pull requests against `main`. Nothing on `main` is live. |
| `stable` | Live. GitHub Pages publishes this branch, so every guide that links these files uses it. |

`stable` is protected by two repository rulesets (**Settings → Rules → Rulesets**):

- Only repository admins and maintainers can push to it.
- Nobody can force-push to it or delete it, admins included.

## Steps

1. Create a branch from `main` and make your change. If it adds a component or a file, or changes a component's markup, update `preview/index.html` too (see [Keeping the preview page up to date](docs/previewing.md#keeping-the-preview-page-up-to-date)).
2. Preview it (see [Previewing a change](docs/previewing.md)).
3. Open a pull request into `main` and merge it.
4. Deploy it to `stable` (see [Deploying](docs/deploying.md)).

## Checks

The **Validate** workflow runs on every pull request and every push to `main`:

- **JavaScript:** `node --check` catches syntax errors in `js/*.js`.
- **CSS:** [Stylelint](https://stylelint.io/) catches syntax errors, unknown properties, invalid values, invalid hex colours, empty blocks and duplicate properties or selectors. The rules are in `.stylelintrc.json`.

Only deploy a commit whose checks passed. To run the CSS check locally (Node 24.15 or newer): `npx stylelint@18 "css/**/*.css"`.
