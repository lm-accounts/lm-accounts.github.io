/* LM Accounts 2026/27 self-employed tax estimator. */
(() => {
  'use strict';
  const byId = id => document.getElementById(id);

  function initTaxCalculator() {
    const incomeInput = byId('tax-calc-income');
    const expensesInput = byId('tax-calc-expenses');
    const regionInput = byId('tax-calc-region');
    const calculateButton = byId('tax-calc-calculate');
    const clearButton = byId('tax-calc-clear');
    if (!incomeInput || !expensesInput || !regionInput) return;

    const outputIds = [
      'tax-calc-profit', 'tax-calc-income-tax', 'tax-calc-class4',
      'tax-calc-total', 'tax-calc-after-tax'
    ];
    const currency = new Intl.NumberFormat('en-GB', {
      style: 'currency', currency: 'GBP', maximumFractionDigits: 0,
      minimumFractionDigits: 0
    });
    const money = amount => currency.format(Math.max(0, Number(amount) || 0));

    function readAmount(input) {
      const value = input.value.trim() === '' ? NaN : Number(input.value);
      return Number.isFinite(value) && value >= 0 ? value : NaN;
    }

    function personalAllowance(profit) {
      return Math.max(0, 12570 - Math.max(0, (profit - 100000) / 2));
    }

    function incomeTax(profit, region) {
      const allowance = personalAllowance(profit);
      const taxable = Math.max(0, profit - allowance);
      let bands;
      if (region === 'scotland') {
        // 2026/27 Scottish bands, with the advanced band adjusted for any tapered allowance.
        const advancedBand = Math.max(0, 125140 - allowance - 62430);
        bands = [
          [3967, 0.19], [12989, 0.20], [14136, 0.21],
          [31338, 0.42], [advancedBand, 0.45], [Infinity, 0.48]
        ];
      } else {
        // 2026/27 England, Wales and Northern Ireland bands.
        const higherBand = Math.max(0, 125140 - allowance - 37700);
        bands = [[37700, 0.20], [higherBand, 0.40], [Infinity, 0.45]];
      }
      let remaining = taxable;
      let tax = 0;
      for (const [width, rate] of bands) {
        if (remaining <= 0) break;
        const taxableInBand = Math.min(remaining, width);
        tax += taxableInBand * rate;
        remaining -= taxableInBand;
      }
      return tax;
    }

    function class4NationalInsurance(profit) {
      const mainBand = Math.max(0, Math.min(profit, 50270) - 12570);
      const upperBand = Math.max(0, profit - 50270);
      return mainBand * 0.06 + upperBand * 0.02;
    }

    function showBlankResults() {
      outputIds.forEach(id => {
        const output = byId(id);
        if (output) output.textContent = '—';
      });
      const profitOutput = byId('tax-calc-profit');
      if (profitOutput) profitOutput.classList.remove('number-green');
    }

    function setCurrency(id, value) {
      const output = byId(id);
      if (!output) return;
      output.textContent = money(value);
      output.dir = 'ltr';
      output.lang = 'en-GB';
    }

    function update() {
      const income = readAmount(incomeInput);
      const expenses = readAmount(expensesInput);
      if (!Number.isFinite(income) || !Number.isFinite(expenses)) {
        showBlankResults();
        return false;
      }

      const profit = Math.max(0, income - expenses);
      const tax = incomeTax(profit, regionInput.value);
      const class4 = class4NationalInsurance(profit);
      const total = tax + class4;
      const afterTax = Math.max(0, profit - total);

      setCurrency('tax-calc-profit', profit);
      setCurrency('tax-calc-income-tax', tax);
      setCurrency('tax-calc-class4', class4);
      setCurrency('tax-calc-total', total);
      setCurrency('tax-calc-after-tax', afterTax);
      const profitOutput = byId('tax-calc-profit');
      if (profitOutput) profitOutput.classList.toggle('number-green', profit > 0);
      return true;
    }

    // Recalculate as the visitor edits either amount or changes their tax region.
    incomeInput.addEventListener('input', update);
    expensesInput.addEventListener('input', update);
    regionInput.addEventListener('change', update);

    if (calculateButton) {
      calculateButton.addEventListener('click', event => {
        event.preventDefault();
        if (!incomeInput.value.trim()) { incomeInput.focus(); return; }
        if (!expensesInput.value.trim()) { expensesInput.focus(); return; }
        update();
      });
    }

    if (clearButton) {
      clearButton.addEventListener('click', event => {
        event.preventDefault();
        incomeInput.value = '';
        expensesInput.value = '';
        regionInput.value = 'rUK';
        showBlankResults();
        incomeInput.focus();
      });
    }

    window.addEventListener('lmaccounts:languagechange', update);
    showBlankResults();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTaxCalculator, { once: true });
  } else {
    initTaxCalculator();
  }
})();


/* LM Accounts FAQ search, topic filters and single-open accordion. */
(() => {
  'use strict';
  function initFaq() {
    const root = document.querySelector('.faq-section');
    if (!root || root.dataset.faqReady === 'true') return;
    root.dataset.faqReady = 'true';
    const search = root.querySelector('#faq-search');
    const filters = [...root.querySelectorAll('[data-faq-filter]')];
    const categories = [...root.querySelectorAll('[data-faq-category]')];
    const items = [...root.querySelectorAll('[data-faq-item]')];
    const count = root.querySelector('#faq-results-count');
    const noResults = root.querySelector('#faq-no-results');
    if (!search || !filters.length || !categories.length) return;
    let activeCategory = 'getting-to-know';

    function isArabic() { return document.documentElement.lang === 'ar'; }
    function setActiveFilter(id) {
      filters.forEach(button => {
        const active = button.dataset.faqFilter === id;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
    function update() {
      const query = search.value.trim().toLocaleLowerCase();
      let visibleCount = 0;
      categories.forEach(category => {
        let categoryCount = 0;
        const categoryId = category.dataset.faqCategory;
        const categoryIsActive = categoryId === activeCategory;
        category.querySelectorAll('[data-faq-item]').forEach(item => {
          const matches = !query || item.textContent.toLocaleLowerCase().includes(query);
          const visible = query ? matches : categoryIsActive;
          item.hidden = !visible;
          if (visible) categoryCount += 1;
          if (!visible && item.open) item.open = false;
        });
        category.hidden = categoryCount === 0;
        visibleCount += categoryCount;
      });
      if (noResults) noResults.hidden = visibleCount !== 0;
      if (count) {
        count.textContent = isArabic()
          ? `عرض ${new Intl.NumberFormat('ar').format(visibleCount)} من أصل ١٥ سؤالًا`
          : `Showing ${visibleCount} of 15 questions`;
      }
      if (!query) setActiveFilter(activeCategory);
      else filters.forEach(button => { button.classList.remove('is-active'); button.setAttribute('aria-pressed','false'); });
    }

    filters.forEach(button => button.addEventListener('click', () => {
      activeCategory = button.dataset.faqFilter;
      search.value = '';
      categories.forEach(category => category.querySelectorAll('details[open]').forEach(item => { item.open = false; }));
      update();
    }));
    search.addEventListener('input', update);
    items.forEach(item => item.addEventListener('toggle', () => {
      if (!item.open) return;
      items.forEach(other => { if (other !== item) other.open = false; });
    }));
    window.addEventListener('lmaccounts:languagechange', update);
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFaq, {once:true});
  else initFaq();
})();
