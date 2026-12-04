// Build: src/ -> dist/ (the kit) and demo/ (the example pages).
//
//   node build.mjs            build once
//   node build.mjs --watch    rebuild when src/ changes
//   node build.mjs --serve    watch, and serve the folder at http://localhost:8080

import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { watch } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';
import postcss from 'postcss';
import autoprefixer from 'autoprefixer';
import { minify } from 'terser';

const NAME = 'craftadmin';
const modules = 'node_modules';

async function styles() {
  // Bootstrap 5.3 is written with @import and the global built-ins, which
  // current Sass deprecates. Those warnings are Bootstrap's to fix, not ours.
  const options = {
    loadPaths: [modules],
    quietDeps: true,
    silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
  };
  const entry = `src/scss/${NAME}.scss`;
  const prefix = postcss([autoprefixer]);
  await mkdir('dist/css', { recursive: true });

  for (const [style, file] of [['expanded', `${NAME}.css`], ['compressed', `${NAME}.min.css`]]) {
    const compiled = sass.compile(entry, { ...options, style, sourceMap: true, sourceMapIncludeSources: true });
    const to = `dist/css/${file}`;
    const result = await prefix.process(compiled.css, {
      from: entry,
      to,
      map: { prev: compiled.sourceMap, inline: false },
    });
    await writeFile(to, result.css);
    // Sass records absolute file URLs; keep the map free of this machine's paths.
    const map = result.map.toJSON();
    map.sources = map.sources.map((source) => (source.startsWith('file:')
      ? relative('dist/css', fileURLToPath(source)).split(sep).join('/')
      : source));
    await writeFile(`${to}.map`, JSON.stringify(map));
  }
}

async function scripts() {
  const source = await readFile(`src/js/${NAME}.js`, 'utf8');
  const min = await minify(source, { format: { comments: /^!/ } });
  await mkdir('dist/js', { recursive: true });
  await writeFile(`dist/js/${NAME}.js`, source);
  await writeFile(`dist/js/${NAME}.min.js`, min.code);
}

// Third-party files the kit depends on, copied so dist/ is self-contained.
async function vendor() {
  const copies = [
    ['bootstrap/dist/js/bootstrap.bundle.min.js', 'dist/vendor/bootstrap/bootstrap.bundle.min.js'],
    ['bootstrap/dist/js/bootstrap.bundle.min.js.map', 'dist/vendor/bootstrap/bootstrap.bundle.min.js.map'],
    ['bootstrap-icons/font/bootstrap-icons.min.css', 'dist/vendor/bootstrap-icons/bootstrap-icons.min.css'],
    ['bootstrap-icons/font/fonts', 'dist/vendor/bootstrap-icons/fonts'],
    ['@fontsource/montserrat/files/montserrat-latin-600-normal.woff2', 'dist/fonts/montserrat-latin-600-normal.woff2'],
    ['@fontsource/montserrat/files/montserrat-latin-700-normal.woff2', 'dist/fonts/montserrat-latin-700-normal.woff2'],
    ['@fontsource/lato/files/lato-latin-400-normal.woff2', 'dist/fonts/lato-latin-400-normal.woff2'],
    ['@fontsource/lato/files/lato-latin-700-normal.woff2', 'dist/fonts/lato-latin-700-normal.woff2'],
  ];
  for (const [from, to] of copies) await cp(join(modules, from), to, { recursive: true });
  await cp('src/img', 'dist/img', { recursive: true });
}

// The demo pages share their chrome. Each page in src/pages is plain HTML with
// a few markers, resolved here so the output in demo/ has no markers:
//   <!-- include: name -->                   replaced by src/pages/partials/name.html
//   {{title}}                                the page's own <!-- title: ... --> line
//   <!-- example --> ... <!-- /example -->   the markup is kept, and followed by a
//                                            fold-out panel showing it as code
//   <!-- code --> ... <!-- /code -->         the markup is shown as code only
// The sidebar link pointing at the page being built is marked active. A page
// that shows code also gets assets/docs.css and assets/docs.js.

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Drops blank lines at both ends and the indentation every line shares.
function dedent(text) {
  const lines = text.replace(/\r/g, '').replace(/^\s*\n|\s+$/g, '').split('\n');
  const depth = Math.min(...lines.filter((line) => line.trim()).map((line) => line.match(/^[ \t]*/)[0].length));
  return lines.map((line) => line.slice(depth)).join('\n');
}

