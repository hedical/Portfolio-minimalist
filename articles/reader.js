{
  // language, shared with the portfolio
  const root = document.documentElement;
  const setLang = l => { root.dataset.l = l; root.lang = l; try { localStorage.setItem('hc-lang', l); } catch (e) {} };
  let saved = null;
  try { saved = localStorage.getItem('hc-lang'); } catch (e) {}
  setLang(saved || ((navigator.language || 'fr').startsWith('fr') ? 'fr' : 'en'));
  const btn = document.getElementById('lang');
  if (btn) btn.addEventListener('click', () => setLang(root.dataset.l === 'fr' ? 'en' : 'fr'));

  // reading progress and active heading
  const bar = document.getElementById('progress');
  const prose = document.querySelector('.prose');
  const links = [...document.querySelectorAll('.toc a')];
  const heads = links.map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  const onScroll = () => {
    if (bar && prose) {
      const r = prose.getBoundingClientRect();
      const done = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      bar.style.width = (done * 100) + '%';
    }
    let cur = -1;
    heads.forEach((h, i) => { if (h.getBoundingClientRect().top < 120) cur = i; });
    links.forEach((a, i) => a.classList.toggle('on', i === cur));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
