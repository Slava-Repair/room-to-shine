(() => {
  const frame = document.querySelector('#show27');
  const openShow = () => {
    if (!frame.hasAttribute('src')) frame.src = frame.dataset.src;
  };
  const releaseShow = () => {
    delete frame.dataset.holdIntro;
    frame.contentWindow.dispatchEvent(new Event('batel-intro-complete'));
  };
  const intro = document.createElement('div');
  intro.className = 'batel-intro';
  intro.innerHTML = `
    <video playsinline preload="auto" aria-label="לוגו בתאל גרין"></video>
    <button type="button" class="batel-intro-sound" hidden aria-label="הפעלת סאונד" title="הפעלת סאונד">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M11 5 6 9H3v6h3l5 4V5Z M15 9a4 4 0 0 1 0 6 M18 6a8 8 0 0 1 0 12"/>
      </svg>
    </button>
    <button type="button" class="batel-intro-skip">דילוג</button>
  `;
  const video = intro.querySelector('video');
  const sound = intro.querySelector('.batel-intro-sound');
  const skip = intro.querySelector('.batel-intro-skip');

  let finished = false;
  const fadeAt = 14.6;
  const fadeSeconds = 4;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let fading = false;
  let frameCheck;
  let watchdog;
  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(watchdog);
    cancelAnimationFrame(frameCheck);
    video.pause();
    const hadFocus = intro.contains(document.activeElement);
    intro.inert = true;
    openShow();
    releaseShow();
    intro.classList.add('is-closing');
    if (hadFocus) frame.focus({ preventScroll: true });
    const fadeMs = fading || reducedMotion.matches ? 0 : 450;
    setTimeout(() => intro.remove(), fadeMs + 50);
  }

  function watchForLogo() {
    if (finished) return;
    const elapsed = video.currentTime - fadeAt;
    if (elapsed >= 0 && !fading) {
      fading = true;
      frame.dataset.holdIntro = 'true';
      openShow();
      intro.classList.add('is-fading');
    }
    if (fading && !reducedMotion.matches) {
      intro.style.opacity = 1 - Math.min(1, Math.max(0, elapsed / fadeSeconds));
    }
    frameCheck = requestAnimationFrame(watchForLogo);
  }

  function startPlayback() {
    watchdog = setTimeout(finish, 38000);
    video.play().catch(error => {
      if (finished) return;
      if (error.name !== 'NotAllowedError') throw error;
      video.muted = true;
      return video.play();
    }).then(() => {
      if (finished) return;
      sound.hidden = !video.muted;
      watchForLogo();
    }).catch(finish);
  }

  sound.addEventListener('click', () => {
    video.muted = false;
    video.play().then(() => {
      if (finished) return;
      if (document.activeElement === sound) skip.focus({ preventScroll: true });
      sound.hidden = true;
    }).catch(() => {
      if (finished) return;
      video.muted = true;
      video.play().catch(finish);
    });
  });
  skip.addEventListener('click', finish);
  video.addEventListener('ended', finish);
  video.addEventListener('error', finish);
  video.src = './batel-logo-2-intro.mp4';
  document.body.append(intro);
  intro.classList.add('is-playing');
  startPlayback();
})();
