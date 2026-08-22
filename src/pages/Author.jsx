import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { api } from '../api.js';
import { Loader, ErrorBanner } from '../components/Common.jsx';
import BookCard from '../components/BookCard.jsx';
import { STATIC_AUTHORS } from './Authors.jsx';

export default function Author() {
  const { id } = useParams();
  const location = useLocation();
  const [author, setAuthor] = useState(null);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;

    // If passed via Link state (static author fallback), use it immediately
    const stateAuthor = location.state?.author;
    if (stateAuthor && (id.startsWith('sa') || stateAuthor._id === id)) {
      if (alive) {
        setAuthor(stateAuthor);
        setLoading(false);
      }
      return () => { alive = false; };
    }

    // If the ID looks like a static author ID with no backend, resolve from static list
    if (id.startsWith('sa')) {
      const found = STATIC_AUTHORS.find((a) => a._id === id);
      if (found) {
        if (alive) { setAuthor(found); setLoading(false); }
        return () => { alive = false; };
      }
    }

    // Otherwise fetch from API
    Promise.all([api.getAuthor(id), api.getAuthorBooks(id)])
      .then(([authorRes, bookRes]) => {
        if (!alive) return;
        setAuthor(authorRes.author);
        setBooks(bookRes.books || []);
      })
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false));

    return () => { alive = false; };
  }, [id, location.state]);

  if (loading) return <Loader label="Loading author" />;
  if (error) return <ErrorBanner message={error} />;
  if (!author) return null;

  return (
    <section className="authorPage">
      <div className="authorHead">
        {author.image && <img src={author.image} alt={author.name} className="authorAvatar" />}
        <div>
          <h1>{author.name}</h1>
          {author.nationality && <p className="mutedText">{author.nationality}</p>}
          {author.genre && <p className="mutedText">{author.genre}</p>}
          {(author.booksCount > 0 || author.bookCount > 0) && (
            <p className="mutedText">{author.booksCount || author.bookCount} books published</p>
          )}
          {author.bio && <p className="detailsDescription">{author.bio}</p>}
        </div>
      </div>

      {books.length > 0 && (
        <div className="catalogSection">
          <div className="sectionHead">
            <div>
              <p className="eyebrow">Bibliography</p>
              <h2>Books by {author.name}</h2>
            </div>
          </div>
          <div className="productGrid">
            {books.map((b) => (
              <BookCard key={b._id} book={b} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