function codePanel(source, indent, foldable) {
  const body = [
    `${indent}  <div class="demo-code-body">`,
    `${indent}    <button class="demo-code-copy btn btn-sm btn-outline-secondary" type="button">Copy</button>`,
    `<pre><code>${escapeHtml(dedent(source))}</code></pre>`,
    `${indent}  </div>`,
  ].join('\n');
  return foldable
    ? `${indent}<details class="demo-code">\n${indent}  <summary><i class="bi bi-code-slash"></i>Code</summary>\n${body}\n${indent}</details>`
    : `${indent}<div class="demo-code demo-code-static">\n${body}\n${indent}</div>`;
}

function showCode(html) {
  return html
    .replace(/^([ \t]*)<!-- example -->\r?\n([\s\S]*?)^[ \t]*<!-- \/example -->/gm,
      (_, indent, source) => source + codePanel(source, indent, true))
    .replace(/^([ \t]*)<!-- code -->\r?\n([\s\S]*?)^[ \t]*<!-- \/code -->/gm,
      (_, indent, source) => codePanel(source, indent, false));
}

async function pages() {
  const dir = 'src/pages';
  const partials = {};
  for (const file of await readdir(`${dir}/partials`)) {
    partials[file.replace('.html', '')] = (await readFile(`${dir}/partials/${file}`, 'utf8')).trim();
  }
  await rm('demo', { recursive: true, force: true });
  await mkdir('demo', { recursive: true });

  for (const file of (await readdir(dir)).filter((name) => name.endsWith('.html'))) {
    let html = await readFile(`${dir}/${file}`, 'utf8');
    const title = (html.match(/<!-- title: (.+?) -->\r?\n/) || [])[1] || '';
    html = html
      .replace(/<!-- title: .+? -->\r?\n/, '')
      .replace(/^([ \t]*)<!-- include: ([\w-]+) -->/gm, (_, indent, name) => {
        if (!(name in partials)) throw new Error(`${file}: no partial named "${name}"`);
        return partials[name].replace(/^(?=.)/gm, indent);
      })
      .replaceAll('{{title}}', title)
      .replace(`class="sidebar-link" href="${file}"`, `class="sidebar-link active" href="${file}" aria-current="page"`);
    const shown = showCode(html);
    if (shown !== html) {
      html = shown
        .replace(/^([ \t]*)<\/head>/m, '$1  <link rel="stylesheet" href="assets/docs.css">\n$1</head>')
        .replace(/^([ \t]*)<\/body>/m, '$1  <script src="assets/docs.js"></script>\n$1</body>');
    }
    await writeFile(`demo/${file}`, html);
  }
  await cp(`${dir}/assets`, 'demo/assets', { recursive: true });
}

async function build() {
  const started = Date.now();
  await Promise.all([styles(), scripts(), vendor(), pages()]);
  console.log(`built in ${Date.now() - started} ms`);
}

function serve(port = 8080) {
  const types = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
    '.map': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
    '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon',
  };
  createServer(async (request, response) => {
    let path = normalize(decodeURIComponent(new URL(request.url, 'http://x').pathname)).replace(/^[\\/]+/, '');
    if (path === '' || path === '.') path = 'demo/index.html';
    try {
      if (path.includes('..')) throw new Error('outside the project');
      const body = await readFile(path);
      response.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream' });
      response.end(body);
    } catch {
      response.writeHead(404).end('Not found');
    }
  }).listen(port, () => console.log(`serving http://localhost:${port}/demo/`));
}

const flags = process.argv.slice(2);
await build();

if (flags.includes('--watch') || flags.includes('--serve')) {
  let timer;
  watch('src', { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => build().catch((error) => console.error(error.message)), 100);
  });
  console.log('watching src/');
}
if (flags.includes('--serve')) serve();
