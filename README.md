<p align="center">
  <img src="dist/img/favicon.svg" alt="" width="64" height="64">
</p>

<h1 align="center">CraftAdmin</h1>

<p align="center">
  A dashboard kit built on Bootstrap 5.3.<br>
  One shell, one set of components and three themes.
</p>

<h3 align="center">
  <a href="https://mchdevteam-ai.github.io/craft-admin/">View the live demo</a>
</h3>

<p align="center">
  <a href="https://mchdevteam-ai.github.io/craft-admin/demo/docs-start.html">Getting started</a>
  ·
  <a href="https://mchdevteam-ai.github.io/craft-admin/demo/components.html">Components</a>
  ·
  <a href="https://mchdevteam-ai.github.io/craft-admin/demo/themes.html">Themes</a>
  ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

<p align="center">
  <a href="https://mchdevteam-ai.github.io/craft-admin/">
    <img src=".github/images/dashboard.png" alt="The dashboard page in the default theme">
  </a>
</p>

CraftAdmin gives every dashboard in a team the same look and behaviour. It ships
as compiled CSS, a 4 KB script, fonts and plain HTML. There is nothing to
install and no backend it prefers: it works the same under Flask, Django, PHP,
Laravel, Node, .NET or static files.

| Dark theme | Tables | Sign-in |
|---|---|---|
| ![Dashboard in the dark theme](.github/images/dashboard-dark.png) | ![Tables page in the light theme](.github/images/tables.png) | ![Split-card sign-in page](.github/images/sign-in.png) |

## What is in it

- **Shell.** Sidebar that collapses to an icon rail and becomes a drawer below
  992px, a pinned topbar, and a footer.
- **Themes.** Default (graphite sidebar), Light and Dark. The choice is saved in
  the browser and applied before first paint.
- **Components Bootstrap does not have.** Stat tiles, cards with a coloured rule
  on the top or left edge, status pills, filter bar, sticky and heat-map tables,
  stepper, activity feed, drop zone, one-time code input, loaders, empty state.
- **Sign-in pages.** Three layouts: split card, single card and two panels.
- **Bootstrap, restyled.** Every stock Bootstrap component is available and
  already matches, because the kit's tokens are compiled in as Bootstrap
  variables.
- **Self-contained.** Bootstrap, Bootstrap Icons and the fonts are bundled. No
  CDN requests, no jQuery.
- **Responsive** from 320px to ultra-wide, with sizes in `rem`.

## Quick start

1. Copy the `dist` folder into your project's static files.
2. Include the files:

   ```html
   <head>
     <link rel="stylesheet" href="dist/vendor/bootstrap-icons/bootstrap-icons.min.css">
     <link rel="stylesheet" href="dist/css/craftadmin.min.css">
     <script src="dist/js/craftadmin.min.js"></script>
   </head>
   <body class="app">
     ...
     <script src="dist/vendor/bootstrap/bootstrap.bundle.min.js"></script>
   </body>
   ```

3. Copy [`demo/starter.html`](demo/starter.html) as your base template and put
   your page inside `<main class="app-content">`.

`craftadmin.min.js` belongs in the `<head>` without `defer`, so the saved theme
and sidebar state are restored before the page is drawn. Do not load Bootstrap's
own CSS as well; it is already compiled into `craftadmin.min.css`.

## Page structure

```html
<body class="app">
  <aside class="app-sidebar" id="app-sidebar"> ... </aside>

  <div class="app-main">
    <header class="app-topbar"> ... </header>
    <main class="app-content"> ... </main>
    <footer class="app-footer"> ... </footer>
  </div>
</body>
```

The only thing a backend has to do for the shell is add `active` to the current
page's `.sidebar-link`.

## Documentation

The demo is the documentation. Every example has a Code panel with the markup
to copy.

| Page | Covers |
|---|---|
| [Getting started](https://mchdevteam-ai.github.io/craft-admin/demo/docs-start.html) | Installing, the files, a first page |
| [Layout](https://mchdevteam-ai.github.io/craft-admin/demo/docs-layout.html) | Sidebar, topbar, page head, breakpoints, sign-in layouts |
| [JavaScript](https://mchdevteam-ai.github.io/craft-admin/demo/docs-javascript.html) | Data attributes, the `CraftAdmin` object, events |
| [Customising](https://mchdevteam-ai.github.io/craft-admin/demo/docs-customise.html) | CSS properties, edge colours, chart palette, Sass |
| [Components](https://mchdevteam-ai.github.io/craft-admin/demo/components.html), [Cards](https://mchdevteam-ai.github.io/craft-admin/demo/cards.html), [Tables](https://mchdevteam-ai.github.io/craft-admin/demo/tables.html), [Forms](https://mchdevteam-ai.github.io/craft-admin/demo/forms.html) | Live examples with code |
| [Themes](https://mchdevteam-ai.github.io/craft-admin/demo/themes.html) | The theme gallery and how to add a theme |

## Behaviour

The script is driven by attributes, so most projects write no JavaScript for
the shell.

| Attribute | Effect |
|---|---|
| `data-craftadmin-toggle="sidebar"` | Collapse to a rail on wide screens; open the drawer on narrow ones |
| `data-craftadmin-toggle="theme"` | Step to the next theme |
| `data-craftadmin-theme-value="dark"` | Set a specific theme |
| `data-craftadmin-toggle="password"` | Show or hide the password in the targeted input |
| `data-craftadmin-signing="#id"` | Show a progress cover while a form is submitted |

```js
CraftAdmin.setTheme('dark');
CraftAdmin.getTheme();        // "default" | "light" | "dark"
CraftAdmin.toggleSidebar();

document.addEventListener('craftadmin:theme', (e) => redrawCharts(e.detail.theme));
```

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

For deeper changes, the brand values are in `src/scss/_tokens.scss` and the
Bootstrap variables in `src/scss/_variables.scss`.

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
```

## Details

| | |
|---|---|
| Bootstrap | 5.3.9 |
| Bootstrap Icons | 1.13.2 |
| Fonts | Montserrat 600/700, Lato 400/700 (latin, self-hosted) |
| CSS | 279 KB minified, 40 KB gzipped, Bootstrap included |
| JavaScript | 4 KB minified, no dependencies |
| Browsers | Same as Bootstrap 5.3: current Chrome, Edge, Firefox and Safari |

## Versioning

CraftAdmin follows [semantic versioning](https://semver.org). Changes are
recorded in [CHANGELOG.md](CHANGELOG.md). To propose a change, see
[CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

Copyright (c) 2026 MCH THSTI team. All rights reserved. The source is published
for reference; it may not be used, copied or redistributed without written
permission. See [LICENSE](LICENSE).

## Credits

Built and maintained by the MCH THSTI team.

Bootstrap and Bootstrap Icons are MIT licensed. Montserrat and Lato are under
the SIL Open Font License. All are bundled in `dist/` unmodified.
