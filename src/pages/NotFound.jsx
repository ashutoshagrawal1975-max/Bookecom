import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="notFoundPage">
      <h1>404</h1>
      <p>We couldn't find that page.</p>
      <Link to="/" className="primaryBtn">Back to home</Link>
    </section>
  );
}
