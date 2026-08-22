import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

const quickLinks = [
  ['Home', '/'], ['Categories', '/categories'], ['Deals', '/deals'], ['About', '/about'], ['Contact', '/contact'],
];

export default function Header({ onMenuClick }) {
  const { isAuthenticated, user } = useAuth();
  const { itemCount } = useCart();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function search(event) {
    event.preventDefault();
    navigate(query.trim() ? `/catalog?q=${encodeURIComponent(query.trim())}` : '/catalog');
  }

  return <>
    <header className="ytHeader">
      <button type="button" className="menuBtn" aria-label="Toggle menu" onClick={onMenuClick}>☰</button>
      <Link to="/" className="ytBrand" aria-label="Bookecom home"><span className="brandPlay">B</span><span>Bookecom</span></Link>
      <form className="ytSearch" onSubmit={search}>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search books, authors, categories" aria-label="Search books" />
        <button type="submit" aria-label="Search">Search</button>
      </form>
      <div className="ytActions">
        <Link to="/wishlist" className="topIcon" aria-label="Wishlist">Save</Link>
        <Link to="/cart" className="bagLink">Bag <b>{itemCount}</b></Link>
        {isAuthenticated ? <Link to="/profile" className="userAvatar" title="Your account">{(user?.name || 'U').slice(0, 1).toUpperCase()}</Link> : <Link to="/login" className="signinLink">Sign in</Link>}
      </div>
    </header>
    <nav className="miniNav" aria-label="Quick links">
      {quickLinks.map(([label, to]) => <NavLink key={label} to={to} end={to === '/'} className="miniNavLink">{label}</NavLink>)}
    </nav>
  </>;
}
