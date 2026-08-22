import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import BookCard from '../components/BookCard.jsx';
import { ErrorBanner, Loader } from '../components/Common.jsx';

export default function Deals() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    api.getHome()
      .then((res) => alive && setData(res))
      .catch((err) => alive && setError(err.message));
    return () => { alive = false; };
  }, []);

  if (!data && !error) return <Loader label="Loading deals" />;

  const deals = [...(data?.trendingBooks || []), ...(data?.featuredBooks || [])].slice(0, 10);

  return (
    <section className="staticPage">
      <div className="staticHero dealsHero">
        <p className="eyebrow">Limited time</p>
        <h1>Offers & deals</h1>
        <p className="staticLead">Our best-value picks this week, plus free delivery on eligible orders.</p>
        <Link className="watchCta" to="/catalog?filter=offers">Browse all offers</Link>
      </div>

      <ErrorBanner message={error} />

      <section className="perkStrip">
        <div><strong>Up to 40% off</strong><span>On selected bestsellers</span></div>
        <div><strong>Free delivery</strong><span>On orders above ₹499</span></div>
        <div><strong>Bundle & save</strong><span>Add 3+ books to your bag</span></div>
      </section>

      {deals.length > 0 && (
        <div className="catalogSection">
          <div className="sectionHead">
            <div>
              <p className="eyebrow">Today's picks</p>
              <h2>Deals you shouldn't miss</h2>
            </div>
            <Link className="textLink" to="/catalog?filter=offers">View all</Link>
          </div>
          <div className="productGrid">
            {deals.map((book) => <BookCard key={book._id} book={book} />)}
          </div>
        </div>
      )}
    </section>
  );
}
