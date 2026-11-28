import { useEffect, useRef } from 'react';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
}

export function useStaggerReveal(itemCount, staggerMs = 100) {
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    refs.current.forEach((el, index) => {
      if (!el) return;

      el.classList.add('reveal-item');
      el.style.transitionDelay = `${index * staggerMs}ms`;

      if (isElementInViewport(el)) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => el.classList.add('revealed'));
        });
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [itemCount, staggerMs]);

  return (index) => (el) => {
    refs.current[index] = el;
  };
}

export function useReveal(staggerMs = 0) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.classList.add('reveal-item');
    if (staggerMs) el.style.transitionDelay = `${staggerMs}ms`;

    if (isElementInViewport(el)) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => el.classList.add('revealed'));
      });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [staggerMs]);

  return ref;
}

export { EASE };
