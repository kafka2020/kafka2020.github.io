// ── ТЕМА ──
const root = document.documentElement;
function toggleTheme(){
  const dark = root.getAttribute('data-theme') === 'dark';
  root.setAttribute('data-theme', dark ? 'light' : 'dark');
  document.getElementById('iconSun').style.display  = dark ? 'none' : 'block';
  document.getElementById('iconMoon').style.display = dark ? 'block' : 'none';
  document.querySelector('[data-i="theme"]').textContent = dark ? i18n[lang].theme_dark : i18n[lang].theme_light;
  localStorage.setItem('theme', dark ? 'light' : 'dark');
}
(function(){
  const saved = localStorage.getItem('theme');
  if(saved === 'dark'){
    root.setAttribute('data-theme','dark');
    document.getElementById('iconSun').style.display  = 'block';
    document.getElementById('iconMoon').style.display = 'none';
  }
})();

function triggerPrint(){ window.print(); }


// ── ЯЗЫК ──

let lang = localStorage.getItem('lang') || 'ru';
root.setAttribute('data-lang', lang);

function applyLang(){
  const t = i18n[lang];
  document.querySelectorAll('[data-i]').forEach(el => {
    const key = el.getAttribute('data-i');
    if(t[key] !== undefined) el.textContent = t[key];
  });
  document.getElementById('langLabel').textContent = lang === 'ru' ? 'EN' : 'RU';
  document.documentElement.setAttribute('lang', lang);
  const isDark = root.getAttribute('data-theme') === 'dark';
  const themeEl = document.querySelector('[data-i="theme"]');
  if(themeEl) themeEl.textContent = isDark ? t.theme_light : t.theme_dark;
}

function toggleLang(){
  lang = lang === 'ru' ? 'en' : 'ru';
  localStorage.setItem('lang', lang);
  root.setAttribute('data-lang', lang);
  // fade out
  document.body.style.transition = 'opacity .18s';
  document.body.style.opacity = '0';
  setTimeout(() => {
    applyLang();
    document.body.style.opacity = '1';
    // per-element stagger
    root.classList.add('lang-animating');
    const els = document.querySelectorAll('[data-i]');
    // Cap stagger total at ~250ms so no element can finish past the 320ms keyframe
    const totalStagger = 250;
    const step = els.length > 0 ? Math.min(6, totalStagger / els.length) : 0;
    els.forEach((el, i) => {
      el.style.animationDelay = (i * step) + 'ms';
    });
    setTimeout(() => {
      root.classList.remove('lang-animating');
      els.forEach(el => {
        el.style.animationDelay = '';
        el.style.animation = '';
        el.style.opacity = '';
        el.style.transform = '';
      });
    }, totalStagger + 360);
  }, 180);
}

// init
applyLang();
