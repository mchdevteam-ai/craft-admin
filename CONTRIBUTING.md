# Contributing

## Setting up

```sh
npm install
npm run serve
```

This builds the kit, watches `src/` and serves the demo at
http://localhost:8080/demo/.

## Where things live

- `src/scss/_tokens.scss` holds every brand value. Nothing else hard-codes a
  brand colour or font.
- `src/scss/components/` has one file per component. Each starts with a short
  comment and a markup example.
- `src/pages/` holds the demo pages. Shared chrome is in `src/pages/partials/`.
- `dist/` and `demo/` are build output. Do not edit them by hand; edit `src/`
  and run `npm run build`, then commit the output with the change.

## Adding a component

1. Add `src/scss/components/_name.scss` and import it in
   `src/scss/craftadmin.scss`.
2. Read colours from CSS custom properties (`--bs-*`, `--craftadmin-*`) so the
   component follows the theme.
3. Add an example to a demo page, wrapped in `<!-- example -->` and
   `<!-- /example -->`. The build adds the Code panel.
4. Check it in all three themes and at 320px, 768px and 1440px.

## Conventions

- Two-space indentation, no tabs.
- Class names are lowercase with hyphens, prefixed by the component:
  `stat`, `stat-label`, `stat-value`.
- State is never shown by colour alone.
- Demo content is synthetic and generic. No real names, identifiers or data.

## Releasing

1. Update `version` in `package.json`, the banners in
   `src/scss/craftadmin.scss` and `src/js/craftadmin.js`, and the footer
   partial.
2. Add the release to `CHANGELOG.md`.
3. Run `npm run build` and commit.
4. Tag the commit `vX.Y.Z` and push the tag.
