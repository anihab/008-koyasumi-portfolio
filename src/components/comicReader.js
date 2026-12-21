import React, { useCallback, useEffect, useState } from 'react';
import '../styles/global.css';

const ComicReader = ({ title, pages = [] }) => {
  const [selectedPage, setSelectedPage] = useState(null);
  const isOpen = selectedPage !== null;

  const close = useCallback(() => setSelectedPage(null), []);
  const previous = useCallback(() => {
    setSelectedPage((page) => page === null ? page : Math.max(0, page - 1));
  }, []);
  const next = useCallback(() => {
    setSelectedPage((page) => page === null ? page : Math.min(pages.length - 1, page + 1));
  }, [pages.length]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') previous();
      if (event.key === 'ArrowRight') next();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, close, previous, next]);

  return (
    <section className="comic-reader">
      {title && <h2 className="comic-title">{title}</h2>}
      {pages.map((src, i) => (
        <figure className="comic-page" key={src}>
          <button
            type="button"
            className="comic-page-button"
            onClick={() => setSelectedPage(i)}
            aria-label={`View ${title || 'comic'}, page ${i + 1} of ${pages.length}`}
          >
            <img
              src={src}
              alt={`${title || 'Comic'}, page ${i + 1} of ${pages.length}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </button>
          <figcaption>{i + 1} / {pages.length}</figcaption>
        </figure>
      ))}

      {isOpen && (
        <div
          className="lightbox active comic-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title || 'Comic'}, page ${selectedPage + 1} of ${pages.length}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="lightbox-content comic-lightbox-content">
            <img
              src={pages[selectedPage]}
              alt={`${title || 'Comic'}, page ${selectedPage + 1} of ${pages.length}`}
            />
          </div>

          <button
            type="button"
            className="lightbox-nav prev"
            onClick={previous}
            style={{ display: selectedPage === 0 ? 'none' : 'flex' }}
            aria-label="Previous page"
          >
            ‹
          </button>
          <button
            type="button"
            className="lightbox-nav next"
            onClick={next}
            style={{ display: selectedPage === pages.length - 1 ? 'none' : 'flex' }}
            aria-label="Next page"
          >
            ›
          </button>
          <button
            type="button"
            className="lightbox-close"
            onClick={close}
            aria-label="Close comic viewer"
          >
            ×
          </button>
        </div>
      )}
    </section>
  );
};

export default ComicReader;