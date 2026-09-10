(function () {
  const container = document.querySelector('.pathway-animation');
  if (!container) return;

  const frames = Array.from(container.querySelectorAll('.pathway-frame'));
  if (frames.length < 2) return;

  const FRAME_DURATION = 1400;
  let index = Math.max(0, frames.findIndex((frame) => frame.classList.contains('is-active')));
  let timer = null;
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showFrame(nextIndex) {
    frames[index].classList.remove('is-active');
    index = nextIndex;
    frames[index].classList.add('is-active');
  }

  function tick() {
    showFrame((index + 1) % frames.length);
  }

  function start() {
    if (timer) return;
    timer = setInterval(tick, FRAME_DURATION);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function setPaused(next) {
    paused = next;
    container.classList.toggle('is-paused', paused);
    container.setAttribute('aria-pressed', String(paused));
    if (paused) {
      stop();
    } else {
      start();
    }
  }

  container.addEventListener('click', () => setPaused(!paused));
  container.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setPaused(!paused);
    }
  });

  setPaused(paused);
})();
