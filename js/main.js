/* Orbivex Technologies – Portfolio Filters & Blog Category Filters */
(function () {
  'use strict';

  // Portfolio category filtering
  const filterBtns = document.querySelectorAll('[data-portfolio-filter]');
  const portfolioItems = document.querySelectorAll('[data-portfolio-category]');

  if (filterBtns.length && portfolioItems.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        const filter = btn.getAttribute('data-portfolio-filter');
        portfolioItems.forEach(function (item) {
          const category = item.getAttribute('data-portfolio-category');
          if (filter === 'all' || category === filter) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // Blog category filtering
  const blogBtns = document.querySelectorAll('[data-blog-filter]');
  const blogCards = document.querySelectorAll('[data-blog-category]');

  if (blogBtns.length && blogCards.length) {
    blogBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        blogBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        const filter = btn.getAttribute('data-blog-filter');
        blogCards.forEach(function (card) {
          const cat = card.getAttribute('data-blog-category');
          if (filter === 'all' || cat === filter) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
})();