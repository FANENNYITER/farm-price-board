(() => {
  const date = new Intl.DateTimeFormat('en', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  }).format(new Date());
  document.getElementById('updated-date').textContent = date;
})();
