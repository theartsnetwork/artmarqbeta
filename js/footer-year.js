(function() {
  var currentYear = new Date().getFullYear();
  var yearNodes = document.querySelectorAll('[data-current-year]');

  for (var i = 0; i < yearNodes.length; i++) {
    yearNodes[i].textContent = currentYear;
  }
})();
