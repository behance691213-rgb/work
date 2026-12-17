// Keep the existing button nodes, accessible names and dismissal handlers.
window.addEventListener('DOMContentLoaded', () => {
  const selector = '#viewer button, #search-close, #chart-close, #reader-chapters .sheet-close, dialog.reader-modal > .reader-bar:first-child > button.reader-action';
  for (const button of document.querySelectorAll(selector)) {
    if (!button.hasAttribute('aria-label')) {
      if (button.textContent.trim() !== '关闭') continue;
      button.setAttribute('aria-label', '关闭' + (button.closest('dialog').getAttribute('aria-label') || ''));
    }
    button.classList.add('dismiss-control');
    button.innerHTML = '<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24"><path d="M5 5L19 19M19 5L5 19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  }
  const root = document.documentElement;
  document.addEventListener('keydown', e => {
    if (['Tab','Enter',' '].includes(e.key)) root.classList.add('dismiss-keyboard');
  }, true);
  document.addEventListener('pointerdown', () => root.classList.remove('dismiss-keyboard'), true);
});
