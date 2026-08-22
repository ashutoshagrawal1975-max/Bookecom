import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

const socials = [
  ['Instagram', 'IG', 'https://instagram.com'],
  ['Twitter', 'X', 'https://twitter.com'],
  ['Facebook', 'FB', 'https://facebook.com'],
  ['YouTube', 'YT', 'https://youtube.com'],
];

export default function Footer() {
  const { notify } = useCart();
  const [email, setEmail] = useState('');

  function subscribe(event) {
    event.preventDefault();
    if (!email.trim()) {
      notify('Enter an email to subscribe');
      return;
    }
    notify('Subscribed! Watch your inbox for offers.');
    setEmail('');
  }

  return (
    <footer className="footer">
      <div className="footerGrid">
        <div className="footerBrand">
          <div className="logoWrap">
            <div className="logoMark">BV</div>
            <div>
              <div className="brand">Bookecom</div>
              <div className="subBrand">Premium online book shopping</div>
            </div>
          </div>
          <p>Curated books, honest pricing, and a checkout experience built for serious readers.</p>
          <div className="footerSocial">
            {socials.map(([label, initials, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="socialIcon" aria-label={label}>{initials}</a>
            ))}
          </div>
        </div>

        <div className="footerCol">
          <h4>Shop</h4>
          <Link to="/catalog">Full catalog</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/deals">Offers &amp; deals</Link>
          <Link to="/catalog?sort=trending">Trending</Link>
        </div>

        <div className="footerCol">
          <h4>Account</h4>
          <Link to="/orders">Order history</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/profile">Profile &amp; addresses</Link>
          <Link to="/cart">Bag</Link>
        </div>

        <div className="footerCol">
          <h4>Company</h4>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/faq">FAQs</Link>
        </div>

        <div className="footerCol">
          <h4>Legal</h4>
          <Link to="/terms">Terms &amp; conditions</Link>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/shipping-returns">Shipping &amp; returns</Link>
        </div>

        <div className="footerCol footerNewsletter">
          <h4>Stay in the loop</h4>
          <p className="footerNote">Get new releases and offers in your inbox.</p>
          <form className="newsletterForm" onSubmit={subscribe}>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              aria-label="Email address"
            />
            <button type="submit">Subscribe</button>
          </form>
          <span className="footerNote">Cash on Delivery — live · UPI — coming soon</span>
        </div>
      </div>
      <div className="footerBottom">
        <span>© {new Date().getFullYear()} Bookecom. All rights reserved.</span>
        <span>Built with React · Express · MongoDB</span>
        <button type="button" className="backToTop" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button>
      </div>
    </footer>
  );
}
