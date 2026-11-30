// Auto-refresh only the GitHub preview; never run on the clinic's live domain.
if (location.hostname === 'lizveigab.github.io') {
  let version = null;
  let checking = false;
  async function checkPreview() {
    if (checking || document.hidden) return;
    checking = true;
    try {
      const response = await fetch(import.meta.env.BASE_URL + 'preview-version.json?t=' + Date.now(), { cache: 'no-store' });
      if (!response.ok) return;
      const data = await response.json();
      if (typeof data.version !== 'string' || !data.version) return;
      if (version === null) { version = data.version; return; }
      if (version !== data.version) location.reload();
    } catch (_) {
      // A temporary connection/build failure must leave the current preview usable.
    } finally { checking = false; }
  }
  checkPreview();
  setInterval(checkPreview, 15000);
  document.addEventListener('visibilitychange', checkPreview);
  window.addEventListener('focus', checkPreview);
}
