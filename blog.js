const search = document.querySelector('#search');
const topics = document.querySelector('#topics');
if (search && topics) {
  const rows = [...document.querySelectorAll('#toc li')];
  const cards = [...document.querySelectorAll('.card')];
  const expand = document.querySelector('#expand');
  const limit = 5;
  let topic = '전체';
  let expanded = false;
  function filter() {
    const input = search.querySelector('input').value.trim().toLowerCase();
    const words = input.split(/\s+/);
    const compact = !input && topic === '전체';
    let count = 0;
    rows.forEach((row, i) => {
      const card = cards[i];
      const text = (card.dataset.title + ' ' + card.textContent).toLowerCase();
      const match = (topic === '전체' || topic === row.dataset.topic) && words.every(w => text.includes(w));
      card.hidden = !match;
      row.hidden = !match || (compact && !expanded && count >= limit);
      if (match) count++;
    });
    document.querySelector('#total').textContent = count + '개';
    document.querySelector('#empty').hidden = count > 0;
    expand.hidden = !compact || count <= limit;
    expand.setAttribute('aria-expanded', String(expanded || !compact));
    expand.textContent = expanded ? '목차 접기 ↑' : '전체 ' + count + '개 보기 ↓';
  }
  topics.onclick = e => {
    if (!e.target.matches('button')) return;
    topic = e.target.textContent;
    for (const b of topics.children) b.setAttribute('aria-pressed', String(b === e.target));
    expanded = false;
    filter();
  };
  expand.onclick = () => {
    expanded = !expanded;
    filter();
    if (!expanded) topics.scrollIntoView({block:'nearest'});
  };
  search.hidden = topics.hidden = false;
  search.oninput = filter;
  window.addEventListener('pageshow', filter);
  filter();
}
const sale = document.querySelector('#sale');
if (sale) {
  const end = Date.parse(sale.dataset.end || '2027-01-05T10:42:00+09:00');
  let timer;
  function refresh() {
    clearTimeout(timer);
    const left = end - Date.now();
    sale.hidden = left <= 0;
    if (sale.hidden) return;
    const img = sale.querySelector('img');
    if (img && !img.hasAttribute('src')) img.src = img.dataset.src;
    timer = setTimeout(refresh, Math.min(left, 86400000));
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange',refresh);
}
