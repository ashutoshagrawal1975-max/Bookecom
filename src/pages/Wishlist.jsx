import React from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { EmptyState } from '../components/Common.jsx';
import BookCard from '../components/BookCard.jsx';

export default function Wishlist() {
  const { wishlist } = useCart();
  const { isAuthenticated } = useAuth();
  const books = wishlist.books || [];

  if (!isAuthenticated) {
    return (
      <EmptyState
        title="Sign in to view your wishlist"
        message="Save books you love and come back to them anytime."
        actionTo="/login"
        actionLabel="Sign in"
      />
    );
  }

  if (books.length === 0) {
    return (
      <EmptyState
        title="Your wishlist is empty"
        message="Tap the heart icon on any book to save it here."
        actionTo="/catalog"
        actionLabel="Browse catalog"
      />
    );
  }

  return (
    <section className="catalogSection">
      <div className="sectionHead">
        <div>
          <p className="eyebrow">Saved for later</p>
          <h2>Your wishlist</h2>
        </div>
      </div>
      <div className="productGrid">
        {books.map((book) => (
          <BookCard key={book._id} book={book} />
        ))}
      </div>
    </section>
  );
}
