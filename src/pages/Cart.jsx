import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { EmptyState } from '../components/Common.jsx';

export default function Cart() {
  const { cart, subtotal, updateQuantity, removeFromCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const items = cart.items || [];

  if (!isAuthenticated) {
    return (
      <EmptyState
        title="Sign in to view your cart"
        message="Your cart is saved to your Bookecom account."
        actionTo="/login"
        actionLabel="Sign in"
      />
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        message="Browse the catalog and add a few books to get started."
        actionTo="/catalog"
        actionLabel="Browse catalog"
      />
    );
  }

  const delivery = subtotal >= 499 ? 0 : 49;
  const total = subtotal + delivery;

  return (
    <section className="cartPage">
      <div className="sectionHead">
        <div>
          <p className="eyebrow">Your cart</p>
          <h2>{items.length} item{items.length > 1 ? 's' : ''} ready for checkout</h2>
        </div>
      </div>

      <div className="cartLayout">
        <div className="cartItems">
          {items.map((item) => {
            const book = item.book;
            if (!book) return null;
            const discounted = book.discount ? Math.round(book.price - (book.price * book.discount) / 100) : book.price;
            return (
              <div className="cartItem" key={book._id}>
                <Link to={`/book/${book._id}`} className="cartItemCover">
                  <img src={book.coverImage} alt={book.title} />
                </Link>
                <div className="cartItemInfo">
                  <Link to={`/book/${book._id}`}><h3>{book.title}</h3></Link>
                  <p className="author">by {book.author?.name || 'Unknown author'}</p>
                  <div className="cartItemPrice">₹{discounted} <span>each</span></div>
                </div>
                <div className="qtyStepper">
                  <button onClick={() => updateQuantity(book._id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(book._id, item.quantity + 1)}>+</button>
                </div>
                <div className="cartItemTotal">₹{discounted * item.quantity}</div>
                <button className="linkBtn removeBtn" onClick={() => removeFromCart(book._id)}>
                  Remove
                </button>
              </div>
            );
          })}
        </div>

        <aside className="orderSummary">
          <h3>Order summary</h3>
          <div className="summaryRow"><span>Subtotal</span><span>₹{subtotal}</span></div>
          <div className="summaryRow"><span>Delivery</span><span>{delivery === 0 ? 'Free' : `₹${delivery}`}</span></div>
          <div className="summaryRow summaryTotal"><span>Total</span><span>₹{total}</span></div>
          <button className="primaryBtn fullWidth" onClick={() => navigate('/checkout')}>
            Proceed to checkout
          </button>
          <p className="footerNote">Cash on Delivery available on all eligible orders.</p>
        </aside>
      </div>
    </section>
  );
}
