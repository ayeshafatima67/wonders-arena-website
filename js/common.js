/* =====================================================================
   The Wonders Arena - shared helpers (js/common.js)
   CSC-114 ICT Website Project, Glitch Squad

   This file is loaded before the other scripts. It puts a few small
   helper functions and the validation rules in one object called WA,
   so that validation.js and calculator.js can share them.
   ===================================================================== */
'use strict';

window.WA = (function () {

  /* ---- Short selectors ---- */
  function $(selector, root) { return (root || document).querySelector(selector); }
  function $$(selector, root) { return Array.from((root || document).querySelectorAll(selector)); }

  /* ---- Validation rules (regular expressions) ---- */
  var rules = {
    // Letters, spaces, dot, apostrophe and hyphen. The first character must be a letter.
    name: /^[A-Za-zÀ-ɏ][A-Za-zÀ-ɏ .'\-]*$/,
    // Simple email shape: something@something.something
    email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    // Pakistani mobile number: 0300-1234567, 03001234567 or +923001234567
    phone: /^(\+92|0)3\d{2}[- ]?\d{7}$/,
    // 8 to 64 characters with at least one letter and one number
    password: /^(?=.*[A-Za-z])(?=.*\d).{8,64}$/
  };

  /* ---- Money: 15000 becomes "Rs. 15,000" ---- */
  function rs(amount) {
    return 'Rs. ' + Math.round(amount).toLocaleString('en-US');
  }

  /* ---- Error messages ----
     setError puts a red message under a field and marks the field as invalid.
     "anchor" is the element after which the message is placed (the field itself
     by default). Screen readers read the message because of role="alert". */
  function errorBox(field) {
    return document.getElementById((field.id || field.name || 'field') + '-error');
  }

  function setError(field, message, anchor) {
    var box = errorBox(field);
    if (!box) {
      box = document.createElement('p');
      box.id = (field.id || field.name || 'field') + '-error';
      box.className = 'error';
      box.setAttribute('role', 'alert');
      (anchor || field).insertAdjacentElement('afterend', box);
    }
    box.textContent = message;
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', box.id);
  }

  function clearError(field) {
    var box = errorBox(field);
    if (box) { box.remove(); }
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  }

  /* ---- Messages under a form (success or "please fix") ---- */
  function showStatus(form, message, kind) {
    var box = form.querySelector('.form-status');
    if (!box) {
      box = document.createElement('p');
      box.className = 'form-status';
      box.setAttribute('role', 'status');
      form.appendChild(box);
    }
    box.textContent = message;
    box.className = 'form-status ' + (kind === 'ok' ? 'success' : 'error');
  }

  function clearStatus(form) {
    var box = form.querySelector('.form-status');
    if (box) { box.remove(); }
  }

  return {
    $: $, $$: $$, rules: rules, rs: rs,
    setError: setError, clearError: clearError,
    showStatus: showStatus, clearStatus: clearStatus
  };
})();
