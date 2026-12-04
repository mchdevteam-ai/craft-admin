# Changelog

All notable changes to CraftAdmin are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[semantic versioning](https://semver.org).

## [Unreleased]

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
