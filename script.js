const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

for (const button of document.querySelectorAll('.preview-toggle')) {
  const video = document.getElementById(button.getAttribute('aria-controls'));
  const title = button.closest('.project-row').querySelector('h4').textContent;
  let visible = false;
  let userPreference = null;

  function updateLabel() {
    const action = video.paused ? 'Play' : 'Pause';
    button.textContent = `${action} preview`;
    button.setAttribute('aria-label', `${action} preview of ${title}`);
  }

  function syncPlayback() {
    const wantsPlayback = userPreference ?? !reducedMotion.matches;
    if (visible && !document.hidden && wantsPlayback) {
      // If automatic playback is unavailable the visitor can still start the clip.
      video.play().catch(updateLabel);
    } else {
      video.pause();
    }
  }

  button.hidden = false;
  button.addEventListener('click', () => {
    userPreference = video.paused;
    syncPlayback();
  });
  video.addEventListener('playing', updateLabel);
  video.addEventListener('pause', updateLabel);
  reducedMotion.addEventListener('change', () => {
    userPreference = null;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(video);
}
