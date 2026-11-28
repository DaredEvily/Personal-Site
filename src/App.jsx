import { useEffect, useState } from 'react';
import './app.css';
import './assets/Tools/CustomCursor.css';
import Header from './assets/Header/Header';
import Section1 from './assets/Section 1/Section1';
import Section2 from './assets/Section 2/Section2';
import Certifications from './assets/Certifications/Certifications';
import Education from './assets/Education/Education';
import Footer from './assets/Footer/Footer';
import Contact from './assets/Contact/Contact';
import CustomCursor from './assets/Tools/CustomCursor';
import { scrollToElement, getHeaderOffset, smoothScrollTo } from './assets/Tools/smoothScroll';

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;

      const id = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      scrollToElement(target, getHeaderOffset() + 8);
    };

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };

    handleScroll();
    document.addEventListener('click', handleClick);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-orb ambient-orb--1" />
        <div className="ambient-orb ambient-orb--2" />
        <div className="ambient-orb ambient-orb--3" />
      </div>
      <Header />
      <main>
        <Section1 />
        <Education />
        <Certifications />
        <Section2 />
        <Contact />
      </main>
      <Footer />
      <button
        type="button"
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        onClick={() => smoothScrollTo(0)}
        aria-label="Back to top"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </>
  );
}
