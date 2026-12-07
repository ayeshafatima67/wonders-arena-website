/* =====================================================================
   The Wonders Arena - equipment filter (js/filter.js)
   CSC-114 ICT Website Project, Glitch Squad

   Interactive feature 2 (facilities.html). Adds buttons above the
   equipment list. Each button shows only the items of one category
   (Swim, Racquet, Ball, Golf), or all items. A short sentence under
   the buttons tells how many items are showing.

   Each product card in the HTML has a data-category attribute, for
   example <article class="card product" data-category="Swim">.
   Without JavaScript all items stay visible.
   ===================================================================== */
'use strict';

(function () {
  var bar = document.getElementById('equipment-filter');
  var grid = document.getElementById('equipment-grid');
  var status = document.getElementById('filter-status');
  if (!bar || !grid) { return; }

  var items = Array.prototype.slice.call(grid.querySelectorAll('.product'));

  // Build the list of categories from the cards, so the buttons always match the data.
  var categories = ['All'];
  items.forEach(function (item) {
    var c = item.getAttribute('data-category');
    if (c && categories.indexOf(c) === -1) { categories.push(c); }
  });

  /** Show only the items of one category. */
  function apply(category) {
    var shown = 0;
    items.forEach(function (item) {
      var match = category === 'All' || item.getAttribute('data-category') === category;
      item.hidden = !match;
      if (match) { shown += 1; }
    });
    Array.prototype.forEach.call(bar.querySelectorAll('button'), function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-filter') === category ? 'true' : 'false');
    });
    if (status) {
      status.textContent = 'Showing ' + shown + ' of ' + items.length + ' items' + (category === 'All' ? '.' : ' in ' + category + '.');
    }
  }

  categories.forEach(function (category) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-btn';
    button.textContent = category;
    button.setAttribute('data-filter', category);
    button.addEventListener('click', function () { apply(category); });
    bar.appendChild(button);
  });

  apply('All');
})();
