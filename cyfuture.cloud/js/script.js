/* =========================================================================
   [OPEN] 1. HERO SLIDER & HEADER / MOBILE NAVIGATION
   ========================================================================= */
(() => {
  'use strict';

  const slides = [...document.querySelectorAll('.hero-slide')];
  const dots = [...document.querySelectorAll('.slide-dot')];
  const totalEl = document.getElementById('totalSlides');
  const curEl = document.getElementById('currentSlide');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const hero = document.querySelector('.hero');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (totalEl && slides.length) {
    totalEl.textContent = String(slides.length).padStart(2, '0');
  }

  let current = 0;
  let timer = null;

  function go(index) {
    if (!slides.length) return;
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const isActive = i === current;
      slide.classList.toggle('active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });
    dots.forEach((dot, i) => {
      const isActive = i === current;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-current', String(isActive));
    });
    if (curEl) {
      curEl.textContent = String(current + 1).padStart(2, '0');
    }
  }

  function stopAutoplay() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    if (!reducedMotion.matches && !document.hidden && slides.length > 1) {
      timer = setInterval(() => go(current + 1), 6500);
    }
  }

  prevBtn?.addEventListener('click', () => { go(current - 1); startAutoplay(); });
  nextBtn?.addEventListener('click', () => { go(current + 1); startAutoplay(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { go(i); startAutoplay(); }));

  hero?.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { go(current - 1); startAutoplay(); }
    if (e.key === 'ArrowRight') { go(current + 1); startAutoplay(); }
  });

  hero?.addEventListener('mouseenter', stopAutoplay);
  hero?.addEventListener('mouseleave', startAutoplay);
  hero?.addEventListener('focusin', stopAutoplay);
  hero?.addEventListener('focusout', e => {
    if (!hero.contains(e.relatedTarget)) startAutoplay();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });

  // Mobile Menu & Navigation Dropdowns
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  function closeAllDropdowns() {
    document.querySelectorAll('.nav-item.open').forEach(item => {
      item.classList.remove('open');
      item.querySelector('.nav-trigger, button')?.setAttribute('aria-expanded', 'false');
    });
  }

  function closeMobileNav() {
    nav?.classList.remove('mobile-open');
    toggle?.setAttribute('aria-expanded', 'false');
  }

  toggle?.addEventListener('click', () => {
    if (!nav) return;
    const isOpen = nav.classList.toggle('mobile-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  document.querySelectorAll('.nav-trigger').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const item = btn.closest('.nav-item') || btn.parentElement;
      if (!item) return;
      const willOpen = !item.classList.contains('open');
      closeAllDropdowns();
      item.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-item')) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeMobileNav();
      closeAllDropdowns();
    }
  });

  if (slides.length) {
    go(0);
    startAutoplay();
  }
})();
/* =========================================================================
   [CLOSE] 1. HERO SLIDER & HEADER / MOBILE NAVIGATION
   ========================================================================= */


/* =========================================================================
   [OPEN] 2. PRODUCT CATEGORY SUBNAVIGATION & ANNOUNCEMENT TICKER
   ========================================================================= */
