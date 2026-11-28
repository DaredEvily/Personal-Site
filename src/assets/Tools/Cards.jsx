import { useState } from 'react';
import PropTypes from 'prop-types';
import './Cards.css';

const Card = ({
  title,
  description,
  image,
  link,
  ctaLabel = 'View',
  imagePosition = 'center center',
}) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const hasLink = Boolean(link && link !== '#');

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const content = (
    <>
      <div className="card-spotlight" aria-hidden="true" />
      {image && (
        <div className="card-image">
          {!imgError ? (
            <img
              src={image}
              alt={title}
              loading="lazy"
              decoding="async"
              className={imgLoaded ? 'loaded' : ''}
              style={{ objectPosition: imagePosition }}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="card-image-fallback" aria-hidden="true">
              <span>{title.slice(0, 2).toUpperCase()}</span>
            </div>
          )}
          <div className="card-image-vignette" aria-hidden="true" />
        </div>
      )}

      <div className="card-info">
        <h3>{title}</h3>
        <p>{description}</p>
        {hasLink && (
          <span className="card-link">
            <span>{ctaLabel}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </span>
        )}
      </div>
    </>
  );

  if (!hasLink) {
    return (
      <div className="card" onMouseMove={handleMouseMove}>
        {content}
      </div>
    );
  }

  return (
    <a
      className="card"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title} - open in new tab`}
      onMouseMove={handleMouseMove}
    >
      {content}
    </a>
  );
};

Card.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string,
  link: PropTypes.string.isRequired,
  ctaLabel: PropTypes.string,
  imagePosition: PropTypes.string,
};

export default Card;
