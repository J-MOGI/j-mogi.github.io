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
  document.title = en ? 'ITBIT LAB · Routick Routine Timer & PicFit Photo Compressor' : 'ITBIT LAB · Routick 루틴 타이머와 PicFit 사진 압축';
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

function updateRoutickOffer() {
  const now = Date.now();
  const start = Date.parse('2026-12-28T16:00:00+09:00');
  const end = Date.parse('2027-01-11T16:00:00+09:00');
  $('#routick-sale').hidden = now < start || now >= end;
}
updateRoutickOffer();
window.addEventListener('pageshow', updateRoutickOffer);
setInterval(updateRoutickOffer, 1000);
