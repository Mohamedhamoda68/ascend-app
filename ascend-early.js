/* ASCEND early theme: runs before any paint so the chosen look applies from the first frame. */
(function () {
  var d = document.documentElement, s = {};
  try { s = JSON.parse(localStorage.getItem('nib_settings') || '{}') || {}; } catch (e) {}
  var accents = ['cyan', 'gold', 'violet', 'emerald'];
  d.setAttribute('data-accent', accents.indexOf(s.accent) >= 0 ? s.accent : 'cyan');
  d.setAttribute('data-light', s.light === 'white' ? 'white' : 'warm');
  d.setAttribute('data-theme', s.theme === 'light' ? 'light' : 'dark');
  d.style.setProperty('--fs', (s.fs || 100) / 100);
})();
