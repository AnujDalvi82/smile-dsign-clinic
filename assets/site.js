/* Shared behaviour for every page: intro curtain, nav, drawer, toast, reveal, FAQ filter, copy, TOC progress, year. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Apple-style smile + cursive intro curtain -> smooth slide up
  const curtain = $('#introCurtain');
  if (curtain) {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      curtain.remove();
    } else {
      document.body.classList.add('intro-lock');
      let done = false;
      const dismiss = () => {
        if (done) return;
        done = true;
        curtain.classList.add('exit');
        document.body.classList.remove('intro-lock');
        setTimeout(() => curtain.remove(), 980);
      };
      let timer;
      const start = () => {
        curtain.classList.add('play');
        timer = setTimeout(dismiss, 2950);
      };
      if (document.fonts && document.fonts.ready) {
        Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 450))]).then(start);
      } else {
        requestAnimationFrame(start);
      }
      curtain.addEventListener('click', () => { clearTimeout(timer); dismiss(); });
      addEventListener('keydown', e => {
        if ((e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') && !done) {
          clearTimeout(timer); dismiss();
        }
      }, { once: true });
    }
  }

  const yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // nav state
  const nav = $('#nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', scrollY > 30);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // drawer
  const drawer = $('#drawer');
  if (drawer) {
    const burger = $('#burger');
    const closeBtn = $('#drawerClose');
    if ('inert' in drawer) drawer.inert = true;
    const setDrawer = open => {
      drawer.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      if ('inert' in drawer) drawer.inert = !open;
      if (burger) burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && closeBtn) closeBtn.focus();
      if (!open && burger) burger.focus();
    };
    if (burger) burger.onclick = () => setDrawer(true);
    if (closeBtn) closeBtn.onclick = () => setDrawer(false);
    $$('a', drawer).forEach(a => a.addEventListener('click', () => setDrawer(false)));
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) setDrawer(false);
    });
  }

  // active primary nav highlight
  const navLinks = $$('.nav nav a');
  const sectionTargets = navLinks
    .map(a => {
      const href = a.getAttribute('href') || '';
      if (href === '/blog' && location.pathname.startsWith('/blog')) {
        a.classList.add('active');
        return null;
      }
      if (!href.startsWith('/#')) return null;
      const el = document.getElementById(href.slice(2));
      return el ? { a, el } : null;
    })
    .filter(Boolean);

  if (sectionTargets.length && 'IntersectionObserver' in window) {
    const navIO = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(l => l.classList.remove('active'));
        const hit = sectionTargets.find(t => t.el === entry.target);
        if (hit) hit.a.classList.add('active');
      });
    }, { rootMargin: '-30% 0px -55% 0px', threshold: 0 });
    sectionTargets.forEach(t => navIO.observe(t.el));
  }

  // toast (used by other scripts)
  window.siteToast = msg => {
    const t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600);
  };

  // social links not connected yet
  $$('[data-social]').forEach(a => a.addEventListener('click', e => {
    if (a.getAttribute('href') === '#') { e.preventDefault(); window.siteToast(a.getAttribute('aria-label') + ' link coming soon'); }
  }));

  // copy-to-clipboard buttons
  $$('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    const val = btn.getAttribute('data-copy');
    const lbl = btn.getAttribute('data-copy-label') || 'Copied';
    try {
      await navigator.clipboard.writeText(val);
      window.siteToast(lbl + ': ' + val);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = val; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); window.siteToast(lbl + ': ' + val); }
      catch { window.siteToast('Please copy: ' + val); }
      ta.remove();
    }
  }));

  // FAQ search & category filter (static <details> stay in HTML for SEO/AEO/GEO)
  const faqSearch = $('#faqSearch');
  const faqList = $('#faqList');
  if (faqList) {
    const items = $$('.faq-item', faqList);
    const catBtns = $$('[data-faq-cat]');
    const countEl = $('#faqCount');
    const emptyEl = $('#faqEmpty');
    let activeCat = 'all';

    const applyFaqFilter = () => {
      const q = (faqSearch ? faqSearch.value : '').trim().toLowerCase();
      let shown = 0;
      items.forEach(item => {
        const catOk = activeCat === 'all' || item.dataset.cat === activeCat;
        const textOk = !q || item.textContent.toLowerCase().includes(q);
        const show = catOk && textOk;
        item.hidden = !show;
        if (show) shown++;
      });
      if (countEl) countEl.textContent = shown === 1 ? '1 question shown' : `${shown} questions shown`;
      if (emptyEl) emptyEl.hidden = shown > 0;
    };

    catBtns.forEach(btn => btn.addEventListener('click', () => {
      activeCat = btn.dataset.faqCat;
      catBtns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      applyFaqFilter();
    }));

    if (faqSearch) faqSearch.addEventListener('input', applyFaqFilter);
  }

  // article reading progress & active TOC link
  const bar = $('#readProgress');
  const article = $('.article');
  if (bar && article) {
    const updateProgress = () => {
      const rect = article.getBoundingClientRect();
      const total = Math.max(1, article.offsetHeight - window.innerHeight * 0.6);
      const passed = Math.min(Math.max(-rect.top + window.innerHeight * 0.25, 0), total);
      bar.style.width = ((passed / total) * 100).toFixed(1) + '%';
    };
    addEventListener('scroll', updateProgress, { passive: true });
    addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
  }

  const tocLinks = $$('.toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const tocMap = tocLinks
      .map(a => ({ a, el: document.getElementById(a.getAttribute('href').slice(1)) }))
      .filter(t => t.el);
    const tocIO = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        tocLinks.forEach(l => l.classList.remove('active'));
        const hit = tocMap.find(t => t.el === entry.target);
        if (hit) hit.a.classList.add('active');
      });
    }, { rootMargin: '-18% 0px -68% 0px', threshold: 0 });
    tocMap.forEach(t => tocIO.observe(t.el));
  }

  // interactive comparison slider (keyboard, mouse & touch accessible)
  const csFrame = $('#compareFrame');
  const csRange = $('#compareRange');
  if (csFrame && csRange) {
    const syncSlider = () => csFrame.style.setProperty('--pos', csRange.value + '%');
    csRange.addEventListener('input', syncSlider);
    syncSlider();
  }

  // reveal on scroll
  const rvElements = $$('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

    rvElements.forEach(el => io.observe(el));

    // Fallback: reveal any elements already in or near viewport if observer did not fire
    setTimeout(() => {
      $$('.rv:not(.in)').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 60) {
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    }, 1200);
  } else {
    rvElements.forEach(el => el.classList.add('in'));
  }
})();