(() => {
  'use strict';

  const categoryButtons = [...document.querySelectorAll('.cloud-category-btn')];

  function activateCategory(button) {
    const wrap = button.closest('.cloud-mega');
    if (!wrap) return;
    const targetId = button.dataset.category;

    wrap.querySelectorAll('.cloud-category-btn').forEach(btn => {
      const isSelected = btn === button;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    wrap.querySelectorAll('.cloud-category-panel').forEach(panel => {
      panel.classList.toggle('active', Boolean(targetId) && panel.id === targetId);
    });
  }

  categoryButtons.forEach(button => {
    button.addEventListener('mouseenter', () => activateCategory(button));
    button.addEventListener('focus', () => activateCategory(button));
    button.addEventListener('click', () => activateCategory(button));
  });

  const ticker = document.querySelector('.news-ticker');
  if (!ticker) return;
  const pauseBtn = ticker.querySelector('.ticker-pause');
  const closeBtn = ticker.querySelector('.ticker-close');

  pauseBtn?.addEventListener('click', () => {
    const isStopped = ticker.classList.toggle('ticker-stopped');
    pauseBtn.textContent = isStopped ? '▶' : 'Ⅱ';
    pauseBtn.setAttribute('aria-label', isStopped ? 'Resume announcements' : 'Pause announcements');
  });

  closeBtn?.addEventListener('click', () => {
    ticker.hidden = true;
    ticker.style.display = 'none';
  });
})();
/* =========================================================================
   [CLOSE] 2. PRODUCT CATEGORY SUBNAVIGATION & ANNOUNCEMENT TICKER
   ========================================================================= */


/* =========================================================================
   [OPEN] 3. TOP ANNOUNCEMENT CAROUSEL (.cf-announcements)
   ========================================================================= */
(() => {
  'use strict';

  const el = document.querySelector('.cf-announcements');
  if (!el) return;

  const slides = [...el.querySelectorAll('.cf-ann-slide')];
  const dots = [...el.querySelectorAll('[data-ann-dot]')];
  const prevBtn = el.querySelector('[data-ann-prev]');
  const nextBtn = el.querySelector('[data-ann-next]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!slides.length) return;

  let index = 0;
  let timer = null;

  function show(n) {
    index = (n + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const isCurrent = i === index;
      slide.classList.toggle('is-current', isCurrent);
      slide.setAttribute('aria-hidden', String(!isCurrent));
      slide.querySelector('a')?.setAttribute('tabindex', isCurrent ? '0' : '-1');
    });
    dots.forEach((dot, i) => {
      const isCurrent = i === index;
      dot.classList.toggle('is-current', isCurrent);
      if (isCurrent) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  function stop() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    stop();
    if (!reducedMotion.matches && !document.hidden && slides.length > 1) {
      timer = setInterval(() => show(index + 1), 4500);
    }
  }

  prevBtn?.addEventListener('click', () => { show(index - 1); start(); });
  nextBtn?.addEventListener('click', () => { show(index + 1); start(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); start(); }));

  el.addEventListener('mouseenter', stop);
  el.addEventListener('mouseleave', start);
  el.addEventListener('focusin', stop);
  el.addEventListener('focusout', e => {
    if (!el.contains(e.relatedTarget)) start();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  show(0);
  start();
})();
/* =========================================================================
   [CLOSE] 3. TOP ANNOUNCEMENT CAROUSEL (.cf-announcements)
   ========================================================================= */


/* =========================================================================
   [OPEN] 4. INTERACTIVE WORKLOAD TABS (#v7-workloads)
   ========================================================================= */
(() => {
  'use strict';

  const root = document.getElementById('v7-workloads');
  if (!root) return;

  const data = {
    ai: {
      number: '01 / COMPUTE-INTENSIVE',
      title: 'Power the intelligence behind tomorrow.',
      description: 'Experiment with new models, run training pipelines and scale inference on GPU-ready infrastructure.',
      art: 'AI<span>✦</span>'
    },
    apps: {
      number: '02 / BUSINESS APPLICATIONS',
      title: 'Keep business-critical applications moving.',
      description: 'Build flexible infrastructure foundations for everyday enterprise applications and growing digital platforms.',
      art: 'APP<span>↗</span>'
    },
    data: {
      number: '03 / DATA PLATFORMS',
      title: 'Make more of every data point.',
      description: 'Support data pipelines, analytics environments and insights with adaptable cloud compute and storage.',
      art: 'DATA<span>✳</span>'
    },
    recovery: {
      number: '04 / RESILIENCE',
      title: 'Be ready for what comes next.',
      description: 'Support backup, recovery planning and business continuity with cloud-based infrastructure options.',
      art: 'DR<span>✓</span>'
    }
  };

  const tabs = [...root.querySelectorAll('.workload-tab')];
  const numberEl = root.querySelector('#v7-workload-number');
  const titleEl = root.querySelector('#v7-workload-title');
  const descEl = root.querySelector('#v7-workload-description');
  const artEl = root.querySelector('#v7-workload-art');

  function activate(btn) {
    const item = data[btn.dataset.workload];
    if (!item) return;

    tabs.forEach(tab => {
      const isSelected = tab === btn;
      tab.classList.toggle('active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    if (numberEl) numberEl.textContent = item.number;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.description;
    if (artEl) artEl.innerHTML = item.art;
  }

  tabs.forEach((btn, i) => {
    btn.addEventListener('click', () => activate(btn));
    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const delta = e.key === 'ArrowRight' ? 1 : -1;
        const next = tabs[(i + delta + tabs.length) % tabs.length];
        activate(next);
        next.focus();
      }
    });
  });

  const initialActive = tabs.find(t => t.classList.contains('active')) || tabs[0];
  if (initialActive) activate(initialActive);
})();
/* =========================================================================
   [CLOSE] 4. INTERACTIVE WORKLOAD TABS (#v7-workloads)
   ========================================================================= */


/* =========================================================================
   [OPEN] 5. CYFUTURE AI PLATFORM SHOWCASE SLIDER (.cya)
   ========================================================================= */
(() => {
  'use strict';

  const root = document.querySelector('.cya');
  if (!root) return;

  const slides = [...root.querySelectorAll('.cya-slide')];
  const tabs = [...root.querySelectorAll('.cya-tab')];
  const countEl = root.querySelector('.cya-head .cya-count');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const toggleBtn = root.querySelector('[data-toggle]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!slides.length) return;

  let index = 0;
  let paused = reducedMotion.matches;
  let timer = null;

  function render(n) {
    index = (n + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const isActive = i === index;
      slide.classList.toggle('active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });
    tabs.forEach((tab, i) => {
      const isAct = i === index;
      tab.classList.toggle('active', isAct);
      tab.setAttribute('aria-selected', String(isAct));
      const bar = tab.querySelector('.progress');
      if (bar) {
        bar.style.animation = 'none';
        void bar.offsetWidth;
        bar.style.animation = '';
      }
    });
    if (countEl) {
      countEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    }
  }

  function startTimer() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
    root.classList.toggle('paused', paused);
    if (!paused && !document.hidden && slides.length > 1) {
      timer = setInterval(() => render(index + 1), 6000);
    }
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      render(i);
      startTimer();
    });
  });

  prevBtn?.addEventListener('click', () => { render(index - 1); startTimer(); });
  nextBtn?.addEventListener('click', () => { render(index + 1); startTimer(); });

  toggleBtn?.addEventListener('click', () => {
    paused = !paused;
    toggleBtn.textContent = paused ? '▶' : 'Ⅱ';
    toggleBtn.setAttribute('aria-label', paused ? 'Play showcase slider' : 'Pause showcase slider');
    startTimer();
  });

  root.addEventListener('mouseenter', () => {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
    root.classList.add('paused');
  });

  root.addEventListener('mouseleave', () => {
    if (!paused) startTimer();
  });

  root.addEventListener('focusin', () => {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
    root.classList.add('paused');
  });

  root.addEventListener('focusout', e => {
    if (!root.contains(e.relatedTarget) && !paused) startTimer();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    } else if (!paused) {
      startTimer();
    }
  });

  render(0);
  startTimer();
})();
/* =========================================================================
   [CLOSE] 5. CYFUTURE AI PLATFORM SHOWCASE SLIDER (.cya)
   ========================================================================= */


/* =========================================================================
   [OPEN] 6. CLOUD SOLUTIONS & NEWS/EVENTS CAROUSELS
   ========================================================================= */
(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('.solutions-slider-shell, .events-slider-shell').forEach(root => {
    const track = root.querySelector('.slider-track');
    const dotsHost = root.querySelector('.card-slider-dots');
    if (!track || !dotsHost) return;

    const originals = Array.from(track.children);
    const count = originals.length;
    if (count < 2) return;

    originals.forEach(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a,button').forEach(el => el.setAttribute('tabindex', '-1'));
      track.appendChild(clone);
    });

    let index = 0;
    let timer = null;
    let resetPending = false;
    let resizeRaf = null;

    const getGap = () => Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const getStep = () => (track.children[0]?.getBoundingClientRect().width || 0) + getGap();

    const paint = (animated = true) => {
      track.style.transition = animated ? 'transform 650ms ease' : 'none';
      track.style.transform = `translate3d(${-index * getStep()}px,0,0)`;
      Array.from(dotsHost.children).forEach((dot, i) => {
        const active = i === (index % count);
        dot.classList.toggle('active', active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
      });
    };

    const stop = () => {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    };

    const start = () => {
      stop();
      if (reduced.matches || document.hidden) return;
      timer = setInterval(() => move((index + 1) % count), 3600);
    };

    const move = next => {
      if (resetPending) return;
      if (index === count - 1 && next === 0) {
        index = count;
        resetPending = true;
      } else {
        index = next;
      }
      paint(true);
    };

    const restart = () => { stop(); start(); };

    dotsHost.replaceChildren();
    for (let i = 0; i < count; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', `Go to ${root.dataset.slider || 'carousel'} slide ${i + 1}`);
      btn.addEventListener('click', () => {
        if (resetPending) return;
        move(i);
        restart();
      });
      dotsHost.append(btn);
    }

    track.addEventListener('transitionend', e => {
      if (e.target !== track || e.propertyName !== 'transform' || !resetPending) return;
      resetPending = false;
      index = 0;
      paint(false);
    });

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', e => {
      if (!root.contains(e.relatedTarget)) start();
    });

    window.addEventListener('resize', () => {
      if (resizeRaf !== null) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        paint(false);
        resizeRaf = null;
      });
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    paint(false);
    start();
  });
})();
/* =========================================================================
   [CLOSE] 6. CLOUD SOLUTIONS & NEWS/EVENTS CAROUSELS
   ========================================================================= */


