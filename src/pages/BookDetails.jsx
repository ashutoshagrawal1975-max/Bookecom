import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api.js';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { Loader, ErrorBanner } from '../components/Common.jsx';
import BookCard from '../components/BookCard.jsx';

export default function BookDetails() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const { isAuthenticated } = useAuth();

  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);

  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewMsg, setReviewMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');
    Promise.all([api.getBook(id), api.getBookReviews(id)])
      .then(([bookRes, reviewRes]) => {
        if (!alive) return;
        setBook(bookRes.book);
        setReviews(reviewRes.reviews || []);
        if (bookRes.book?.genre) {
          api
            .getBooksByCategory(bookRes.book.genre)
            .then((r) => alive && setRelated((r.books || []).filter((b) => b._id !== id).slice(0, 4)))
            .catch(() => {});
        }
      })
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [id]);

  async function submitReview(e) {
    e.preventDefault();
    setReviewMsg('');
    setSubmitting(true);
    try {
      await api.addReview({ bookId: id, rating: Number(reviewForm.rating), comment: reviewForm.comment });
      const reviewRes = await api.getBookReviews(id);
      setReviews(reviewRes.reviews || []);
      setReviewForm({ rating: 5, comment: '' });
      setReviewMsg('Thanks — your review has been posted.');
    } catch (err) {
      setReviewMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Loader label="Loading book" />;
  if (error) return <ErrorBanner message={error} />;
  if (!book) return null;

  const discounted = book.discount ? Math.round(book.price - (book.price * book.discount) / 100) : book.price;
  const inWishlist = wishlist.books?.some((b) => b._id === book._id);

  return (
    <section className="bookDetails">
      <div className="breadcrumb">
        <Link to="/catalog">Catalog</Link> / <Link to={`/catalog?genre=${encodeURIComponent(book.genre)}`}>{book.genre}</Link> / <span>{book.title}</span>
      </div>

      <div className="detailsGrid">
        <div className="detailsCover">
          <img src={book.coverImage} alt={book.title} />
        </div>

        <div className="detailsInfo">
          <p className="category">{book.genre}</p>
          <h1>{book.title}</h1>
          <p className="author">
            by {book.author?.name ? <Link to={`/author/${book.author._id}`}>{book.author.name}</Link> : 'Unknown author'}
          </p>

          <div className="priceRow detailsPriceRow">
            <strong>₹{discounted}</strong>
            {book.discount > 0 && <span>₹{book.price}</span>}
            {book.discount > 0 && <em className="discountTag">{book.discount}% off</em>}
            <small>{book.ratings?.average ? book.ratings.average.toFixed(1) : 'New'} ★ ({book.ratings?.count || 0})</small>
          </div>

          <p className="detailsDescription">{book.description || 'No description available for this title yet.'}</p>

          <ul className="detailsMetaList">
            <li><strong>Language:</strong> {book.language}</li>
            <li><strong>Pages:</strong> {book.pages || '—'}</li>
            <li><strong>Publisher:</strong> {book.publisher || '—'}</li>
            <li><strong>Stock:</strong> {book.stock > 0 ? `${book.stock} available` : 'Out of stock'}</li>
          </ul>

          <div className="detailsActions">
            <div className="qtyStepper">
              <button onClick={() => setQty((v) => Math.max(1, v - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((v) => v + 1)}>+</button>
            </div>
            <button className="primaryBtn" disabled={book.stock === 0} onClick={() => addToCart(book._id, qty)}>
              Add to cart
            </button>
            <button className={`wishBtn large ${inWishlist ? 'wishActive' : ''}`} onClick={() => toggleWishlist(book._id)}>
              {inWishlist ? '♥ Wishlisted' : '♡ Wishlist'}
            </button>
          </div>

          <div className="trustRow">
            <span>✓ Cash on Delivery available</span>
            <span>✓ Free delivery above ₹499</span>
          </div>
        </div>
      </div>

      <section className="reviewsSection">
        <h2>Reader reviews</h2>

        {reviews.length === 0 && <p className="mutedText">No reviews yet — be the first to share your thoughts.</p>}

        <div className="reviewList">
          {reviews.map((r) => (
            <div className="reviewCard" key={r._id}>
              <div className="reviewHead">
                <strong>{r.user?.name || 'Reader'}</strong>
                <span>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
              </div>
              {r.comment && <p>{r.comment}</p>}
            </div>
          ))}
        </div>

        {isAuthenticated ? (
          <form className="reviewForm" onSubmit={submitReview}>
            <h3>Write a review</h3>
            <label>
              Rating
              <select
                value={reviewForm.rating}
                onChange={(e) => setReviewForm((f) => ({ ...f, rating: e.target.value }))}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>{n} star{n > 1 ? 's' : ''}</option>
                ))}
              </select>
            </label>
            <label>
              Comment
              <textarea
                rows={3}
                value={reviewForm.comment}
                onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
                placeholder="What did you think of this book?"
              />
            </label>
            {reviewMsg && <p className="formMessage">{reviewMsg}</p>}
            <button className="primaryBtn" disabled={submitting} type="submit">
              {submitting ? 'Posting…' : 'Post review'}
            </button>
          </form>
        ) : (
          <p className="mutedText"><Link to="/login">Sign in</Link> to write a review.</p>
        )}
      </section>

      {related.length > 0 && (
        <section className="catalogSection">
          <div className="sectionHead">
            <div>
              <p className="eyebrow">You might also like</p>
              <h2>More in {book.genre}</h2>
            </div>
          </div>
          <div className="productGrid">
            {related.map((b) => (
              <BookCard key={b._id} book={b} />
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
