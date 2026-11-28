const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

let scrollAnimationId = null;
let smoothScrolling = false;
let cleanupInterruptListeners = null;

export function getIsSmoothScrolling() {
  return smoothScrolling;
}

export function cancelSmoothScroll() {
  if (scrollAnimationId) {
    cancelAnimationFrame(scrollAnimationId);
    scrollAnimationId = null;
  }
  smoothScrolling = false;
  document.documentElement.classList.remove('is-scrolling');
  if (cleanupInterruptListeners) {
    cleanupInterruptListeners();
    cleanupInterruptListeners = null;
  }
}

function attachInterruptListeners() {
  if (cleanupInterruptListeners) cleanupInterruptListeners();

  const onUserInput = () => cancelSmoothScroll();
  const onKeyDown = (e) => {
    const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
    if (scrollKeys.includes(e.key)) cancelSmoothScroll();
  };

  window.addEventListener('wheel', onUserInput, { passive: true, once: true });
  window.addEventListener('touchstart', onUserInput, { passive: true, once: true });
  window.addEventListener('keydown', onKeyDown, { passive: true });

  cleanupInterruptListeners = () => {
    window.removeEventListener('wheel', onUserInput);
    window.removeEventListener('touchstart', onUserInput);
    window.removeEventListener('keydown', onKeyDown);
  };
}

function getScrollDuration(distance) {
  return Math.min(Math.max(Math.abs(distance) * 0.45, 520), 1000);
}

export function smoothScrollTo(targetY, duration) {
  cancelSmoothScroll();

  const startY = window.scrollY;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const clampedTarget = Math.min(Math.max(0, targetY), maxScroll);
  const distance = clampedTarget - startY;

  if (Math.abs(distance) < 1) return;

  const scrollDuration = duration ?? getScrollDuration(distance);
  let startTime = null;

  smoothScrolling = true;
  document.documentElement.classList.add('is-scrolling');
  attachInterruptListeners();

  const step = (timestamp) => {
    if (!smoothScrolling) return;
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / scrollDuration, 1);
    const eased = easeInOutCubic(progress);

    window.scrollTo({ top: startY + distance * eased, left: 0, behavior: 'instant' });

    if (progress < 1) {
      scrollAnimationId = requestAnimationFrame(step);
    } else {
      cancelSmoothScroll();
    }
  };

  scrollAnimationId = requestAnimationFrame(step);
}

export function scrollToElement(element, offset = 0, duration) {
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.scrollY - offset;
  smoothScrollTo(top, duration);
}

export function getHeaderOffset() {
  return (
    parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--header-height'),
      10
    ) || 72
  );
}
