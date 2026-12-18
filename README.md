<a href="https://mchdevteam-ai.github.io/craft-admin/">
  <img src=".github/images/banner.png" alt="CraftAdmin: a dashboard kit built on Bootstrap 5.3. One shell, one set of components, three themes.">
</a>

<p align="center">
  <a href="https://mchdevteam-ai.github.io/craft-admin/"><b>Live demo</b></a>
  &nbsp;·&nbsp;
  <a href="https://mchdevteam-ai.github.io/craft-admin/demo/docs-start.html">Getting started</a>
  &nbsp;·&nbsp;
  <a href="https://mchdevteam-ai.github.io/craft-admin/demo/docs-layout.html">Layout</a>
  &nbsp;·&nbsp;
  <a href="https://mchdevteam-ai.github.io/craft-admin/demo/components.html">Components</a>
  &nbsp;·&nbsp;
  <a href="https://mchdevteam-ai.github.io/craft-admin/demo/docs-javascript.html">JavaScript</a>
  &nbsp;·&nbsp;
  <a href="https://mchdevteam-ai.github.io/craft-admin/demo/docs-customise.html">Customising</a>
  &nbsp;·&nbsp;
  <a href="https://mchdevteam-ai.github.io/craft-admin/demo/themes.html">Themes</a>
  &nbsp;·&nbsp;
  <a href="CHANGELOG.md">Changelog</a>
</p>

