(() => {
  const debug = new URLSearchParams(location.search).get('analytics_debug') === '1';
  const production = location.hostname === 'tempestshaw.github.io' && location.pathname.startsWith('/FastPin/');
  if (!production && !debug) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', 'G-1H324QQV06', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_path: '/FastPin/',
    ...(debug ? { debug_mode: true } : {}),
  });

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented) return;
    if (!link.href.startsWith('https://github.com/TempestShaw/FastPin/releases/')) return;
    const os = link.href.endsWith('/FastPin-macOS.dmg') ? 'macos'
      : link.href.endsWith('/FastPin-Windows-x64.zip') ? 'windows' : null;
    if (os) gtag('event', 'installer_click', { target_os: os });
  });

  const demo = document.querySelector('.native-demo video');
  demo?.addEventListener('playing', () => gtag('event', 'demo_start'), { once: true });
  demo?.addEventListener('ended', () => gtag('event', 'demo_complete'), { once: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-1H324QQV06';
  document.head.appendChild(script);
})();
