/*!
 * CraftAdmin v1.1.0
 * Shell behaviour: theme, sidebar rail and drawer. No dependencies.
 * Built and maintained by the MCH THSTI team.
 */
(function () {
  'use strict';

  var THEMES = ['default', 'light', 'dark'];
  var THEME_KEY = 'craftadmin.theme';
  var SIDEBAR_KEY = 'craftadmin.sidebar';
  var DRAWER_QUERY = '(max-width: 991.98px)';   // below Bootstrap's lg breakpoint

  var root = document.documentElement;

  // Storage can be unavailable (private mode, blocked storage): the kit
  // then works for that page view and simply does not remember.
  function load(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* not remembered */ }
  }

  function isDrawer() {
    return window.matchMedia(DRAWER_QUERY).matches;
  }

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail }));
  }

  /* ---- theme ---------------------------------------------------------------
     default  graphite navigation panel, light page
     light    light navigation panel, light page
     dark     everything dark
     data-craftadmin-theme holds the choice; data-bs-theme (Bootstrap's own switch)
     is derived from it. */

  function validTheme(theme) {
    return THEMES.indexOf(theme) !== -1 ? theme : null;
  }

  function getTheme() {
    return validTheme(root.getAttribute('data-craftadmin-theme')) || 'default';
  }

  function applyTheme(theme) {
    root.setAttribute('data-craftadmin-theme', theme);
    root.setAttribute('data-bs-theme', theme === 'dark' ? 'dark' : 'light');
  }

  function setTheme(theme) {
    theme = validTheme(theme) || 'default';
    applyTheme(theme);
    save(THEME_KEY, theme);
    syncThemeControls();
    emit('craftadmin:theme', { theme: theme });
  }

  function syncThemeControls() {
    var theme = getTheme();
    each('[data-craftadmin-theme-value]', function (control) {
      var on = control.getAttribute('data-craftadmin-theme-value') === theme;
      control.classList.toggle('active', on);
      control.setAttribute('aria-pressed', String(on));
    });
  }

  /* ---- sidebar ---------------------------------------------------------------
     Desktop: expanded or rail, remembered. Below lg: a drawer, never remembered. */

  function isRail() {
    return root.getAttribute('data-sidebar') === 'rail';
  }

  function isDrawerOpen() {
    return root.getAttribute('data-drawer') === 'open';
  }

  function setRail(rail) {
    if (rail) root.setAttribute('data-sidebar', 'rail');
    else root.removeAttribute('data-sidebar');
    save(SIDEBAR_KEY, rail ? 'rail' : 'expanded');
    syncSidebarControls();
    emit('craftadmin:sidebar', { state: rail ? 'rail' : 'expanded' });
  }

  function setDrawer(open) {
    if (open === isDrawerOpen()) return;
    if (open) root.setAttribute('data-drawer', 'open');
    else root.removeAttribute('data-drawer');
    syncSidebarControls();
    emit('craftadmin:sidebar', { state: open ? 'drawer-open' : 'drawer-closed' });
  }

  // One control, the right behaviour for the width.
  function toggleSidebar() {
    if (isDrawer()) setDrawer(!isDrawerOpen());
    else setRail(!isRail());
  }

  function syncSidebarControls() {
    var expanded = isDrawer() ? isDrawerOpen() : !isRail();
    each('[data-craftadmin-toggle="sidebar"]', function (control) {
      control.setAttribute('aria-expanded', String(expanded));
    });
  }

  /* ---- password reveal ---------------------------------------------------------
     <button data-craftadmin-toggle="password" data-craftadmin-target="#password" aria-label="Show password">
       <i class="bi bi-eye"></i>
     </button> */

  function togglePassword(button) {
    var input = document.querySelector(button.getAttribute('data-craftadmin-target'));
    if (!input) return;
    var reveal = input.type === 'password';
    input.type = reveal ? 'text' : 'password';
    button.setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');
    button.setAttribute('aria-pressed', String(reveal));
    var icon = button.querySelector('.bi');
    if (icon) {
      icon.classList.toggle('bi-eye', !reveal);
      icon.classList.toggle('bi-eye-slash', reveal);
    }
  }

  /* ---- signing-in cover ----------------------------------------------------------
     <form data-craftadmin-signing="#signing"> shows the .signing element it names
     while the form posts. The bar is an estimate: quick at first, slower as it
     nears the end, never past 99%, because the browser leaves for the next
     page the moment the server answers. */

  var signingTimer = null;

  function setSigning(form, on) {
    var cover = document.querySelector(form.getAttribute('data-craftadmin-signing'));
    if (!cover) return;
    var fill = cover.querySelector('.signing-bar > i');
    var label = cover.querySelector('.signing-pct');
    var at = 0;

    function paint() {
      var percent = Math.round(at) + '%';
      if (fill) fill.style.width = percent;
      if (label) label.textContent = percent;
    }

    clearInterval(signingTimer);
    cover.classList.toggle('show', on);
    cover.setAttribute('aria-hidden', String(!on));
    // The submit button is left enabled: a disabled button is dropped from the
    // posted data, and a server may be looking for its value. A second submit
    // is cancelled in the submit handler instead.
    form.craftadminSigning = on;
    paint();
    if (on) {
      signingTimer = setInterval(function () {
        at = Math.min(99, at + Math.max(0.4, (99 - at) * 0.07));
        paint();
      }, 80);
    }
  }

  // Fires only once the browser is actually posting: a form with an empty
  // required field never gets this far.
  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form.hasAttribute('data-craftadmin-signing')) return;
    if (form.craftadminSigning) event.preventDefault();   // already on its way
    else setSigning(form, true);
  });

  // The back button restores the page from cache, cover and all. Undo it.
  window.addEventListener('pageshow', function () {
    each('form[data-craftadmin-signing]', function (form) { setSigning(form, false); });
  });

  /* ---- rows as cards on a phone ------------------------------------------------
     <table class="table" data-craftadmin-table="stack"> copies each column
     heading into data-label on the cells of that column and adds .table-stack;
     the stylesheet turns the rows into cards below 768px. A table script that
     sorts, searches or pages redraws the rows, so the labels are put back
     whenever the rows change. */

  function labelCells(table) {
    var names = [];
    each('thead th', function (th) {
      if (table.contains(th)) names.push(th.textContent.replace(/\s+/g, ' ').trim());
    });
    Array.prototype.forEach.call(table.tBodies, function (body) {
      Array.prototype.forEach.call(body.rows, function (row) {
        Array.prototype.forEach.call(row.cells, function (cell) {
          if (cell.colSpan > 1) return;   // a "no entries" row
          var name = names[cell.cellIndex];
          if (name && cell.getAttribute('data-label') !== name) cell.setAttribute('data-label', name);
        });
      });
    });
    if (!table.classList.contains('table-stack')) table.classList.add('table-stack');
  }

  function stackTable(table) {
    if (table.craftadminStack) return;
    table.craftadminStack = true;
    labelCells(table);
    if (typeof MutationObserver === 'undefined') return;
    new MutationObserver(function () { labelCells(table); }).observe(table, { childList: true, subtree: true });
  }

  function stackTables() {
    each('table[data-craftadmin-table="stack"]', stackTable);
  }

  /* ---- sticky action bar --------------------------------------------------------
     The height of a visible .action-bar-sticky is published on <html> as
     --craftadmin-action-bar-height, so anything fixed to the foot of the
     screen can sit above it. */

  function watchActionBar() {
    var bar = document.querySelector('.action-bar-sticky');
    if (!bar) return;
    function publish() {
      root.style.setProperty('--craftadmin-action-bar-height', bar.offsetHeight + 'px');
    }
    publish();
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(publish).observe(bar);
    else window.addEventListener('resize', publish);
  }

  /* ---- start: before first paint ---------------------------------------------
     Loaded in <head>, this runs before the body exists, so a stored theme or
     a collapsed sidebar never flashes the wrong state. */

  applyTheme(validTheme(load(THEME_KEY)) || getTheme());
  if (load(SIDEBAR_KEY) === 'rail') root.setAttribute('data-sidebar', 'rail');

  /* ---- events (delegated, so they work for markup added later) ---------------- */

  document.addEventListener('click', function (event) {
    var target = event.target.closest('[data-craftadmin-toggle], [data-craftadmin-theme-value], .app-scrim, .app-sidebar a[href]');
    if (!target) return;

    if (target.hasAttribute('data-craftadmin-theme-value')) {
      setTheme(target.getAttribute('data-craftadmin-theme-value'));
    } else if (target.getAttribute('data-craftadmin-toggle') === 'sidebar') {
      toggleSidebar();
    } else if (target.getAttribute('data-craftadmin-toggle') === 'theme') {
      setTheme(THEMES[(THEMES.indexOf(getTheme()) + 1) % THEMES.length]);
    } else if (target.getAttribute('data-craftadmin-toggle') === 'password') {
      togglePassword(target);
    } else if (!target.hasAttribute('data-bs-toggle')) {
      // the scrim, or a link inside the drawer (but not a submenu toggle)
      setDrawer(false);
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setDrawer(false);
  });

  // No stale overlay if the window grows past drawer width.
  window.matchMedia(DRAWER_QUERY).addEventListener('change', function () {
    setDrawer(false);
    syncSidebarControls();
  });

  function ready() {
    if (document.querySelector('.app-sidebar') && !document.querySelector('.app-scrim')) {
      var scrim = document.createElement('div');
      scrim.className = 'app-scrim';
      document.body.appendChild(scrim);
    }
    // On the rail the label is hidden, so each link carries it as a tooltip.
    each('.app-sidebar .sidebar-link', function (link) {
      var text = link.querySelector('.sidebar-text');
      if (text && !link.title) link.title = text.textContent.trim();
    });
    // A submenu that holds the current page starts open.
    each('.sidebar-submenu', function (menu) {
      if (!menu.querySelector('.sidebar-link.active')) return;
      menu.classList.add('show');
      var toggle = document.querySelector('[aria-controls="' + menu.id + '"]');
      if (toggle) toggle.setAttribute('aria-expanded', 'true');
    });
    syncThemeControls();
    syncSidebarControls();
    stackTables();
    watchActionBar();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();

  window.CraftAdmin = {
    version: '1.1.0',
    getTheme: getTheme,
    setTheme: setTheme,
    toggleSidebar: toggleSidebar,
    stackTables: stackTables
  };
})();