/* =========================================================================
   [OPEN] 7. GLOBAL INFRASTRUCTURE 3D GLOBE (#global-infrastructure)
   ========================================================================= */
(() => {
  'use strict';

  const root = document.getElementById('global-infrastructure');
  if (!root) return;

  const sites = [
    {
      name: 'Noida',
      city: 'Noida',
      lat: 28.5355,
      lng: 77.391,
      image: 'assets/noida-data-center-nsez1.jpg',
      imageAlt: 'Cyfuture Noida NSEZ Tier-III Data Center Facility',
      desc: 'Existing data center location in the Delhi NCR region.',
      specs: [
        ['Region', 'Delhi NCR'],
        ['DC Floors', '3 Dedicated'],
        ['Rack spaces', '2,000+'],
        ['Accreditation', 'MeitY empanelled']
      ],
      source: 'https://cyfuture.com/ai-factory.html'
    },
    {
      name: 'Jaipur',
      city: 'Jaipur',
      lat: 26.9124,
      lng: 75.7873,
      image: 'assets/jaipur-data-center-jaipur1.jpg',
      imageAlt: 'Cyfuture Jaipur Sitapura IT Park Tier-III Data Center',
      desc: 'Existing data center location in Rajasthan.',
      specs: [
        ['Operations', 'Operating Since 2010'],
        ['Role', 'DR and Failover Hub'],
        ['Services', 'Domestic and International Colocation']
      ],
      source: 'https://cyfuture.com/ai-factory.html'
    },
    {
      name: 'Mumbai',
      city: 'Mumbai',
      lat: 19.076,
      lng: 72.8777,
      image: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=800&q=80',
      imageAlt: 'Cyfuture Navi Mumbai Mahape Data Center Facility',
      desc: 'Existing data center location in Maharashtra.',
      specs: [
        ['Region', 'Maharashtra'],
        ['Facility', 'Mahape, Navi Mumbai'],
        ['Certification', 'TIA 942 Tier III'],
        ['Power redundancy', 'N+1']
      ],
      source: 'https://cyfuture.com/data-center-mumbai.html'
    },
    {
      name: 'Bangalore',
      city: 'Bangalore',
      lat: 12.9716,
      lng: 77.5946,
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
      imageAlt: 'Cyfuture Bangalore Enterprise Data Center',
      desc: 'Existing data center location in Karnataka.',
      specs: [
        ['Region', 'Karnataka'],
        ['Rack spaces', '500'],
        ['Focus', 'Enterprise compute']
      ],
      source: 'https://cyfuture.com/data-center-india.html'
    },
    {
      name: 'Noida NSEZ 2',
      city: 'Noida',
      lat: 28.5355,
      lng: 77.391,
      future: true,
      image: 'assets/noida-nsez2.jpg',
      imageAlt: 'Cyfuture Noida NSEZ 2 Upcoming Expansion',
      desc: 'Planned expansion in the Noida Special Economic Zone, targeted for 2027.',
      specs: [
        ['Project', 'NSEZ expansion'],
        ['Planned capacity', '20 MW'],
        ['Cooling', 'Liquid & air'],
        ['Design', 'High-density racks']
      ],
      source: 'https://cyfuture.ai/data-center-upcoming'
    },
    {
      name: 'Noida NSEZ 3',
      city: 'Noida',
      lat: 28.5355,
      lng: 77.391,
      future: true,
      image: 'assets/noida-nsez3.jpg',
      imageAlt: 'Cyfuture Noida NSEZ 3 Upcoming Expansion',
      desc: 'Additional planned data center in the Noida Special Economic Zone, targeted for 2027.',
      specs: [
        ['Project', 'NSEZ expansion'],
        ['Power capacity', 'To be announced'],
        ['Rack capacity', 'To be announced'],
        ['Cooling', 'To be announced']
      ]
    },
    {
      name: 'Jaipur SEZ 2',
      city: 'Jaipur',
      lat: 26.9124,
      lng: 75.7873,
      future: true,
      image: 'assets/jaipur-data-center2.jpg',
      imageAlt: 'Cyfuture Jaipur SEZ 2 Upcoming Expansion',
      desc: 'Planned expansion in Jaipur SEZ, targeted for 2027.',
      specs: [
        ['Region', 'Rajasthan'],
        ['Project', 'SEZ expansion'],
        ['Power capacity', 'To be announced'],
        ['Rack capacity', 'To be announced']
      ]
    }
  ];

  const byGeoId = id => document.getElementById('geo-' + id);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let globe = null;
  let selected = null;
  let playing = !reducedMotion.matches;
  const buttons = [];
  const manualMinAltitude = 0.015;
  const manualMaxAltitude = 99;
  let autoFrame = true;
  let frameRaf = null;
  let resizeObserver = null;

  function setPlay(v) {
    playing = v;
    if (globe && typeof globe.controls === 'function') {
      globe.controls().autoRotate = v;
    }
    const playBtn = byGeoId('play');
    if (playBtn) {
      playBtn.textContent = v ? 'Ⅱ' : '▶';
      playBtn.setAttribute('aria-label', v ? 'Pause rotation' : 'Play rotation');
    }
  }

  function select(site) {
    autoFrame = true;
    selected = site;
    setPlay(false);

    const popup = byGeoId('popup');
    if (!popup) return;
    popup.hidden = false;

    const nameEl = byGeoId('name');
    const statusEl = byGeoId('status');
    const descEl = byGeoId('desc');
    const cityEl = byGeoId('city');
    const specsEl = byGeoId('specs');
    const sourceEl = byGeoId('source');

    if (nameEl) nameEl.textContent = site.name;
    if (statusEl) {
      statusEl.textContent = site.future ? 'Upcoming • 2027' : 'Existing data center';
      statusEl.style.color = site.future ? '#955000' : '#006a70';
    }
    if (descEl) descEl.textContent = site.desc;

    let media = byGeoId('media');
    let img = byGeoId('img');
    if (!media && descEl) {
      media = document.createElement('figure');
      media.id = 'geo-media';
      media.className = 'geo-media';
      img = document.createElement('img');
      img.id = 'geo-img';
      img.loading = 'lazy';
      media.appendChild(img);
      descEl.insertAdjacentElement('afterend', media);
    }

    if (media && img) {
      if (site.image) {
        img.onerror = null;
        img.src = site.image;
        img.alt = site.imageAlt || (site.name + ' Data Center');
        media.hidden = false;
        media.style.display = 'block';
      } else {
        img.onerror = null;
        img.removeAttribute('src');
        media.hidden = true;
        media.style.display = 'none';
      }
    }

    if (cityEl) cityEl.textContent = site.city;

    const certVal = popup.querySelector('.geo-cert');
    const certLabel = certVal?.previousElementSibling;
    if (certLabel && certVal) {
      if (site.future) {
        certLabel.textContent = 'Target Launch';
        certVal.textContent = 'Planned 2027';
        certVal.style.color = '#955000';
      } else {
        certLabel.textContent = 'Certification';
        certVal.textContent = 'Tier III (TIA-942)';
        certVal.style.color = '#1764bc';
      }
    }

    if (specsEl) {
      specsEl.replaceChildren();
      (site.specs || []).forEach(([key, value]) => {
        const row = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = key;
        dd.textContent = value;
        row.append(dt, dd);
        specsEl.append(row);
      });
    }

    if (sourceEl) {
      sourceEl.hidden = !site.source;
      if (site.source) sourceEl.href = site.source;
    }

    popup.scrollTop = 0;
    buttons.forEach((btn, i) => btn.setAttribute('aria-pressed', String(site === sites[i])));
    if (globe) {
      globe.pointOfView({ lat: site.lat, lng: site.lng, altitude: 1.25 }, 900);
    }
  }

  function closePopup() {
    selected = null;
    const popup = byGeoId('popup');
    if (popup) popup.hidden = true;
    buttons.forEach(btn => btn.setAttribute('aria-pressed', 'false'));
  }

  function resetView() {
    autoFrame = true;
    closePopup();
    if (globe) {
      globe.pointOfView({ lat: 22, lng: 78, altitude: 1.65 }, 850);
    }
    setPlay(!reducedMotion.matches);
  }

  const listEl = byGeoId('list');
  if (listEl) {
    listEl.replaceChildren();
    sites.forEach(site => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'geo-site';
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML =
        '<small><i class="geo-dot ' + (site.future ? 'future' : '') + '"></i>' +
        (site.future ? 'Upcoming 2027' : 'Existing') + '</small>' +
        '<span>' + site.name + '</span><span class="geo-arrow">↗</span>';
      btn.addEventListener('click', () => {
        select(site);
        if (window.innerWidth < 1000) {
          byGeoId('popup')?.scrollIntoView({
            block: 'nearest',
            behavior: reducedMotion.matches ? 'auto' : 'smooth'
          });
        }
      });
      buttons.push(btn);
      listEl.append(btn);
    });
  }

  root.querySelectorAll('.geo-tabs button').forEach(tab => {
    tab.addEventListener('click', () => {
      root.querySelectorAll('.geo-tabs button').forEach(t => t.setAttribute('aria-pressed', String(t === tab)));
      buttons.forEach((btn, i) => {
        btn.hidden = tab.dataset.filter !== 'all' && (tab.dataset.filter === 'future') !== Boolean(sites[i].future);
      });
    });
  });

  const closeBtn = byGeoId('close');
  const playBtn = byGeoId('play');
  const resetBtn = byGeoId('reset');
  const zoomInBtn = byGeoId('zoom-in');
  const zoomOutBtn = byGeoId('zoom-out');

  closeBtn?.addEventListener('click', closePopup);
  playBtn?.addEventListener('click', () => setPlay(!playing));
  resetBtn?.addEventListener('click', resetView);

  zoomInBtn?.addEventListener('click', () => {
    if (!globe) return;
    autoFrame = false;
    const p = globe.pointOfView();
    globe.pointOfView({ ...p, altitude: Math.max(manualMinAltitude, (p.altitude + 1) * 0.80 - 1) }, 350);
  });

  zoomOutBtn?.addEventListener('click', () => {
    if (!globe) return;
    autoFrame = false;
    const p = globe.pointOfView();
    globe.pointOfView({ ...p, altitude: Math.min(manualMaxAltitude, (p.altitude + 1) / 0.80 - 1) }, 350);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closePopup();
  });

  function fail() {
    const errEl = byGeoId('error');
    if (errEl) errEl.hidden = false;
  }

  function initGlobe() {
    try {
      const canvasHost = byGeoId('canvas');
      if (!canvasHost || typeof window.Globe !== 'function') {
        fail();
        return;
      }

      globe = window.Globe()(canvasHost)
        .globeImageUrl('https://cdn.jsdelivr.net/npm/three-globe@2.35.1/example/img/earth-blue-marble.jpg')
        .bumpImageUrl('https://cdn.jsdelivr.net/npm/three-globe@2.35.1/example/img/earth-topology.png')
        .backgroundColor('rgba(0,0,0,0)')
        .showAtmosphere(true)
        .atmosphereColor('#74baff')
        .atmosphereAltitude(0.14)
        .htmlElementsData(sites.filter(s => !s.future))
        .htmlLat(s => s.lat)
        .htmlLng(s => s.lng)
        .htmlAltitude(0.025)
        .htmlElement(s => {
          const pinBtn = document.createElement('button');
          pinBtn.type = 'button';
          pinBtn.className = 'geo-pin';
          pinBtn.innerHTML = '<i></i><span>' + s.name + '</span>';
          pinBtn.setAttribute('aria-label', 'View ' + s.name + ' data centers');
          pinBtn.style.pointerEvents = 'auto';
          pinBtn.addEventListener('click', e => {
            e.stopPropagation();
            select(s);
          });
          if (s.city === 'Noida' || s.city === 'Jaipur') {
            const badge = document.createElement('span');
            badge.style.color = '#ffb35f';
            badge.textContent = s.city === 'Noida' ? '+2 upcoming' : '+1 upcoming';
            pinBtn.append(badge);
          }
          return pinBtn;
        })
        .ringsData(sites.filter(s => s.future && s.name !== 'Noida NSEZ 3'))
        .ringLat(s => s.lat)
        .ringLng(s => s.lng)
        .ringColor(() => t => `rgba(255,169,76,${1 - t})`)
        .ringMaxRadius(2.2)
        .ringPropagationSpeed(1.3)
        .ringRepeatPeriod(1400);

      const camera = globe.camera();
      const controls = globe.controls();
      const radius = typeof globe.getGlobeRadius === 'function' ? globe.getGlobeRadius() : 100;
      const baseFov = camera.fov;

      function fitAutomaticView() {
        if (!autoFrame) return;
        const w = canvasHost.clientWidth;
        const h = canvasHost.clientHeight;
        if (!w || !h) return;
        const d = camera.position.distanceTo(controls.target);
        const r = radius * 1.005;
        const shortAxis = Math.min(1, w / h);
        const fill = selected ? 0.96 : 0.90;
        const tangent = r / Math.sqrt(Math.max(radius * radius * 0.0001, d * d - r * r));
        const required = (2 * Math.atan(tangent / (fill * shortAxis)) * 180) / Math.PI;
        const fov = Math.min(150, Math.max(baseFov, required));
        if (Math.abs(camera.fov - fov) > 0.001) {
          camera.fov = fov;
          camera.updateProjectionMatrix();
        }
      }

      const resize = () => {
        const w = canvasHost.clientWidth;
        const h = canvasHost.clientHeight;
        if (!w || !h) return;
        globe.width(w).height(h);
        fitAutomaticView();
      };

      controls.enablePan = false;
      controls.enableZoom = true;
      controls.zoomSpeed = 1.0;
      controls.autoRotateSpeed = 0.45;
      controls.minDistance = radius * (1 + manualMinAltitude);
      controls.maxDistance = radius * (1 + manualMaxAltitude);
      camera.near = Math.min(camera.near, radius * 0.001);
      camera.far = Math.max(camera.far, controls.maxDistance + radius * 3);
      camera.updateProjectionMatrix();

      canvasHost.addEventListener('wheel', () => { autoFrame = false; }, { capture: true, passive: true });
      canvasHost.addEventListener('touchstart', e => {
        if (e.touches.length > 1) autoFrame = false;
      }, { capture: true, passive: true });

      function updateFrame() {
        fitAutomaticView();
        frameRaf = requestAnimationFrame(updateFrame);
      }

      resize();
      if (typeof ResizeObserver === 'function') {
        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvasHost);
      } else {
        window.addEventListener('resize', resize, { passive: true });
      }
      frameRaf = requestAnimationFrame(updateFrame);

      window.addEventListener('beforeunload', () => {
        if (frameRaf !== null) cancelAnimationFrame(frameRaf);
        resizeObserver?.disconnect();
      }, { once: true });

      const initial = selected;
      resetView();
      if (initial) select(initial);
    } catch (err) {
      fail();
      console.error(err);
    }
  }

  if (typeof window.Globe === 'function') {
    initGlobe();
  } else {
    const existingScript = document.querySelector('script[src*="globe.gl"]');
    if (existingScript) {
      existingScript.addEventListener('load', initGlobe, { once: true });
      existingScript.addEventListener('error', fail, { once: true });
    } else {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/globe.gl@2.35.1/dist/globe.gl.min.js';
      script.onerror = fail;
      script.onload = initGlobe;
      document.head.append(script);
    }
  }

  setPlay(playing);
})();
/* =========================================================================
   [CLOSE] 7. GLOBAL INFRASTRUCTURE 3D GLOBE (#global-infrastructure)
   ========================================================================= */


