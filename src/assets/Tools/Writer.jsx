import { useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';

const DEFAULT_PHRASES = ['a MERN Stack Developer'];

const Typewriter = ({ text, texts }) => {
  const phrases = useMemo(
    () => (texts && texts.length > 0 ? texts : [text || DEFAULT_PHRASES[0]]),
    [text, texts]
  );

  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId = null;
    let cancelled = false;

    setDisplayed('');
    setDone(false);

    const schedule = (fn, delay) => {
      timeoutId = setTimeout(fn, delay);
    };

    const tick = () => {
      if (cancelled) return;
      const current = phrases[phraseIndex];

      if (!deleting) {
        charIndex += 1;
        setDisplayed(current.slice(0, charIndex));

        if (charIndex < current.length) {
          schedule(tick, 55 + Math.random() * 25);
        } else if (phrases.length === 1) {
          setDone(true);
        } else {
          schedule(() => {
            deleting = true;
            tick();
          }, 1700);
        }
      } else {
        charIndex -= 1;
        setDisplayed(current.slice(0, charIndex));

        if (charIndex > 0) {
          schedule(tick, 28);
        } else {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          schedule(tick, 220);
        }
      }
    };

    schedule(tick, 180);

    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [phrases]);

  return (
    <p className="typewriter" aria-live="polite">
      <span className="typewriter-text">{displayed}</span>
      <span className={`typewriter-cursor ${done ? 'done' : ''}`} aria-hidden="true" />
    </p>
  );
};

Typewriter.propTypes = {
  text: PropTypes.string,
  texts: PropTypes.arrayOf(PropTypes.string),
};

export default Typewriter;
