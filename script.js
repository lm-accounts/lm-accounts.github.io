/* LM Accounts website interactions and live UK tax deadline calendar. */
(() => {
  'use strict';

  const byId = (id) => document.getElementById(id);

  function initNavigation() {
    const year = byId('year');
    if (year) year.textContent = String(new Date().getFullYear());

    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  function initLiveTaxCalendar() {
    const required = [
      'deadline-today-date', 'deadline-uk-time', 'deadline-sa-year', 'deadline-sa-period',
      'deadline-paper-date', 'deadline-paper-count', 'deadline-online-date', 'deadline-online-count',
      'deadline-mtd-year', 'mtd-q1-date', 'mtd-q1-count', 'mtd-q2-date', 'mtd-q2-count',
      'mtd-q3-date', 'mtd-q3-count', 'mtd-q4-date', 'mtd-q4-count'
    ];
    if (!required.every((id) => byId(id))) return;

    const timezone = 'Europe/London';
    const dateFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    const timeFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    });
    const shortDateFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric'
    });
    const londonDateParts = (date) => {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: timezone, year: 'numeric', month: 'numeric', day: 'numeric'
      }).formatToParts(date);
      const part = (name) => Number(parts.find((item) => item.type === name).value);
      return { year: part('year'), month: part('month'), day: part('day') };
    };
    const taxYearLabel = (startYear) => `${startYear}/${String(startYear + 1).slice(-2)}`;
    const utcDayNumber = (year, monthIndex, day) => Date.UTC(year, monthIndex, day) / 86400000;

    function daysMessage(delta) {
      if (delta > 1) return `${delta} days left`;
      if (delta === 1) return '1 day left';
      if (delta === 0) return 'Due today';
      if (delta === -1) return '1 day overdue';
      return `${Math.abs(delta)} days overdue`;
    }

    function updateDeadline(dateId, countId, due, today) {
      const dateEl = byId(dateId);
      const countEl = byId(countId);
      const dueDate = new Date(Date.UTC(due.year, due.month, due.day, 12));
      const delta = utcDayNumber(due.year, due.month, due.day) -
        utcDayNumber(today.year, today.month - 1, today.day);
      dateEl.textContent = shortDateFormatter.format(dueDate);
      countEl.textContent = daysMessage(delta);
      countEl.classList.toggle('is-past', delta < 0);
      countEl.classList.toggle('is-today', delta === 0);
      return delta;
    }

    function update() {
      const now = new Date();
      const today = londonDateParts(now);
      byId('deadline-today-date').textContent = dateFormatter.format(now);
      byId('deadline-uk-time').textContent = timeFormatter.format(now);

      // The Self Assessment return shown is for the latest completed tax year.
      const afterTaxYearStart = today.month > 4 || (today.month === 4 && today.day >= 6);
      const saStartYear = afterTaxYearStart ? today.year - 1 : today.year - 2;
      byId('deadline-sa-year').textContent = taxYearLabel(saStartYear);
      byId('deadline-sa-period').textContent = `Tax year 6 April ${saStartYear} – 5 April ${saStartYear + 1}`;
      updateDeadline('deadline-paper-date', 'deadline-paper-count',
        { year: saStartYear + 1, month: 9, day: 31 }, today);
      updateDeadline('deadline-online-date', 'deadline-online-count',
        { year: saStartYear + 2, month: 0, day: 31 }, today);

      // Standard MTD periods assume a 6 April–5 April tax-year accounting period.
      const mtdStartYear = afterTaxYearStart ? today.year : today.year - 1;
      byId('deadline-mtd-year').textContent = taxYearLabel(mtdStartYear);
      const deadlines = [
        { q: 'q1', year: mtdStartYear, month: 7, day: 7 },
        { q: 'q2', year: mtdStartYear, month: 10, day: 7 },
        { q: 'q3', year: mtdStartYear + 1, month: 1, day: 7 },
        { q: 'q4', year: mtdStartYear + 1, month: 4, day: 7 }
      ];
      let nextMarked = false;
      deadlines.forEach((item) => {
        const delta = updateDeadline(`mtd-${item.q}-date`, `mtd-${item.q}-count`,
          { year: item.year, month: item.month, day: item.day }, today);
        const row = byId(`mtd-${item.q}-row`);
        if (!row) return;
        row.classList.toggle('is-past', delta < 0);
        row.classList.toggle('is-next', delta >= 0 && !nextMarked);
        if (delta >= 0 && !nextMarked) nextMarked = true;
      });
    }

    try {
      update();
      // Update once per second so the UK clock displays live seconds.
      window.setInterval(() => {
        try { update(); } catch (error) { console.error('LM Accounts deadline refresh failed:', error); }
      }, 1000);
    } catch (error) {
      console.error('LM Accounts deadline calendar failed to initialise:', error);
      byId('deadline-today-date').textContent = 'Live date unavailable — check device settings';
      byId('deadline-uk-time').textContent = '--:--:--';
    }
  }

  function start() {
    initNavigation();
    initLiveTaxCalendar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
