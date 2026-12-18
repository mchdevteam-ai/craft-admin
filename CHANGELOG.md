# Changelog

All notable changes to CraftAdmin are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[semantic versioning](https://semver.org).

## [Unreleased]

## [1.1.0] - 2026-12-17

Parts for data-entry pages on phones and touch screens, carried back from the
first project built on the kit.

### Added

- Choice tiles (`choice-tiles`, `choice-tiles-3`, `choice-tiles-fill`): radio
  and checkbox answers as 48px buttons.
- Sticky action bar (`action-bar-sticky`, `action-bar-note`), with its height
  published as `--craftadmin-action-bar-height`.
- Rows as cards below 768px: `table-stack`, filled in by
  `data-craftadmin-table="stack"`, and `CraftAdmin.stackTables()`.
- Styles for the tools simple-datatables draws around a table (`datatable-*`).
- `table-dense-lg` for many-column tables on laptop screens.
- `check-done`, a green "done" tick for lists.
- `media-fit`, `scroll-panel` and `scroll-panel-lg`.
- `btn-icon-lg` and `btn-icon-outline`.
- `topbar-title` with full and short forms.
- `stat-pairs` and `stat-pair`.
- `alert-slot`; an empty `page-head` or `alert-slot` takes no room.
- `sidebar-wrap`: long menu names go onto a second line.
- "Phones and touch" documentation page.

### Fixed

- The sign-in cover no longer disables the submit button, which dropped the
  button's value from the posted form. A second submit is cancelled instead.

### Changed

- New logo: icon mark, single-colour mark and horizontal lockups for light and
  dark backgrounds, in `dist/img/`. Master files and PNG exports are in
  `brand/`.
- The brand name keeps the case written in the markup instead of being forced
  to uppercase.

## [1.0.0] - 2026-12-04

First release.

### Added

- Application shell: sidebar with icon rail and off-canvas drawer, pinned
  topbar, footer.
- Three themes (Default, Light, Dark), remembered per browser and applied
  before first paint. Themes gallery page.
- Bootstrap 5.3.9 compiled with the kit's tokens as Bootstrap variables.
- Components: stat tiles, card edge rules (top, left, gradient) with accent
  colours, status pills, filter bar, table variants (brand and navy headers,
  sticky header, sticky column, heat cells), stepper, detail list, tick list,
  activity feed, drop zone, one-time code input, chips, loaders, skeleton,
  empty state, icon buttons, brand modal header, notification menu.
- Three sign-in layouts: split card, single card, two panels. Password reveal
  and a progress cover for form submission.
- `craftadmin.js`: data-attribute API, `CraftAdmin` object, `craftadmin:theme`
  and `craftadmin:sidebar` events.
- Chart palette of five series for light and dark themes, checked for
  colour-blind separation.
- Demo and documentation pages with copyable code for every example.
- Self-hosted fonts and icons; no CDN requests.
