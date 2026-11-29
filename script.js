const previews = document.querySelectorAll('.preview-toggle');
for (const button of previews) {
  const video = document.getElementById(button.getAttribute('aria-controls'));
  const title = button.closest('.project-row').querySelector('h4').textContent;
  const updateButton = () => {
    const action = video.paused ? 'Play' : 'Pause';
    button.textContent = `${action} preview`;
    button.setAttribute('aria-label', `${action} preview of ${title}`);
  };
  button.hidden = false;
  button.addEventListener('click', async () => {
    if (!video.paused) {
      video.pause();
      return;
    }
    for (const other of document.querySelectorAll('.project-media video')) {
      if (other !== video) other.pause();
    }
    try {
      await video.play();
    } catch {
      button.hidden = true;
      video.load();
    }
  });
  video.addEventListener('play', updateButton);
  video.addEventListener('pause', updateButton);
}
