import { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

const INTERACTIVE = 'a, button, .card, .edu-bento, input, textarea, label, [role="button"]';

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const auraRef = useRef(null);
  const pos = useRef({ x: -200, y: -200 });
  const ringPos = useRef({ x: -200, y: -200 });
  const auraPos = useRef({ x: -200, y: -200 });
  const visibleRef = useRef(false);
  const frameRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(any-pointer: fine)').matches;
    if (!hasFinePointer) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');
    document.body.classList.add('custom-cursor-active');

    const setHoverState = (hovering) => {
      ringRef.current?.classList.toggle('hover', hovering);
      dotRef.current?.classList.toggle('hover', hovering);
    };

    const setVisibleState = (visible) => {
      if (visibleRef.current === visible) return;
      visibleRef.current = visible;
      ringRef.current?.classList.toggle('visible', visible);
      dotRef.current?.classList.toggle('visible', visible);
      auraRef.current?.classList.toggle('visible', visible);
    };

    const onMove = (e) => {
      if (!visibleRef.current) {
        ringPos.current = { x: e.clientX, y: e.clientY };
        auraPos.current = { x: e.clientX, y: e.clientY };
      }
      pos.current = { x: e.clientX, y: e.clientY };
      setVisibleState(true);
    };

    const onLeave = () => setVisibleState(false);
    const onDown = () => {
      ringRef.current?.classList.add('click');
      dotRef.current?.classList.add('click');
    };
    const onUp = () => {
      ringRef.current?.classList.remove('click');
      dotRef.current?.classList.remove('click');
    };
    const onOver = (e) => setHoverState(Boolean(e.target.closest(INTERACTIVE)));

    const onClick = (e) => {
      const ripple = document.createElement('span');
      ripple.className = 'click-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    };

    const animate = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.22;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.22;

      auraPos.current.x += (pos.current.x - auraPos.current.x) * 0.1;
      auraPos.current.y += (pos.current.y - auraPos.current.y) * 0.1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${auraPos.current.x}px, ${auraPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('blur', onLeave);
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      document.body.classList.remove('custom-cursor-active');
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseover', onOver);
      window.removeEventListener('click', onClick);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={auraRef} className="cursor-aura" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
