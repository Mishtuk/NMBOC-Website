// Runs before first paint (external file: the CSP forbids inline scripts). Applies the saved theme (the palette is never stored).
try {
  const t = localStorage.getItem('nmboc-theme');
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
} catch { /* storage blocked: the page follows the device setting */ }
