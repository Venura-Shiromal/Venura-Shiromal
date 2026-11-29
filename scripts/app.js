(function () {
  'use strict';

  document.documentElement.classList.add('js-motion');

  const projects = Array.isArray(window.PROJECTS_DATA)
    ? window.PROJECTS_DATA
    : (typeof PROJECTS_DATA !== 'undefined' ? PROJECTS_DATA : []);

  const gridEl = document.getElementById('projects-grid');
  const filterButtons = Array.from(document.querySelectorAll('.bus-filter'));

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function updateCounts() {
    const counts = {
      all: projects.length,
      pcb: projects.filter((p) => p.category === 'pcb').length,
      robotics: projects.filter((p) => p.category === 'robotics').length,
      'vision-xr': projects.filter((p) => p.category === 'vision-xr').length
    };

    Object.entries(counts).forEach(([key, count]) => {
      const badge = document.getElementById(`count-${key}`);
      if (badge) badge.textContent = String(count);
    });
  }

  function renderCard(project) {
    const rawImg = project.image || '';
    const imgSrc = rawImg.startsWith('/') && window.location.pathname.includes('/projects')
    ? `..${rawImg}`
    : rawImg.replace(/^\//, '');

    const tagsHtml = (project.tags || [])
      .map((tag) => `<span class="build-tag">${escapeHtml(tag)}</span>`)
      .join('');

    const thumbHtml = project.image
    ? `<div class="build-thumb"><img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" loading="lazy" onerror="this.closest('.build-thumb').remove()"></div>`
    : '';

    const href = project.link ? escapeHtml(project.link) : '#contact';
    const externalAttrs = project.link && project.link.startsWith('http')
      ? ' target="_blank" rel="noopener noreferrer"'
      : '';

    return `
      <article class="pcb-build-card" data-category="${escapeHtml(project.category || '')}">
        ${thumbHtml}
        <div class="build-body">
          <div class="build-designator">${escapeHtml(project.code || '')}</div>
          <h3 class="build-title">${escapeHtml(project.title)}</h3>
          <p class="build-desc">${escapeHtml(project.summary)}</p>
          <div class="build-tags">${tagsHtml}</div>
          <a href="${href}"${externalAttrs} class="build-link">
            <span>${escapeHtml(project.linkLabel || 'Inspect Project')}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>
    `;
  }

function renderProjects(filter = 'all') {
    if (!gridEl) return;

    const isArchivePage = window.location.pathname.includes('/projects');
    let filtered = projects.filter((item) => {
      const matchesCat = filter === 'all' || item.category === filter;
      const matchesPage = isArchivePage ? true : item.featured === true;
      return matchesCat && matchesPage;
    });

    if (!isArchivePage) {
      filtered = filtered
        .sort((a, b) => (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999))
        .slice(0, 3);
    }

    if (!filtered.length) {
      gridEl.innerHTML = '<p class="section-sub">No projects match this filter yet.</p>';
      return;
    }

    gridEl.innerHTML = filtered.map(renderCard).join('');
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter || 'all');
    });
  });

  // Top scroll progress rail
  const railFill = document.getElementById('signalRailFill');
  function updateScrollRail() {
    if (!railFill) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    railFill.style.width = `${pct}%`;
  }

  // Mobile nav toggle
  const burger = document.getElementById('navBurger');
  const nav = document.querySelector('.pcb-nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const expanded = burger.classList.toggle('active');
      nav.classList.toggle('active', expanded);
      burger.setAttribute('aria-expanded', String(expanded));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        burger.classList.remove('active');
        nav.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active section highlight in navbar
  const navLinks = Array.from(document.querySelectorAll('.pcb-nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function updateActiveNav() {
    if (!sections.length) return;
    const offset = window.scrollY + 140;
    let currentId = sections[0].id;

    sections.forEach((sec) => {
      if (sec.offsetTop <= offset) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  // Scroll reveal observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Copy email button
  const copyBtn = document.getElementById('copyCommsBtn');
  const commsStatus = document.getElementById('commsStatus');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const address = copyBtn.dataset.contact || 'gamersart2020@gmail.com';
      try {
        await navigator.clipboard.writeText(address);
        if (commsStatus) commsStatus.textContent = 'Copied to clipboard.';
      } catch {
        if (commsStatus) commsStatus.textContent = address;
      }
    });
  }

  // Current year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  window.addEventListener('scroll', () => {
    updateScrollRail();
    updateActiveNav();
  }, { passive: true });

  updateCounts();
  renderProjects('all');
  updateScrollRail();
  updateActiveNav();
})();