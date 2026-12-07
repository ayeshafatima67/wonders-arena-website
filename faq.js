/* =====================================================================
   The Wonders Arena - FAQ search and open/close buttons (js/faq.js)
   CSC-114 ICT Website Project, Glitch Squad

   Interactive feature 3 (help.html). Adds, above the questions:
     - a search box that shows only the questions that contain the
       typed words (in the question or in the answer);
     - "Open all" and "Close all" buttons.
   A message appears when no question matches. Without JavaScript the
   questions still open and close with the browser's own <details>.
   ===================================================================== */
'use strict';

(function () {
  var tools = document.getElementById('faq-tools');
  var list = document.getElementById('faq-list');
  if (!tools || !list) { return; }

  var items = Array.prototype.slice.call(list.querySelectorAll('.faq-item'));

  /* ---- Build the search box ---- */
  var field = document.createElement('div');
  field.className = 'field';
  var label = document.createElement('label');
  label.setAttribute('for', 'faq-search');
  label.textContent = 'Search the questions';
  var input = document.createElement('input');
  input.type = 'search';
  input.id = 'faq-search';
  input.maxLength = 60;
  input.setAttribute('autocomplete', 'off');
  field.appendChild(label);
  field.appendChild(input);
  tools.appendChild(field);

  /* ---- Build the buttons ---- */
  function makeButton(text, handler) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn btn-outline';
    b.textContent = text;
    b.addEventListener('click', handler);
    tools.appendChild(b);
  }

  /** Open or close every question that is currently visible. */
  function setOpen(open) {
    items.forEach(function (item) { if (!item.hidden) { item.open = open; } });
  }
  makeButton('Open all', function () { setOpen(true); });
  makeButton('Close all', function () { setOpen(false); });

  /* ---- Message for "no match" ---- */
  var empty = document.createElement('p');
  empty.id = 'faq-empty';
  empty.className = 'status-text';
  empty.setAttribute('role', 'status');
  empty.hidden = true;
  empty.textContent = 'No question matches your search. Try another word, or use the contact form below.';
  list.insertAdjacentElement('afterend', empty);

  /* ---- Search: every typed word must appear in the question or the answer ---- */
  input.addEventListener('input', function () {
    var words = input.value.toLowerCase().split(/\s+/).filter(function (w) { return w !== ''; });
    var shown = 0;
    items.forEach(function (item) {
      var text = item.textContent.toLowerCase();
      var match = words.every(function (w) { return text.indexOf(w) !== -1; });
      item.hidden = !match;
      if (match) { shown += 1; }
    });
    empty.hidden = shown !== 0;
  });
})();
