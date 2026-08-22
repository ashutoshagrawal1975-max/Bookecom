import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const primary = [
  ['Home', '/'],
  ['Explore', '/catalog'],
  ['Authors', '/authors'],
  ['Categories', '/categories'],
  ['Offers', '/deals'],
  ['Wishlist', '/wishlist'],
  ['Cart', '/cart'],
];

const more = [
  ['About', '/about'],
  ['Contact', '/contact'],
  ['FAQ', '/faq'],
];

export default function Sidebar({ open, onClose }) {
  const { isAuthenticated, logout } = useAuth();

  return (
    <aside className={`sideNav${open ? ' open' : ''}`}>
      <button type="button" className="sideCloseBtn" aria-label="Close menu" onClick={onClose}>✕</button>

      <div className="sideGroup">
        {primary.map(([label, to]) => (
          <NavLink key={label} to={to} end={to === '/'} className="sideLink">
            <span>{label.slice(0, 1)}</span>{label}
          </NavLink>
        ))}
      </div>

      <div className="sideGroup sideLibrary">
        <p>Your library</p>
        <NavLink to="/orders" className="sideLink"><span>O</span>Orders</NavLink>
        <NavLink to="/profile" className="sideLink"><span>A</span>Account</NavLink>
      </div>

      <div className="sideGroup sideLibrary">
        <p>More</p>
        {more.map(([label, to]) => (
          <NavLink key={label} to={to} className="sideLink">
            <span>{label.slice(0, 1)}</span>{label}
          </NavLink>
        ))}
      </div>

      <div className="sidePayment">
        <strong>COD available</strong>
        <span>Pay when your books arrive.</span>
      </div>

      {isAuthenticated && (
        <button className="sideSignout" onClick={logout}>Sign out</button>
      )}
    </aside>
  );
}
