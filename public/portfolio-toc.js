(() => {
  const desktop = document.querySelector('.portfolio-toc-desktop');
  const mobile = document.querySelector('.portfolio-toc-mobile');
  if (!desktop || !mobile) return;

  const entries = Array.from(desktop.querySelectorAll('a[href^="#"]'), link => ({
    id: link.hash.slice(1),
    target: document.getElementById(link.hash.slice(1)),
    group: link.closest('[data-portfolio-toc-group]').dataset.portfolioTocGroup
  })).filter(entry => entry.target);
  const entryById = new Map(entries.map(entry => [entry.id, entry]));
  const menus = [desktop, mobile].map(menu => ({
    menu,
    links: Array.from(menu.querySelectorAll('a[href^="#"]')),
    groups: Array.from(menu.querySelectorAll('[data-portfolio-toc-group]'))
  }));
  const header = document.querySelector('body > header');
  const title = mobile.querySelector('.portfolio-toc-mobile-current');
  const mobileNav = mobile.querySelector('nav');
  let active;
  let frame;
  let jumpPosition;

  function headerHeight() {
    if (!header) return 0;
    const position = getComputedStyle(header).position;
    return position === 'sticky' || position === 'fixed' ? header.offsetHeight : 0;
  }

  function syncHeader() {
    document.documentElement.style.setProperty('--portfolio-header-height', headerHeight() + 'px');
  }

  function destinationOffset() {
    const mobileHeight = mobile.offsetWidth ? mobile.querySelector('summary').offsetHeight + 7 : 0;
    return headerHeight() + mobileHeight + 14;
  }

  function toggleGroup(group, open) {
    const button = group.querySelector('.portfolio-toc-toggle');
    if (!button) return;
    button.setAttribute('aria-expanded', String(open));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
  }

  function revealLink(container, link) {
    if (!link || !container.clientHeight) return;
    const outer = container.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.top < outer.top) container.scrollTop += item.top - outer.top - 6;
    else if (item.bottom > outer.bottom) container.scrollTop += item.bottom - outer.bottom + 6;
  }

  function markCurrent(entry) {
    if (!entry || active === entry) return;
    const groupChanged = active?.group !== entry.group;
    active = entry;
    for (const {links, groups} of menus) {
      for (const group of groups) {
        const current = group.dataset.portfolioTocGroup === entry.group;
        group.classList.toggle('portfolio-toc-current', current);
        if (groupChanged) toggleGroup(group, current);
      }
      for (const link of links) {
        if (link.hash === '#' + entry.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
    title.textContent = desktop.querySelector('[data-portfolio-toc-group="' + entry.group + '"] .portfolio-toc-label').textContent;
    revealLink(desktop, desktop.querySelector('[aria-current]'));
  }

  function selectByScroll() {
    if (jumpPosition !== undefined) {
      if (Math.abs(window.scrollY - jumpPosition) < 1) return;
      jumpPosition = undefined;
    }
    const bottom = document.documentElement.scrollHeight - innerHeight;
    const line = bottom > 0 && window.scrollY >= bottom - 1 ? innerHeight : destinationOffset() + 5;
    let reading = entries[0];
    let closest = -Infinity;
    for (const entry of entries) {
      // The employment lifecycle tabs use CSS-hidden panels.
      const bounds = entry.target.getBoundingClientRect();
      if (bounds.height && bounds.top <= line && bounds.top >= closest) {
        closest = bounds.top;
        reading = entry;
      }
    }
    markCurrent(reading);
  }

  function scheduleReading() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      selectByScroll();
    });
  }

  function hashEntry() {
    try {
      return entryById.get(decodeURIComponent(location.hash.slice(1)));
    } catch {
      return undefined;
    }
  }

  function follow(entry, focus) {
    const target = entry.target;
    mobile.open = false;
    const control = document.getElementById(target.dataset.portfolioTocControl || '');
    if (control && !control.checked) control.click();
    for (let parent = target.parentElement; parent; parent = parent.parentElement) {
      if (parent.tagName === 'DETAILS') parent.open = true;
    }
    if (target.tagName === 'DETAILS') target.open = true;
    const focusTarget = target.tagName === 'DETAILS' ? target.querySelector('summary') : target;
    if (focus && focusTarget) {
      if (focusTarget.tagName !== 'SUMMARY') focusTarget.tabIndex = -1;
      focusTarget.focus({preventScroll: true});
    }
    window.scrollTo({top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - destinationOffset()), behavior: 'instant'});
    jumpPosition = window.scrollY;
    markCurrent(entry);
    const groupSelector = '[data-portfolio-toc-group="' + entry.group + '"]';
    for (const {menu} of menus) toggleGroup(menu.querySelector(groupSelector), true);
  }

  for (const {menu} of menus) {
    menu.addEventListener('click', event => {
      const button = event.target.closest('.portfolio-toc-toggle');
      if (button) {
        toggleGroup(button.closest('[data-portfolio-toc-group]'), button.getAttribute('aria-expanded') !== 'true');
        return;
      }
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const entry = entryById.get(link.hash.slice(1));
      if (!entry) return;
      event.preventDefault();
      if (location.hash !== link.hash) window.history.pushState({portfolioToc: true}, '', link.hash);
      follow(entry, true);
    });
    menu.querySelectorAll('.portfolio-toc-toggle').forEach(button => { button.hidden = false; });
  }

  mobile.addEventListener('toggle', () => {
    if (mobile.open) revealLink(mobileNav, mobile.querySelector('[aria-current]'));
  });
  mobile.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !mobile.open) return;
    mobile.open = false;
    mobile.querySelector('summary').focus();
  });
  window.addEventListener('scroll', scheduleReading, {passive: true});
  window.addEventListener('resize', () => {
    jumpPosition = undefined;
    syncHeader();
    scheduleReading();
  });
  window.addEventListener('popstate', event => {
    const entry = hashEntry();
    if (entry && !Number.isFinite(event.state?.readingY)) follow(entry, false);
    else scheduleReading();
  });
  window.addEventListener('hashchange', () => {
    const entry = hashEntry();
    if (entry && !Number.isFinite(window.history.state?.readingY)) follow(entry, false);
  });

  document.documentElement.classList.add('portfolio-toc-ready');
  syncHeader();
  const initial = hashEntry();
  if (initial) follow(initial, false);
  else selectByScroll();
})();