> **CraftAdmin 2 is in the works.** A more modern design on the same colours
> and typefaces is being built in
> [mchdevteam-ai/craft-admin-2](https://github.com/mchdevteam-ai/craft-admin-2).
> It is a preview and not yet final; this repository remains the settled
> version.

**On this page:**
[Why](#why-craftadmin) · [Features](#features) · [Screenshots](#screenshots) ·
[Quick start](#quick-start) · [Layout](#layout) · [Themes](#themes) ·
[Components](#components) · [JavaScript](#javascript) · [Customising](#customising) ·
[Responsive behaviour](#responsive-behaviour) · [Accessibility](#accessibility) ·
[Building from source](#building-from-source) · [Roadmap](#roadmap) · [Licence](#licence)

## Why CraftAdmin

A team that builds several internal dashboards usually ends up with several
copies of the same sidebar, the same theme switch and the same table styles,
each drifting a little from the others. CraftAdmin is that shared layer pulled
out into one versioned kit. A new dashboard starts from the starter page and
looks like the rest from its first commit; a fix to the shell is made once.

It is deliberately small in scope. It is not a framework and has no opinion on
the backend. It is compiled CSS, a 4 KB script, fonts and plain HTML, and it
works the same under Flask, Django, PHP, Laravel, Node, .NET or static files.

## Features

<table>
<tr>
<td width="50%" valign="top">

**Shell**

- Sidebar with headings, badges and collapsible groups. It collapses to a
  72px icon rail on wide screens and becomes an off-canvas drawer below 992px.
- Pinned topbar with a slot for search or filters, action buttons and a user
  menu.
- Sidebar and theme state are saved per browser and restored before first
  paint, so pages never flash the wrong state.

</td>
<td width="50%" valign="top">

**Look**

- Three themes: Default (graphite sidebar on a light page), Light and Dark.
- Stock Bootstrap components already match, because the kit's tokens are
  compiled in as Bootstrap variables rather than layered on as overrides.
- A five-series chart palette for light and dark, checked for colour-blind
  separation.

</td>
</tr>
<tr>
<td width="50%" valign="top">

**Components Bootstrap does not have**

- Stat tiles and cards with a coloured rule on the top or the left edge.
- Status pills, filter bar, stepper, activity feed, detail and tick lists.
- Table variants: brand and navy headers, sticky header, sticky first column,
  heat-map cells.
- Drop zone, one-time code input, chips, loaders, skeletons, empty state.
- Three sign-in layouts, with password reveal and a submit progress cover.

</td>
<td width="50%" valign="top">

**Practical**

- Self-contained: Bootstrap, Bootstrap Icons and the fonts are bundled. No CDN
  requests and no jQuery.
- Responsive from 320px to ultra-wide, with sizes in `rem`.
- Documentation with copyable code under every example.
- 279 KB of CSS minified (40 KB gzipped, Bootstrap included) and a 4 KB
  script.

</td>
</tr>
</table>

## Screenshots

| Default | Light | Dark |
|---|---|---|
| ![Default theme](.github/images/dashboard.png) | ![Light theme](.github/images/dashboard-light.png) | ![Dark theme](.github/images/dashboard-dark.png) |

| Cards and tiles | Components | Tables |
|---|---|---|
| ![Stat tiles and cards with top and left edge rules](.github/images/cards.png) | ![Buttons, status pills, lists and feed](.github/images/components.png) | ![Filter bar and task list](.github/images/tables.png) |

| Sign-in | Documentation |
|---|---|
| ![Split-card sign-in page](.github/images/sign-in.png) | ![Layout documentation page with code samples](.github/images/docs.png) |

![The dashboard on a tablet and on a phone, with the sidebar drawer open](.github/images/devices.png)

## Quick start

1. Copy the `dist` folder into your project's static files.
2. Include the files. A complete minimal page:

   ```html
   <!doctype html>
   <html lang="en">
   <head>
     <meta charset="utf-8">
     <meta name="viewport" content="width=device-width, initial-scale=1">
     <title>My dashboard</title>
     <link rel="stylesheet" href="dist/vendor/bootstrap-icons/bootstrap-icons.min.css">
     <link rel="stylesheet" href="dist/css/craftadmin.min.css">
     <script src="dist/js/craftadmin.min.js"></script>
   </head>
   <body class="app">
     <aside class="app-sidebar" id="app-sidebar"> ... </aside>

     <div class="app-main">
       <header class="app-topbar"> ... </header>
       <main class="app-content"> ... </main>
       <footer class="app-footer"> ... </footer>
     </div>

     <script src="dist/vendor/bootstrap/bootstrap.bundle.min.js"></script>
   </body>
   </html>
   ```

3. Or skip the typing: copy [`demo/starter.html`](demo/starter.html), which is
   the full shell with an empty content area, and use it as your base template.

Two rules:

- Keep `craftadmin.min.js` in the `<head>` without `defer`. It restores the
  saved theme and sidebar state before the page is drawn.
- Do not load Bootstrap's own CSS as well. It is already compiled into
  `craftadmin.min.css`.

| File in `dist/` | What it is |
|---|---|
| `css/craftadmin.min.css` | Bootstrap 5.3 with the kit's tokens, the shell and the components |
| `js/craftadmin.min.js` | Theme switching, sidebar rail and drawer |
| `vendor/bootstrap/` | Bootstrap's JavaScript bundle (dropdowns, modals, tabs, toasts) |
| `vendor/bootstrap-icons/` | The icon font used in the examples; any icon set works |
| `fonts/` | Montserrat and Lato, self-hosted |

## Layout

A sidebar link is an anchor with an icon and a label:

```html
<ul class="sidebar-menu">
  <li>
    <a class="sidebar-link active" href="/" aria-current="page">
      <i class="bi bi-speedometer2"></i><span class="sidebar-text">Dashboard</span>
    </a>
  </li>
  <li>
    <a class="sidebar-link" href="/tasks">
      <i class="bi bi-list-check"></i><span class="sidebar-text">Tasks</span>
      <span class="sidebar-badge">18</span>
    </a>
  </li>
</ul>
```

The only thing a backend has to do for the shell is put `active` on the current
page's link:

```
Flask / Jinja   class="sidebar-link{{ ' active' if request.endpoint == 'main.tasks' }}"
Django          class="sidebar-link{% if request.resolver_match.url_name == 'tasks' %} active{% endif %}"
PHP             class="sidebar-link<?= $page === 'tasks' ? ' active' : '' ?>"
```

Because the sidebar is plain markup, a menu held in a database or a config file
is just a loop that prints these links. Collapsible groups, the brand block,
the topbar and the page head are covered in the
[Layout documentation](https://mchdevteam-ai.github.io/craft-admin/demo/docs-layout.html).

## Themes

| Theme | Looks like | Set on `<html>` |
|---|---|---|
| Default | Graphite sidebar, light page | `data-craftadmin-theme="default"` |
| Light | Light sidebar, light page | `data-craftadmin-theme="light"` |
| Dark | Everything dark, in a soft charcoal | `data-craftadmin-theme="dark"` |

The script keeps Bootstrap's own `data-bs-theme` in step, so Bootstrap
components follow the theme without extra work. A user's choice is remembered
in the browser. To start a project on a particular theme, set the attribute in
your base template.

A theme is a block of CSS that reassigns the kit's custom properties. Adding
one takes three small steps, described on the
[Themes page](https://mchdevteam-ai.github.io/craft-admin/demo/themes.html).

## Components

Everything in Bootstrap 5.3 is available. The kit adds the following; each has
live examples with code on the linked page.

| Component | Main classes | Examples |
|---|---|---|
| Stat tile | `stat`, `stat-label`, `stat-value`, `stat-meta`, `stat-icon`, `stat-start`, `stat-sm` | [Cards](https://mchdevteam-ai.github.io/craft-admin/demo/cards.html) |
| Card edges | `card-accent`, `card-accent-start`, `card-accent-brand`, `card-header-split` | [Cards](https://mchdevteam-ai.github.io/craft-admin/demo/cards.html) |
| Edge colour | `accent-primary`, `accent-info`, `accent-success`, `accent-warning`, `accent-danger`, `accent-secondary`, `accent-soft` | [Cards](https://mchdevteam-ai.github.io/craft-admin/demo/cards.html) |
| Tables | `table-card`, `table-brand`, `table-navy`, `table-sticky`, `table-sticky-col`, `sortable`, `heat heat-1..5`, `num` | [Tables](https://mchdevteam-ai.github.io/craft-admin/demo/tables.html) |
| Filter bar | `filter-bar`, `filter-field`, `filter-actions` | [Tables](https://mchdevteam-ai.github.io/craft-admin/demo/tables.html) |
| Status pill | `status`, `status-success`, `status-warning`, `status-danger`, `status-info` | [Components](https://mchdevteam-ai.github.io/craft-admin/demo/components.html) |
| Lists | `detail-list`, `tick-list`, `feed`, `feed-item`, `feed-time` | [Components](https://mchdevteam-ai.github.io/craft-admin/demo/components.html) |
| Stepper | `stepper`, `step`, `step done`, `step current`, `stepper-vertical` | [Components](https://mchdevteam-ai.github.io/craft-admin/demo/components.html) |
| Inputs | `dropzone`, `otp`, `chip` | [Components](https://mchdevteam-ai.github.io/craft-admin/demo/components.html) |
| Feedback | `loader-dots`, `skeleton`, `empty-state` | [Components](https://mchdevteam-ai.github.io/craft-admin/demo/components.html) |
| Choice tiles | `choice-tiles`, `choice-tiles-3`, `choice-tiles-fill` | [Phones and touch](https://mchdevteam-ai.github.io/craft-admin/demo/docs-mobile.html) |
| Sticky action bar | `action-bar-sticky`, `action-bar-note` | [Phones and touch](https://mchdevteam-ai.github.io/craft-admin/demo/docs-mobile.html) |
| Rows as cards | `table-stack`, `data-craftadmin-table="stack"` | [Phones and touch](https://mchdevteam-ai.github.io/craft-admin/demo/docs-mobile.html) |
| Table tools | `datatable-*` (simple-datatables), `table-dense-lg`, `check-done` | [Tables](https://mchdevteam-ai.github.io/craft-admin/demo/tables.html) |
| Media and panels | `media-fit`, `scroll-panel`, `scroll-panel-lg` | [Phones and touch](https://mchdevteam-ai.github.io/craft-admin/demo/docs-mobile.html) |
| Stat pairs | `stat-pairs`, `stat-pair`, `stat-pair-label`, `stat-pair-value` | [Cards](https://mchdevteam-ai.github.io/craft-admin/demo/cards.html) |
| Page slots | `topbar-title`, `alert-slot`, `sidebar-wrap` | [Phones and touch](https://mchdevteam-ai.github.io/craft-admin/demo/docs-mobile.html) |
| Buttons and overlays | `btn-icon`, `btn-icon-lg`, `btn-icon-outline`, `btn-icon-badge`, `modal-header-brand`, `dropdown-menu-wide`, `menu-row` | [Components](https://mchdevteam-ai.github.io/craft-admin/demo/components.html) |
| Sign-in | `signin`, `signin-card`, `signin-card-split`, `auth` | [Split card](https://mchdevteam-ai.github.io/craft-admin/demo/sign-in-card.html), [single card](https://mchdevteam-ai.github.io/craft-admin/demo/sign-in-simple.html), [two panels](https://mchdevteam-ai.github.io/craft-admin/demo/sign-in.html) |

The edge of a tile or card is set on the component, and its colour by an
`accent-*` class on the same element:

```html
<div class="stat">…</div>                                 <!-- maroon rule on top -->
<div class="stat stat-start accent-success">…</div>       <!-- green rule on the left -->
<div class="card card-accent-start accent-info accent-soft">…</div>
```

## JavaScript

The script is driven by attributes, so most projects write no JavaScript for
the shell.

| Attribute | Effect |
|---|---|
| `data-craftadmin-toggle="sidebar"` | Collapse to a rail on wide screens; open the drawer on narrow ones |
| `data-craftadmin-toggle="theme"` | Step to the next theme |
| `data-craftadmin-theme-value="dark"` | Set a specific theme; the active control gets `.active` and `aria-pressed` |
| `data-craftadmin-toggle="password"` | Show or hide the password in the input named by `data-craftadmin-target` |
| `data-craftadmin-signing="#id"` | On a form: show a progress cover while it is submitted |

```js
CraftAdmin.setTheme('dark');
CraftAdmin.getTheme();        // "default" | "light" | "dark"
CraftAdmin.toggleSidebar();

document.addEventListener('craftadmin:theme', (e) => redrawCharts(e.detail.theme));
document.addEventListener('craftadmin:sidebar', (e) => resizeCharts(e.detail.state));
```

It also opens the sidebar group that holds the active link, gives each link a
tooltip for the icon rail, and closes the drawer on Escape. State is kept in
`localStorage` under `craftadmin.theme` and `craftadmin.sidebar`; if storage is
blocked, everything works and is simply not remembered.

## Customising

Most changes need no rebuild. Override the CSS custom properties in your own
stylesheet, loaded after the kit:

```css
:root {
  --craftadmin-sidebar-width: 220px;
  --craftadmin-sidebar-bg: #23262b;
  --craftadmin-content-max: 1400px;
}
```

| Property | Default | Controls |
|---|---|---|
| `--craftadmin-sidebar-width` | `240px` | Sidebar width when open |
| `--craftadmin-sidebar-rail-width` | `72px` | Sidebar width as an icon rail |
| `--craftadmin-topbar-height` | `64px` | Topbar height |
| `--craftadmin-content-max` | `1680px` | The widest the content area grows |
| `--craftadmin-gutter` | `1.5rem` | Padding around the content |
| `--craftadmin-sidebar-bg` | graphite | Sidebar background |
| `--craftadmin-sidebar-active-bg` | maroon | Background of the current link |
| `--craftadmin-chart-1` … `-5` | | Chart series colours, in order |

The full list is in [`src/scss/_root.scss`](src/scss/_root.scss). For deeper
changes, brand values live in [`src/scss/_tokens.scss`](src/scss/_tokens.scss)
and Bootstrap's variables in
[`src/scss/_variables.scss`](src/scss/_variables.scss).

The kit ships no chart library. Colour any library from the five chart
properties, and read them again on `craftadmin:theme`, since the dark theme has
its own set.

## Responsive behaviour

| Screen width | What the shell does |
|---|---|
| 1680px and up | Content stops growing and is centred |
| 992px and up | Sidebar beside the page: 240px, or the 72px rail |
| Below 992px | Sidebar becomes a drawer, never wider than 85% of the screen |
| Below 768px | The topbar's middle slot drops to its own row; chips and the user button shrink to icons |
| Below 576px | Gutters tighten; the stepper turns vertical; detail lists and filter fields stack |
| Height below 480px | The topbar stops being pinned, so a phone held sideways keeps its space |

## Accessibility

- A skip link to the content is the first focusable element on every shell
  page.
- Toggles keep `aria-expanded` and `aria-pressed` up to date, and the current
  page is marked with `aria-current`.
- State is never shown by colour alone: status pills carry a word, finished
  steps carry a tick.
- Focus is always visible. Transitions, loaders and the animated sign-in
  background stop for users who ask for reduced motion.
- A print stylesheet drops the shell and prints the content area.

## Building from source

Node.js is needed only to change the kit, never to use it. The kit is developed
on Node.js 22.

```sh
npm install
npm run build     # src/ -> dist/ and demo/
npm run serve     # rebuild on change, at http://localhost:8080/demo/
```

```
dist/          the kit: copy this into a project
demo/          demo and documentation pages, generated from src/pages
src/scss/      tokens, Bootstrap variables, layout, components
src/js/        craftadmin.js
src/pages/     page sources and shared partials
build.mjs      the build script (Sass, Autoprefixer, Terser)
brand/         logo master files (SVG) and PNG exports
```

The build compiles Bootstrap 5.3.9 with the kit's tokens, bundles Bootstrap
Icons 1.13.2 and the latin subsets of Montserrat (600, 700) and Lato (400,
700), and targets the same browsers as Bootstrap 5.3: current Chrome, Edge,
Firefox and Safari.

See [CONTRIBUTING.md](CONTRIBUTING.md) for conventions and how to add a
component.

## Roadmap

Planned for later versions, built on top of this one:

- More themes, added to the themes gallery.
- Layout options as attributes: compact density and a boxed content width.
- A skin for DataTables (simple-datatables is covered since 1.1.0).
- A page-area loading veil and more sign-in content blocks.

A separate, more modern design is in progress as
[CraftAdmin 2](https://github.com/mchdevteam-ai/craft-admin-2). It is not
final yet.

Releases follow [semantic versioning](https://semver.org) and are recorded in
[CHANGELOG.md](CHANGELOG.md).

## Licence

Copyright (c) 2026 MCH THSTI team. All rights reserved. The source is published
for reference; it may not be used, copied or redistributed without written
permission. See [LICENSE](LICENSE).

Bootstrap and Bootstrap Icons are MIT licensed. Montserrat and Lato are under
the SIL Open Font License. All are bundled in `dist/` unmodified.

## Credits

Built and maintained by the MCH THSTI team.