/* =========================================================================
   [OPEN] 8. CUSTOMER EXPERIENCES MODERN SLIDER ([data-quote-slider])
   ========================================================================= */
(() => {
  'use strict';

  const slider = document.querySelector('[data-quote-slider]');
  if (!slider) return;

  const slides = [...slider.querySelectorAll('.quote-slide')];
  const dots = [...slider.querySelectorAll('.quote-dot')];
  const prevBtn = slider.querySelector('[data-quote-prev]');
  const nextBtn = slider.querySelector('[data-quote-next]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!slides.length) return;

  let current = 0;
  let timer = null;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  function stopAuto() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }

  function startAuto() {
    stopAuto();
    if (!reduced.matches && !document.hidden && slides.length > 1) {
      timer = setInterval(() => showSlide(current + 1), 6000);
    }
  }

  prevBtn?.addEventListener('click', () => { showSlide(current - 1); startAuto(); });
  nextBtn?.addEventListener('click', () => { showSlide(current + 1); startAuto(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { showSlide(i); startAuto(); }));

  slider.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { showSlide(current - 1); startAuto(); }
    if (e.key === 'ArrowRight') { showSlide(current + 1); startAuto(); }
  });

  slider.addEventListener('mouseenter', stopAuto);
  slider.addEventListener('mouseleave', startAuto);
  slider.addEventListener('focusin', stopAuto);
  slider.addEventListener('focusout', e => {
    if (!slider.contains(e.relatedTarget)) startAuto();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAuto();
    else startAuto();
  });

  showSlide(0);
  startAuto();
})();
/* =========================================================================
   [CLOSE] 8. CUSTOMER EXPERIENCES MODERN SLIDER ([data-quote-slider])
   ========================================================================= */


