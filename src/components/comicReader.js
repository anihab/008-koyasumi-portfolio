import React from 'react';
import '../styles/comicReader.css';

const ComicReader = ({ title, pages = [] }) => (
  <section className="comic-reader">
    {title && <h2 className="comic-title">{title}</h2>}
    {pages.map((src, i) => (
      <figure className="comic-page" key={src}>
        <img
          src={src}
          alt={`${title || 'Comic'}, page ${i + 1} of ${pages.length}`}
          loading={i === 0 ? 'eager' : 'lazy'}
          decoding="async"
        />
      </figure>
    ))}
  </section>
);

export default ComicReader;