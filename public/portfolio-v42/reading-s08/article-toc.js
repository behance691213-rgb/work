document.addEventListener('DOMContentLoaded',()=>{(() => {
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
  const {launcher,drawer,connect,update}=createChapterDrawer();
  const tree = mobileNav.cloneNode(true);
  tree.className = 'portfolio-toc';
  tree.removeAttribute('id');
  tree.querySelectorAll('[id]').forEach(el=>el.id='sheet-'+el.id);
  tree.querySelectorAll('[aria-controls]').forEach(el=>el.setAttribute('aria-controls','sheet-'+el.getAttribute('aria-controls')));
  drawer.append(tree);

  menus.push({menu:tree,links:[...tree.querySelectorAll('a[href^="#"]')],groups:[...tree.querySelectorAll('[data-portfolio-toc-group]')]});
  function openDrawer(){

    const link=tree.querySelector('[aria-current]');
    if(link){
      toggleGroup(link.closest('[data-portfolio-toc-group]'),true);
      revealLink(tree,link);
      link.focus({preventScroll:true});
    }
  }
  mobile.open=false;
  connect(mobile.querySelector('summary'),openDrawer);
  connect(launcher,openDrawer);
  connect(document.querySelector('.quick4'),openDrawer);
  function positionLauncher(){update(mobile)}
  let active;
  let frame;
  let jumpPosition;
  let pendingJump, settleTimer;
  function cancelJump() {
    clearTimeout(settleTimer);
    pendingJump = undefined;
    jumpPosition = undefined;
  }
  function settleJump() {
    if (!pendingJump) return;
    const entry = pendingJump;
    cancelJump();
    const top = entry.target.getBoundingClientRect().top;
    if (top >= headerHeight() - 2 && top < innerHeight) {
      jumpPosition = window.scrollY;
      markCurrent(entry);
    } else scheduleReading();
  }
  function awaitScrollEnd() {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settleJump, 160);
  }
  // Keep the requested chapter selected while intermediate headings pass the header.
  for (const event of ['wheel','touchstart','pointerdown','keydown']) {
    window.addEventListener(event, () => {
      if (pendingJump) cancelJump();
    }, {passive:true});
  }

  function headerHeight() {
    if (!header) return 0;
    const position = getComputedStyle(header).position;
    return position === 'sticky' || position === 'fixed' ? header.offsetHeight : 0;
  }

  function syncHeader() {
    document.documentElement.style.setProperty('--portfolio-header-height', headerHeight() + 'px');
  }

  function destinationOffset() {
    const bar=document.querySelector('.portfolio-toc-mobile');
    const extra=bar && getComputedStyle(bar).position==='sticky' ? bar.offsetHeight : 0;
    return headerHeight() + extra + 20;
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
    const visibleTop = outer.top + (container === desktop ? desktop.querySelector(".portfolio-toc-title").offsetHeight : 0);
    if (item.top < visibleTop) container.scrollTop += item.top - visibleTop - 6;
    else if (item.bottom > outer.bottom) container.scrollTop += item.bottom - outer.bottom + 6;
  }

  function markCurrent(entry) {
    if (!entry || active === entry) return;
    const activeBefore=active;
    const groupChanged = active?.group !== entry.group;
    active = entry;
    for (const {links, groups} of menus) {
      for (const group of groups) {
        const current = group.dataset.portfolioTocGroup === entry.group;
        group.classList.toggle('portfolio-toc-current', current);
        if (groupChanged || current) toggleGroup(group, (entries.length<=12 && innerWidth>=1024) || current);
      }
      for (const link of links) {
        if (link.hash === '#' + entry.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
    title.textContent = desktop.querySelector('[data-portfolio-toc-group="' + entry.group + '"] .portfolio-toc-label').textContent;
    launcher.setAttribute('aria-label','章节目录，当前'+title.textContent);
    revealLink(desktop, desktop.querySelector('[aria-current]'));
  }

  function selectByScroll() {
    positionLauncher();
    if (pendingJump) {
      awaitScrollEnd();
      return;
    }
    if (jumpPosition !== undefined) {
      if (Math.abs(window.scrollY - jumpPosition) < 1) return;
      jumpPosition = undefined;
    }
    // Hidden descendants of closed details can still expose stale layout bounds.
    const visible = el => !el.parentElement?.closest('details:not([open])');
    const requested = hashEntry();
    if (requested && visible(requested.target)) {
      const rect = requested.target.getBoundingClientRect();
      if (rect.height && Math.abs(rect.top - destinationOffset()) < 4) {
        markCurrent(requested);
        return;
      }
    }
    const bottom = document.documentElement.scrollHeight - innerHeight;
    const line = bottom > 0 && window.scrollY >= bottom - 1 ? innerHeight : 120;
    let reading = entries[0];
    let closest = -Infinity;
    for (const entry of entries) {
      // The employment lifecycle tabs use CSS-hidden panels.
      if (!visible(entry.target)) continue;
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
    window.scrollTo({top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - destinationOffset()), behavior: focus && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant'});
    cancelJump();
    jumpPosition = window.scrollY;
    if (focus && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pendingJump = entry;
      awaitScrollEnd();
    }
    if(focus){
      const heading=target.matches('section, article, details')?target.querySelector('summary,h2,h3,h4')||target:target;
      heading.classList.add('reader-flash');
      setTimeout(()=>heading.classList.remove('reader-flash'),1450);
    }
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
      if(drawer.open)drawer.close();
      document.dispatchEvent(new Event('reader:save'));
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
  document.addEventListener('toggle',scheduleReading,true);
  document.addEventListener('change',scheduleReading);
  window.addEventListener('scroll', scheduleReading, {passive: true});
  window.addEventListener('resize', () => {
    cancelJump();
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
  positionLauncher();
  const initial = hashEntry();
  if (initial) follow(initial, false);
  else selectByScroll();
})();

});