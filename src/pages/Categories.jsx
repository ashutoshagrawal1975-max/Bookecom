import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { ErrorBanner, Loader } from '../components/Common.jsx';

const PALETTE = ['#d15737', '#742a65', '#172647', '#285c34', '#8f5d21', '#3ea6ff', '#a3372c', '#5b3929'];

export default function Categories() {
  const [categories, setCategories] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    api.getCategories()
      .then((res) => alive && setCategories(res.categories || []))
      .catch((err) => alive && setError(err.message));
    return () => { alive = false; };
  }, []);

  if (!categories && !error) return <Loader label="Loading categories" />;

  return (
    <section className="staticPage">
      <div className="staticHero">
        <p className="eyebrow">Browse</p>
        <h1>Shop by category</h1>
        <p className="staticLead">Jump straight into the genres and topics you love.</p>
      </div>
      <ErrorBanner message={error} />
      <div className="categoryTileGrid">
        {categories?.map((category, index) => (
          <Link
            key={category._id}
            to={`/catalog?genre=${encodeURIComponent(category.name)}`}
            className="categoryTile"
            style={{ background: PALETTE[index % PALETTE.length] }}
          >
            <span>{category.name}</span>
          </Link>
        ))}
      </div>
      {categories && categories.length === 0 && <p className="mutedText">No categories yet — check back soon.</p>}
    </section>
  );
}
