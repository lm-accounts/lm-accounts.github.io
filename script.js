document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false');
}));


/* Live UK tax calendar: rolls forward automatically each tax year. */
(function initLiveTaxCalendar() {
  const byId = (id) => document.getElementById(id);
  const required = ['deadline-today-date', 'deadline-uk-time', 'deadline-sa-year', 'deadline-sa-period'];
  if (!required.every((id) => byId(id))) return;

  const timezone = 'Europe/London';
  const dateFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  const timeFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
  });
  const shortDateFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone, day: 'numeric', month: 'short', year: 'numeric'
  });
  const partsInLondon = (date) => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone, year: 'numeric', month: 'numeric', day: 'numeric'
    }).formatToParts(date);
    const get = (type) => Number(parts.find((part) => part.type === type).value);
    return { year: get('year'), month: get('month'), day: get('day') };
  };
  const taxYearLabel = (startYear) => `${startYear}/${String(startYear + 1).slice(-2)}`;
  const utcDayNumber = (year, monthIndex, day) => Date.UTC(year, monthIndex, day) / 86400000;
  const dayStatus = (deadline, today) => {
    const delta = utcDayNumber(deadline.year, deadline.month, deadline.day) - utcDayNumber(today.year, today.month - 1, today.day);
    if (delta > 1) return `${delta} days left`;
    if (delta === 1) return '1 day left';
    if (delta === 0) return 'Due today';
    if (delta === -1) return '1 day overdue';
    return `${Math.abs(delta)} days overdue`;
  };
  const setDeadline = (dateId, countId, date, today) => {
    const dateEl = byId(dateId);
    const countEl = byId(countId);
    if (dateEl) dateEl.textContent = shortDateFormatter.format(new Date(Date.UTC(date.year, date.month, date.day, 12)));
    if (countEl) {
      countEl.textContent = dayStatus(date, today);
      const delta = utcDayNumber(date.year, date.month, date.day) - utcDayNumber(today.year, today.month - 1, today.day);
      countEl.classList.toggle('is-past', delta < 0);
    }
  };
  const update = () => {
    const now = new Date();
    const today = partsInLondon(now);
    byId('deadline-today-date').textContent = dateFormatter.format(now);
    byId('deadline-uk-time').textContent = timeFormatter.format(now);

    // Self Assessment relates to the most recently completed tax year.
    const saStartYear = (today.month > 4 || (today.month === 4 && today.day >= 6)) ? today.year - 1 : today.year - 2;
    byId('deadline-sa-year').textContent = taxYearLabel(saStartYear);
    byId('deadline-sa-period').textContent = `Tax year 6 April ${saStartYear} – 5 April ${saStartYear + 1}`;
    setDeadline('deadline-paper-date', 'deadline-paper-count', { year: saStartYear + 1, month: 9, day: 31 }, today);
    setDeadline('deadline-online-date', 'deadline-online-count', { year: saStartYear + 2, month: 0, day: 31 }, today);

    // MTD deadlines follow the active tax year: Q1/Q2 in-year, Q3/Q4 the following calendar year.
    const mtdStartYear = (today.month > 4 || (today.month === 4 && today.day >= 6)) ? today.year : today.year - 1;
    byId('deadline-mtd-year').textContent = taxYearLabel(mtdStartYear);
    const deadlines = [
      { q: 'q1', year: mtdStartYear, month: 7, day: 7 },
      { q: 'q2', year: mtdStartYear, month: 10, day: 7 },
      { q: 'q3', year: mtdStartYear + 1, month: 1, day: 7 },
      { q: 'q4', year: mtdStartYear + 1, month: 4, day: 7 }
    ];
    deadlines.forEach((item) => {
      const date = { year: item.year, month: item.month, day: item.day };
      setDeadline(`mtd-${item.q}-date`, `mtd-${item.q}-count`, date, today);
      const row = byId(`mtd-${item.q}-row`);
      if (row) {
        const delta = utcDayNumber(date.year, date.month, date.day) - utcDayNumber(today.year, today.month - 1, today.day);
        row.classList.toggle('is-past', delta < 0);
        row.classList.toggle('is-next', delta >= 0 && !deadlines.slice(0, deadlines.indexOf(item)).some((prev) => utcDayNumber(prev.year, prev.month, prev.day) - utcDayNumber(today.year, today.month - 1, today.day) >= 0));
        const count = byId(`mtd-${item.q}-count`);
        if (count) count.classList.toggle('is-past', delta < 0);
      }
    });
  };

  update();
  window.setInterval(update, 1000);
})();