/* =========================================================================
   [OPEN] 9. BACK-TO-TOP BUTTON (.backtoTop) & WINDOW SCROLL PROGRESS BAR
   ========================================================================= */
(() => {
  'use strict';

  const backToTopBtn = document.querySelector('.backtoTop');
  const scrollThreshold = 240;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (backToTopBtn) {
    const updateVisibility = () => {
      const shouldShow = window.scrollY > scrollThreshold || document.documentElement.scrollTop > scrollThreshold;
      backToTopBtn.classList.toggle('show', shouldShow);
    };

    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion.matches ? 'auto' : 'smooth'
      });
    };

    backToTopBtn.addEventListener('click', scrollToTop);
    backToTopBtn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        scrollToTop();
      }
    });

    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();
  }

  const bar = document.getElementById('windowScrollBar');
  if (bar) {
    let ticking = false;

    const updateScrollProgress = () => {
      const docEl = document.documentElement;
      const scrollTop = window.scrollY || docEl.scrollTop || 0;
      const scrollHeight = Math.max(0, docEl.scrollHeight - window.innerHeight);
      const percent = scrollHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)) : 0;
      bar.style.width = `${percent.toFixed(2)}%`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollProgress);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollProgress();
  }
})();
/* =========================================================================
   [CLOSE] 9. BACK-TO-TOP BUTTON (.backtoTop) & WINDOW SCROLL PROGRESS BAR
   ========================================================================= */
