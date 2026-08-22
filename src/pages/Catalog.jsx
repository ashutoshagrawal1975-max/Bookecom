import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api.js';
import BookCard from '../components/BookCard.jsx';
import { Loader, ErrorBanner, EmptyState } from '../components/Common.jsx';

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const genre = searchParams.get('genre') || '';
  const filter = searchParams.get('filter') || '';
  const sort = searchParams.get('sort') || 'default';

  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchDraft, setSearchDraft] = useState(q);

  useEffect(() => {
    setSearchDraft(q);
  }, [q]);

  useEffect(() => {
    api.getCategories().then((res) => setCategories(res.categories || [])).catch(() => {});
  }, []);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');

    const load = async () => {
      try {
        let res;
        if (q) res = await api.searchBooks(q);
        else if (genre) res = await api.getBooksByCategory(genre);
        else if (filter === 'trending') res = await api.getTrendingBooks();
        else if (filter === 'featured') res = await api.getFeaturedBooks();
        else res = await api.getBooks();
        if (alive) setBooks(res.books || []);
      } catch (err) {
        if (alive) setError(err.message);
      } finally {
        if (alive) setLoading(false);
      }
    };
    load();
    return () => {
      alive = false;
    };
  }, [q, genre, filter]);

  const visibleBooks = useMemo(() => {
    let list = [...books];
    if (filter === 'offers') list = list.filter((b) => b.discount > 0);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => (b.ratings?.average || 0) - (a.ratings?.average || 0));
    if (sort === 'trending') list.sort((a, b) => (b.trending === a.trending ? 0 : b.trending ? 1 : -1));
    return list;
  }, [books, filter, sort]);

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  }

  function submitSearch(e) {
    e.preventDefault();
    updateParam('q', searchDraft.trim());
  }

  const heading = q
    ? `Search results for "${q}"`
    : genre
    ? genre
    : filter === 'trending'
    ? 'Trending books'
    : filter === 'featured'
    ? 'Featured books'
    : filter === 'offers'
    ? 'Books on offer'
    : 'Full catalog';

  return (
    <section className="catalogSection catalogPage">
      <div className="sectionHead">
        <div>
          <p className="eyebrow">Catalog</p>
          <h2>{heading}</h2>
        </div>
        <form className="catalogSearch" onSubmit={submitSearch}>
          <input
            className="search"
            placeholder="Search by title"
            value={searchDraft}
            onChange={(e) => setSearchDraft(e.target.value)}
          />
        </form>
      </div>

      <div className="filters catalogFilters">
        <button className={!genre ? 'active' : ''} onClick={() => updateParam('genre', '')}>
          All
        </button>
        {categories.map((c) => (
          <button
            key={c._id}
            className={genre === c.name ? 'active' : ''}
            onClick={() => updateParam('genre', c.name)}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="sortRow">
        <span>{visibleBooks.length} book{visibleBooks.length === 1 ? '' : 's'}</span>
        <select value={sort} onChange={(e) => updateParam('sort', e.target.value)}>
          <option value="default">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="trending">Trending first</option>
        </select>
      </div>

      <ErrorBanner message={error} />
      {loading && <Loader label="Fetching books" />}

      {!loading && visibleBooks.length === 0 && !error && (
        <EmptyState
          title="No books found"
          message="Try a different search term or clear your filters."
          actionTo="/catalog"
          actionLabel="Clear filters"
        />
      )}

      {!loading && visibleBooks.length > 0 && (
        <div className="productGrid">
          {visibleBooks.map((book) => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      )}
    </section>
  );
}
