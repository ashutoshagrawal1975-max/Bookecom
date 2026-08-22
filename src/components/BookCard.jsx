import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function CoverImage({ src, title }) {
  const [attempt, setAttempt] = useState(0);

  const fallbackSvg =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">` +
      `<rect width="300" height="400" fill="#ebdfcf"/>` +
      `<text x="150" y="195" font-family="sans-serif" font-size="15" fill="#8f5d21" text-anchor="middle" dominant-baseline="middle">${title.replace(/[<>&"]/g, '').slice(0, 40)}</text>` +
      `</svg>`
    );

  function handleError(event) {
    const el = event.currentTarget;
    if (attempt === 0) {
      // First failure: try Open Library by title
      setAttempt(1);
      el.src = `https://covers.openlibrary.org/b/title/${encodeURIComponent(title)}-M.jpg`;
    } else {
      // Second failure: show SVG placeholder
      el.onerror = null;
      el.src = fallbackSvg;
    }
  }

  return (
    <img
      className="coverImg"
      src={src}
      alt={title}
      loading="lazy"
      onError={handleError}
    />
  );
}

export default function BookCard({ book }) {
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const inWishlist = wishlist.books?.some((item) => item._id === book._id);
  const discounted = book.discount ? Math.round(book.price - (book.price * book.discount) / 100) : book.price;

  return (
    <article className="bookCard">
      <Link to={`/book/${book._id}`} className="coverArea">
        {book.bestSeller && <div className="badge">Bestseller</div>}
        {!book.bestSeller && book.trending && <div className="badge">Trending</div>}
        {!book.bestSeller && !book.trending && book.featured && <div className="badge">Featured</div>}
        <CoverImage src={book.coverImage} title={book.title} />
      </Link>
      <div className="bookMeta">
        <p className="category">{book.genre}</p>
        <h3><Link to={`/book/${book._id}`}>{book.title}</Link></h3>
        <p className="author">by {book.author?.name || 'Unknown author'}</p>
        <div className="priceRow">
          <strong>₹{discounted}</strong>
          {book.discount > 0 && <span>₹{book.price}</span>}
          <small>{book.ratings?.average ? book.ratings.average.toFixed(1) : 'New'} ★</small>
        </div>
        <div className="cardActions">
          <button className="primaryBtn smallBtn" onClick={() => addToCart(book._id, 1)}>Add to bag</button>
          <button className={`wishBtn ${inWishlist ? 'wishActive' : ''}`} onClick={() => toggleWishlist(book._id)} aria-label="Toggle wishlist">
            {inWishlist ? '♥' : '♡'}
          </button>
        </div>
      </div>
    </article>
  );
}
