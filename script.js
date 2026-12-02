'use strict';
const invitation = document.getElementById('invitation');
const stage = document.getElementById('letter-stage');
const openButton = document.getElementById('open-card');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let opening = false;
openButton.addEventListener('click', () => {
  if (opening) return;
  opening = true;
  openButton.setAttribute('aria-expanded', 'true');
  invitation.classList.add('opening');
  window.setTimeout(() => {
    invitation.hidden = true;
    stage.hidden = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('letter').focus({ preventScroll: true });
  }, reducedMotion.matches ? 0 : 1350);
});
document.getElementById('replay').addEventListener('click', () => {
  stage.hidden = true;
  invitation.hidden = false;
  invitation.classList.remove('opening');
  openButton.setAttribute('aria-expanded', 'false');
  document.getElementById('share-status').textContent = '';
  opening = false;
  window.scrollTo({ top: 0, behavior: 'instant' });
  openButton.focus({ preventScroll: true });
});
document.getElementById('share').addEventListener('click', async () => {
  const status = document.getElementById('share-status');
  const url = new URL(window.location.href);
  url.hash = '';
  const data = { title: 'A little hope, from your neighbour', text: 'A personal note from Malusi Nkosi. Open your letter:', url: url.href };
  try {
    if (navigator.share) await navigator.share(data);
    else {
      await navigator.clipboard.writeText(url.href);
      status.textContent = 'Link copied. You can paste it into your status or a message.';
    }
  } catch (error) {
    if (error.name !== 'AbortError') status.textContent = 'To share, copy the link from your browser’s address bar.';
  }
});
