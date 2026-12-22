const search = document.querySelector('#search');
if (search) {
  search.hidden = false;
  const cards = [...document.querySelectorAll('.card')];
  const filter = () => {
    const words = search.querySelector('input').value.trim().toLowerCase().split(/\s+/);
    for (const card of cards) {
      card.hidden = !words.every(word => (card.dataset.title+" "+card.textContent).toLowerCase().includes(word));
    }
    document.querySelector('#empty').hidden = cards.some(c => !c.hidden);
  };
  search.oninput = filter;
  window.addEventListener('pageshow', filter);
}
const sale = document.querySelector('#sale');
if (sale) {
  const end = Date.parse('2027-01-05T10:42:00+09:00');
  let timer;
  function refresh() {
    clearTimeout(timer);
    const left = end - Date.now();
    sale.hidden = left <= 0;
    if (sale.hidden) return;
    const img = sale.querySelector('img');
    if (!img.hasAttribute('src')) img.src = img.dataset.src;
    timer = setTimeout(refresh, Math.min(left, 86400000));
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange',refresh);
}
