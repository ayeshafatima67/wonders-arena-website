/* =====================================================================
   The Wonders Arena - form validation (js/validation.js)
   CSC-114 ICT Website Project, Glitch Squad

   Checks four forms and shows a clear error message under every field
   that is wrong:
     1  Membership sign-up form   (membership.html, id signup-form)
     2  Member login form         (login.html, id login-form)
     3  Create-account form       (login.html, id register-account-form)
     4  Contact form              (help.html, id contact-form)

   The checks: empty fields, email format, phone format, length limits,
   password rules and matching passwords. When everything is correct the
   page shows a thank-you message. The site has no server, so nothing is
   sent or stored.

   Needs js/common.js to be loaded first.
   ===================================================================== */
'use strict';

(function () {
  var WA = window.WA;
  if (!WA) { return; }

  /* ---------------------------------------------------------------
     1. Small checking functions. Each returns an error message,
        or an empty string when the value is fine.
     --------------------------------------------------------------- */

  function checkName(value) {
    var v = value.trim();
    if (v === '') { return 'Enter your full name.'; }
    if (v.length < 3) { return 'Your name must have at least 3 characters.'; }
    if (v.length > 50) { return 'Your name must have at most 50 characters.'; }
    if (!WA.rules.name.test(v)) { return 'Use letters, spaces, dots, apostrophes and hyphens only.'; }
    return '';
  }

  function checkEmail(value) {
    var v = value.trim();
    if (v === '') { return 'Enter your email address.'; }
    if (v.length > 80) { return 'The email address must have at most 80 characters.'; }
    if (!WA.rules.email.test(v)) { return 'Enter a valid email address, for example name@example.com.'; }
    return '';
  }

  function checkPhone(value) {
    var v = value.trim();
    if (v === '') { return 'Enter your mobile phone number.'; }
    if (!WA.rules.phone.test(v)) { return 'Enter a Pakistani mobile number, for example 0300-1234567.'; }
    return '';
  }

  function checkRequiredSelect(label) {
    return function (value) { return value === '' ? 'Choose ' + label + '.' : ''; };
  }

  /* ---------------------------------------------------------------
     2. The engine. setupForm(form, rules, thanks) connects a list of
        rules to a form. Each rule says which element to check and how.
     --------------------------------------------------------------- */

  function setupForm(form, ruleList, thanks) {
    // Turn off the browser's own pop-up messages so that our messages show.
    form.setAttribute('novalidate', '');

    /** Check one rule. Returns true when the field is fine. */
    function check(rule) {
      var el = rule.el();
      var message = rule.check(el, form);
      if (message) { WA.setError(el, message, rule.anchor ? rule.anchor() : null); return false; }
      WA.clearError(el);
      return true;
    }

    // Check a field when the user leaves it, and again while typing if it was wrong.
    ruleList.forEach(function (rule) {
      var el = rule.el();
      el.addEventListener('blur', function () { check(rule); });
      var again = function () { if (el.getAttribute('aria-invalid') === 'true') { check(rule); } };
      el.addEventListener('input', again);
      el.addEventListener('change', again);
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();               // no server, so never really send
      WA.clearStatus(form);
      var firstBad = null;
      var bad = 0;
      ruleList.forEach(function (rule) {
        if (!check(rule)) { bad += 1; if (!firstBad) { firstBad = rule; } }
      });
      if (bad > 0) {
        WA.showStatus(form, 'Please correct the ' + bad + (bad === 1 ? ' field' : ' fields') + ' marked in red.', 'error');
        var target = firstBad.focus ? firstBad.focus() : firstBad.el();
        target.focus();
        return;
      }
      form.reset();
      ruleList.forEach(function (rule) { WA.clearError(rule.el()); });
      WA.showStatus(form, thanks, 'ok');
    });
  }

  /** Shortcut to build a rule for a field found by id. */
  function field(id, checker) {
    return { el: function () { return document.getElementById(id); }, check: function (el, form) { return checker(el.value, form, el); } };
  }

  /* ---------------------------------------------------------------
     3. Sign-up form (membership.html)
     --------------------------------------------------------------- */
  var signup = document.getElementById('signup-form');
  if (signup) {
    var sportsSet = WA.$('fieldset', signup);
    var membersCheck = function (value) {
      var plan = document.getElementById('su-plan').value;
      var n = Number(value);
      if (value.trim() === '' || !Number.isInteger(n) || n < 1 || n > 6) { return 'Enter a whole number from 1 to 6.'; }
      if (plan === 'single' && n !== 1) { return 'The single plan is for 1 person. Choose the family plan for more.'; }
      if (plan === 'family' && n < 2) { return 'The family plan is for 2 to 6 members.'; }
      return '';
    };
    setupForm(signup, [
      field('su-name', checkName),
      field('su-email', checkEmail),
      field('su-phone', checkPhone),
      field('su-plan', checkRequiredSelect('a plan')),
      field('su-months', checkRequiredSelect('a duration')),
      field('su-members', membersCheck),
      {
        // At least one sport must be ticked. The message goes under the whole group.
        el: function () { return sportsSet; },
        focus: function () { return WA.$('input[type="checkbox"]', sportsSet); },
        check: function () { return WA.$$('input[name="sports"]:checked', signup).length === 0 ? 'Choose at least one sport.' : ''; }
      },
      field('su-family', function (v) { return v.length > 300 ? 'Please keep this to 300 characters or fewer.' : ''; }),
      {
        el: function () { return document.getElementById('su-terms'); },
        anchor: function () { return document.getElementById('su-terms').closest('label'); },
        check: function (el) { return el.checked ? '' : 'Accept the club rules and timings to continue.'; }
      }
    ], 'Thank you. Your details passed every check. This is a demonstration page, so nothing was sent or saved. The club confirms your membership at the front desk.');

    // The number of members depends on the plan, so check it again when the plan changes.
    document.getElementById('su-plan').addEventListener('change', function () {
      var members = document.getElementById('su-members');
      if (members.getAttribute('aria-invalid') === 'true') { members.dispatchEvent(new Event('change')); }
    });
  }

  /* ---------------------------------------------------------------
     4. Login form and create-account form (login.html)
     --------------------------------------------------------------- */
  var login = document.getElementById('login-form');
  if (login) {
    setupForm(login, [
      field('lg-email', checkEmail),
      field('lg-password', function (v) {
        if (v === '') { return 'Enter your password.'; }
        if (v.length < 8) { return 'The password must have at least 8 characters.'; }
        return '';
      })
    ], 'Login checks passed. This is a demonstration page, so no real login happened and no password is stored.');
  }

  var account = document.getElementById('register-account-form');
  if (account) {
    setupForm(account, [
      field('ac-name', checkName),
      field('ac-email', checkEmail),
      field('ac-password', function (v) {
        if (v === '') { return 'Choose a password.'; }
        if (!WA.rules.password.test(v)) { return 'Use 8 to 64 characters with at least one letter and one number.'; }
        return '';
      }),
      field('ac-confirm', function (v) {
        if (v === '') { return 'Repeat your password.'; }
        if (v !== document.getElementById('ac-password').value) { return 'The two passwords do not match.'; }
        return '';
      })
    ], 'Account checks passed. This is a demonstration page, so no account was created and no password is stored.');
  }

  /* ---------------------------------------------------------------
     5. Contact form (help.html)
     --------------------------------------------------------------- */
  var contact = document.getElementById('contact-form');
  if (contact) {
    setupForm(contact, [
      field('ct-name', checkName),
      field('ct-email', checkEmail),
      field('ct-subject', checkRequiredSelect('a subject')),
      field('ct-message', function (v) {
        var n = v.trim().length;
        if (n === 0) { return 'Write your message.'; }
        if (n < 10) { return 'The message must have at least 10 characters.'; }
        if (n > 500) { return 'The message must have at most 500 characters.'; }
        return '';
      })
    ], 'Thank you. Your message passed every check. This is a demonstration page, so nothing was sent. Please call or visit the club to reach the staff.');
  }
})();
