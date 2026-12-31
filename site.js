const $ = selector => document.querySelector(selector);
const menu = $('#menu');
const lang = $('#lang');
const slider = $('#slider');
const translated = document.querySelectorAll('[data-en]');
translated.forEach(el => el.dataset.ko = el.textContent);

function setLanguage(en) {
  const code = en ? 'en' : 'ko';
  document.documentElement.lang = code;
  translated.forEach(el => el.textContent = el.dataset[code]);
  lang.textContent = en ? 'KO' : 'EN';
  lang.lang = en ? 'ko' : 'en';
  lang.setAttribute('aria-label', en ? '한국어' : 'English');
  menu.setAttribute('aria-label', en ? 'Menu' : '메뉴');
  slider.setAttribute('aria-label', en ? 'Original photo percentage' : '원본 사진 표시 비율');
  $('.compare img').alt = en ? 'Jeju coast' : '제주 해안 풍경';
  $('#privacy').href = en ? 'picfit/privacy/#en' : 'picfit/privacy/';
  document.title = en ? 'ITBIT LAB · Games and Utilities' : 'ITBIT LAB · 게임과 유틸리티';
}
let saved;
try { saved = localStorage.getItem('language'); } catch {}
setLanguage(saved ? saved === 'en' : !navigator.language.startsWith('ko'));
lang.onclick = () => {
  setLanguage(document.documentElement.lang !== 'en');
  try { localStorage.setItem('language', document.documentElement.lang); } catch {}
};

function toggleMenu(open) {
  $('#nav').classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
slider.oninput = () => slider.parentElement.style.setProperty('--split', slider.value + '%');
slider.oninput();

const offers = document.querySelectorAll('.launch-offer');
function updateOffers() {
  const now = Date.now();
  for (const offer of offers) {
    offer.hidden = now < Date.parse(offer.dataset.start) || now >= Date.parse(offer.dataset.end);
  }
}
updateOffers();
window.addEventListener('pageshow', updateOffers);
setInterval(updateOffers, 1000);
