(() => {
  const root = document.documentElement;
  document.querySelector('.theme').addEventListener('click', () => {
    const theme = ({light:'paper', paper:'dark', dark:'light'})[root.dataset.theme] || 'light';
    root.dataset.theme = theme;
    try { localStorage.setItem('yanghao-c02-theme', theme); } catch {}
  });
  for (const button of document.querySelectorAll('[data-tag]')) {
    button.addEventListener('click', () => {
      location.assign('/?tag=' + encodeURIComponent(button.dataset.tag) + '#observations');
    });
  }
  const bar = document.querySelector('header i');
  function progress() {
    bar.style.width = Math.min(100, Math.max(0, scrollY * 100 / Math.max(1, root.scrollHeight - innerHeight))) + '%';
  }
  addEventListener('scroll', progress, {passive:true});
  addEventListener('resize', progress);
  progress();
})();