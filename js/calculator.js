/* =====================================================================
   The Wonders Arena - membership fee calculator (js/calculator.js)
   CSC-114 ICT Website Project, Glitch Squad

   Interactive feature 1. Works out an estimated membership fee from
   the plan, the duration, the number of members, the sports per member
   and the gym option. It uses the same prices that are printed in the
   fee table on membership.html.

   How the fee is worked out
     1  Base fee from the table (plan and duration).
     2  Family plans include 4 members. Each extra member costs
        Rs. 1,200 per month.
     3  Two sports per member are included. Each extra sport costs
        Rs. 500 per month.
     4  The gym is added for each member who uses it:
        Rs. 1,500 per month, or Rs. 3,000 per month with an instructor.

   Needs js/common.js to be loaded first.
   ===================================================================== */
'use strict';

(function () {
  var WA = window.WA;
  var form = document.getElementById('calc-form');
  if (!WA || !form) { return; }

  /* ---- Prices (Pakistani rupees), the same as the table on the page ---- */
  var BASE_FEE = {
    single: { 3: 15000, 6: 27000, 12: 48000 },
    family: { 3: 36000, 6: 66000, 12: 120000 }
  };
  var FAMILY_INCLUDED = 4;        // members included in the family plan
  var EXTRA_MEMBER_PER_MONTH = 1200;
  var INCLUDED_SPORTS = 2;        // sports included for each member
  var EXTRA_SPORT_PER_MONTH = 500;
  var GYM_PER_MONTH = 1500;
  var GYM_INSTRUCTOR_PER_MONTH = 3000;

  var plan = document.getElementById('calc-plan');
  var months = document.getElementById('calc-months');
  var members = document.getElementById('calc-members');
  var sports = document.getElementById('calc-sports');
  var gym = document.getElementById('calc-gym');
  var instructor = document.getElementById('calc-instructor');
  var result = document.getElementById('calc-result');

  form.setAttribute('novalidate', '');

  /** Read a whole number from a field. Returns NaN when it is not a whole number. */
  function whole(field) {
    var text = field.value.trim();
    return text === '' ? NaN : Number(text);
  }

  /** Check every input. Returns true when all are fine; shows messages otherwise. */
  function validate() {
    var ok = true;
    var checks = [
      [plan, plan.value === '' ? 'Choose a plan.' : ''],
      [months, months.value === '' ? 'Choose a duration.' : ''],
      [members, (function () {
        var n = whole(members);
        if (!Number.isInteger(n) || n < 1 || n > 6) { return 'Enter a whole number from 1 to 6.'; }
        if (plan.value === 'single' && n !== 1) { return 'The single plan is for 1 person.'; }
        if (plan.value === 'family' && n < 2) { return 'The family plan is for 2 to 6 members.'; }
        return '';
      })()],
      [sports, (function () {
        var n = whole(sports);
        return (!Number.isInteger(n) || n < 0 || n > 13) ? 'Enter a whole number from 0 to 13.' : '';
      })()],
      [gym, (function () {
        var n = whole(gym);
        var m = whole(members);
        if (!Number.isInteger(n) || n < 0) { return 'Enter a whole number, 0 or more.'; }
        if (Number.isInteger(m) && n > m) { return 'The gym members cannot be more than the number of members.'; }
        return '';
      })()]
    ];
    checks.forEach(function (pair) {
      if (pair[1]) { WA.setError(pair[0], pair[1]); ok = false; } else { WA.clearError(pair[0]); }
    });
    return ok;
  }

  /** Work out the fee and show the breakdown. */
  function calculate() {
    if (!validate()) {
      result.hidden = true;
      return;
    }
    var m = Number(months.value);
    var n = whole(members);
    var s = whole(sports);
    var g = whole(gym);

    var base = BASE_FEE[plan.value][m];
    var extraMembers = plan.value === 'family' ? Math.max(0, n - FAMILY_INCLUDED) * EXTRA_MEMBER_PER_MONTH * m : 0;
    var extraSports = n * Math.max(0, s - INCLUDED_SPORTS) * EXTRA_SPORT_PER_MONTH * m;
    var gymFee = g * (instructor.checked ? GYM_INSTRUCTOR_PER_MONTH : GYM_PER_MONTH) * m;
    var total = base + extraMembers + extraSports + gymFee;

    var rows = [
      ['Base fee (' + (plan.value === 'single' ? 'single' : 'family') + ', ' + m + ' months)', WA.rs(base)],
      ['Extra family members', WA.rs(extraMembers)],
      ['Extra sports', WA.rs(extraSports)],
      ['Gym' + (instructor.checked ? ' with instructor' : ''), WA.rs(gymFee)]
    ];

    result.innerHTML = '';
    var heading = document.createElement('h3');
    heading.textContent = 'Your estimated fee';
    var list = document.createElement('dl');
    rows.forEach(function (row) {
      var dt = document.createElement('dt'); dt.textContent = row[0];
      var dd = document.createElement('dd'); dd.textContent = row[1];
      list.appendChild(dt); list.appendChild(dd);
    });
    var totalLine = document.createElement('p');
    totalLine.className = 'total';
    totalLine.textContent = 'Total: ' + WA.rs(total);
    var perMonth = document.createElement('p');
    perMonth.className = 'small';
    perMonth.textContent = 'About ' + WA.rs(total / m) + ' per month. This is an estimate only. The club confirms the final fee.';
    result.appendChild(heading); result.appendChild(list); result.appendChild(totalLine); result.appendChild(perMonth);

    // Members of 3 or more sports get 50% off equipment (shown on the Facilities page).
    if (s >= 3) {
      var tip = document.createElement('p');
      tip.className = 'small';
      tip.textContent = 'With 3 or more sports you also get 50% off club equipment.';
      result.appendChild(tip);
    }
    result.hidden = false;
  }

  form.addEventListener('submit', function (event) { event.preventDefault(); calculate(); });

  // After the first calculation, update the result whenever an input changes.
  form.addEventListener('input', function () { if (!result.hidden) { calculate(); } });
  form.addEventListener('change', function () { if (!result.hidden) { calculate(); } });
})();
