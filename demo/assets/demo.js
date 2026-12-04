// Demo-only script: draws the example bar chart on the dashboard as plain SVG
// and fills its "Data table" view. Not part of the kit. In a real page, use
// any chart library and colour it from --craftadmin-chart-1 ... --craftadmin-chart-5.
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';

  function el(name, attrs, parent) {
    var node = document.createElementNS(NS, name);
    for (var key in attrs) node.setAttribute(key, attrs[key]);
    if (parent) parent.appendChild(node);
    return node;
  }

  function draw(host) {
    var labels = host.dataset.labels.split(',');
    var values = host.dataset.values.split(',').map(Number);
    var unit = host.dataset.unit || '';
    var width = host.clientWidth;
    var height = host.clientHeight;
    var pad = { top: 8, right: 4, bottom: 24, left: 36 };
    var plotW = width - pad.left - pad.right;
    var plotH = height - pad.top - pad.bottom;
    var step = 100;
    var max = Math.ceil(Math.max.apply(null, values) / step) * step;
    var slot = plotW / values.length;
    var barW = Math.min(28, slot - 2);   // thin marks, at least a 2px gap

    host.textContent = '';
    var svg = el('svg', { viewBox: '0 0 ' + width + ' ' + height, 'aria-hidden': 'true' }, host);
    var tip = document.createElement('div');
    tip.className = 'demo-chart-tip';
    tip.hidden = true;
    host.appendChild(tip);

    for (var tick = 0; tick <= max; tick += step) {
      var y = pad.top + plotH - (tick / max) * plotH;
      el('line', { class: 'grid', x1: pad.left, x2: width - pad.right, y1: y, y2: y }, svg);
      el('text', { x: pad.left - 8, y: y + 4, 'text-anchor': 'end' }, svg).textContent = tick;
    }

    values.forEach(function (value, i) {
      var h = (value / max) * plotH;
      var x = pad.left + i * slot + (slot - barW) / 2;
      var y = pad.top + plotH - h;
      var r = Math.min(4, h, barW / 2);

      // The hit target is the whole column, wider than the bar itself.
      var hit = el('rect', { class: 'hit', x: pad.left + i * slot, y: pad.top, width: slot, height: plotH, tabindex: 0 }, svg);
      // Rounded at the data end, square on the baseline.
      el('path', {
        class: 'bar',
        d: 'M' + x + ',' + (y + h) + ' V' + (y + r) + ' Q' + x + ',' + y + ' ' + (x + r) + ',' + y +
           ' H' + (x + barW - r) + ' Q' + (x + barW) + ',' + y + ' ' + (x + barW) + ',' + (y + r) + ' V' + (y + h) + ' Z'
      }, svg);
      // On a narrow chart every other label is dropped rather than left to collide.
      if (slot >= 34 || i % 2 === 0) {
        el('text', { x: x + barW / 2, y: height - 6, 'text-anchor': 'middle' }, svg).textContent = labels[i];
      }

      function show() {
        tip.textContent = labels[i] + ': ' + value + ' ' + unit;
        tip.style.left = (x + barW / 2) + 'px';
        tip.style.top = y + 'px';
        tip.hidden = false;
      }
      function hide() { tip.hidden = true; }
      hit.addEventListener('mouseenter', show);
      hit.addEventListener('focus', show);
      hit.addEventListener('mouseleave', hide);
      hit.addEventListener('blur', hide);
    });
  }

  function table(host, target) {
    var labels = host.dataset.labels.split(',');
    var values = host.dataset.values.split(',');
    var rows = labels.map(function (label, i) {
      return '<tr><td>' + label + '</td><td class="num">' + values[i] + '</td></tr>';
    }).join('');
    target.innerHTML = '<table class="table table-sm mt-3 mb-0"><thead><tr><th>Month</th><th class="num">Sign-ups</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }

  var chart = document.getElementById('signups-chart');
  if (!chart) return;

  draw(chart);
  table(chart, document.getElementById('signups-table'));

  // Redrawn at the new width rather than scaled, so labels stay crisp.
  new ResizeObserver(function () { draw(chart); }).observe(chart);
})();
