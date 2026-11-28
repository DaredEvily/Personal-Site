import { useEffect, useRef } from 'react';
import './Section1.css';
import Typewriter from '../Tools/Writer';
import { scrollToElement, getHeaderOffset } from '../Tools/smoothScroll';

const ROLE_PHRASES = [
  'a MERN Stack Developer',
  'a GIS Specialist',
  'a Full-Stack Engineer',
];

const PARTICLES = [
  { left: '8%', size: 14, duration: '18s', delay: '-2s' },
  { left: '16%', size: 22, duration: '24s', delay: '-9s' },
  { left: '25%', size: 10, duration: '16s', delay: '-4s' },
  { left: '34%', size: 18, duration: '21s', delay: '-12s' },
  { left: '44%', size: 12, duration: '19s', delay: '-6s' },
  { left: '53%', size: 26, duration: '26s', delay: '-14s' },
  { left: '62%', size: 14, duration: '17s', delay: '-3s' },
  { left: '72%', size: 20, duration: '23s', delay: '-10s' },
  { left: '81%', size: 11, duration: '15s', delay: '-7s' },
  { left: '90%', size: 16, duration: '20s', delay: '-5s' },
];

const HeroSection = () => {
  const heroContentRef = useRef(null);

  useEffect(() => {
    const heroContent = heroContentRef.current;
    if (!heroContent) return;

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        const limit = window.innerHeight * 0.85;

        if (scrolled <= 0) {
          heroContent.style.transform = 'translate3d(0, 0, 0)';
          heroContent.style.opacity = '1';
        } else if (scrolled < limit) {
          const progress = scrolled / limit;
          heroContent.style.transform = `translate3d(0, ${scrolled * 0.12}px, 0)`;
          heroContent.style.opacity = String(Math.max(0.15, 1 - progress * 0.85));
        }

        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    scrollToElement(target, getHeaderOffset() + 8);
  };

  return (
    <section id="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="animated-bg" aria-hidden="true">
        {PARTICLES.map((particle, index) => (
          <span
            key={index}
            style={{
              left: particle.left,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: particle.duration,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>

      <div className="hero-content" ref={heroContentRef}>
        <p className="hero-greeting">Hello, I&apos;m</p>
        <h1 className="hero-name">Ahmed Gamal</h1>

        <Typewriter texts={ROLE_PHRASES} />

        <div className="hero-actions">
          <a
            href="https://drive.google.com/file/d/1bQJuKpvhqFecGBxlcDWDm3BbeA2XcahQ/view?usp=sharing"
            className="cta-button"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Visit CV</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>

          <button
            type="button"
            className="ghost-button"
            onClick={() => scrollToSection('projects')}
          >
            <span>Explore Work</span>
            <span className="ghost-arrow" aria-hidden="true">↓</span>
          </button>
        </div>
      </div>

      <button
        type="button"
        className="scroll-down"
        onClick={() => scrollToSection('education')}
        aria-label="Scroll to education section"
      >
        <span className="scroll-down-mouse">
          <span className="scroll-down-wheel" />
        </span>
      </button>
    </section>
  );
};

export default HeroSection;
