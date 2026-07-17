(function () {
  var buttons = document.querySelectorAll('.filter-btn');
  var items = document.querySelectorAll('[data-company]');
  var activeCategory = 'all';
  var activeCompany = 'all';

  if (!buttons.length || !items.length) return;

  function applyFilters() {
    items.forEach(function (item) {
      var company = item.getAttribute('data-company');
      var category = item.getAttribute('data-category');
      var categoryMatch = activeCategory === 'all' || category === activeCategory;
      var companyMatch = activeCompany === 'all' || company === activeCompany;
      item.classList.toggle('hidden', !(categoryMatch && companyMatch));
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var type = btn.getAttribute('data-filter-type');
      var value = btn.getAttribute('data-filter');

      if (type === 'category') {
        activeCategory = value;
      } else if (type === 'company') {
        activeCompany = value;
      }

      buttons.forEach(function (b) {
        if (b.getAttribute('data-filter-type') === type) {
          b.classList.toggle('active', b === btn);
        }
      });

      applyFilters();
    });
  });
})();
