import { useState } from 'react';

export default function GalleryCard({ work, onClick }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="gallery-card" onClick={() => onClick(work)}>
      <div className="gallery-card__image-wrap">
        {work.image && !imgError ? (
          <img
            src={work.image}
            alt={work.title}
            className="gallery-card__image"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="gallery-card__placeholder">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
            <span>{work.title}</span>
          </div>
        )}
        <div className="gallery-card__overlay">
          <span>查看详情</span>
        </div>
      </div>

      <div className="gallery-card__info">
        <h3 className="gallery-card__title">{work.title}</h3>
        <p className="gallery-card__desc">{work.description}</p>
        <div className="gallery-card__tags">
          {work.tags.map((tag) => (
            <span key={tag} className="gallery-card__tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
