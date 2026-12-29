(() => {
  if (location.hostname !== 'j-mogi.github.io') return;
  const id = 'G-PKMM34BWSY';
  const key = 'itbit-analytics-v1';
  const settings = document.getElementById('analytics-settings');
  const panel = document.createElement('aside');
  panel.id = 'analytics-panel';
  panel.hidden = true;
  const notice = document.createElement('p');
  const accept = document.createElement('button');
  const decline = document.createElement('button');
  panel.append(notice, accept, decline);
  document.body.append(panel);
  settings.hidden = false;

  function translate() {
    const english = document.documentElement.lang === 'en';
    notice.textContent = english
      ? 'With your permission, ITBIT LAB uses Google Analytics cookies to measure page visits and clicks on PicFit and Routick download links. Change your choice anytime in Analytics settings below.'
      : '동의하시면 ITBIT LAB이 Google 애널리틱스 쿠키를 사용해 페이지 방문과 PicFit 및 Routick 다운로드 클릭 정보를 Google에 전송합니다. 하단 방문 통계 설정에서 언제든 변경할 수 있어요.';
    accept.textContent = english ? 'Allow' : '동의';
    decline.textContent = english ? 'Decline' : '거절';
  }
  translate();
  new MutationObserver(translate).observe(document.documentElement, {attributeFilter:['lang']});
  settings.onclick = () => { panel.hidden = false; accept.focus(); };

  let started = false;
  function gtag() { window.dataLayer.push(arguments); }
  function start() {
    if (started) return;
    window["ga-disable-" + id] = false;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', id, {
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'none'
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
    function track(event) {
      const link = event.target.closest('a[data-picfit], a[data-routick]');
      if (!link || event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return;
      const app = link.hasAttribute('data-routick') ? 'routick' : 'picfit';
      gtag('event', app + '_download_click', {
        send_to: id, link_placement: link.dataset[app], link_url: link.href
      });
    }
    document.addEventListener('click', track);
    document.addEventListener('auxclick', track);
  }

  function choose(value) {
    panel.hidden = true;
    try { localStorage.setItem(key, value); } catch {}
    if (value === 'yes') return start();
    window['ga-disable-' + id] = true;
    for (const name of ['_ga', '_ga_' + id.slice(2)]) {
      document.cookie = name + '=; Max-Age=0; Path=/';
    }
    if (started) location.reload();
  }
  accept.onclick = () => choose('yes');
  decline.onclick = () => choose('no');
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) location.reload();
  });
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  if (choice === 'yes') start();
  else if (choice !== 'no') panel.hidden = false;
})();
