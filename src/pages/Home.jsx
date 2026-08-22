import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import BookCard from '../components/BookCard.jsx';
import HeroSlider from '../components/HeroSlider.jsx';
import { Loader } from '../components/Common.jsx';

export default function Home() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    api.getHome()
      .then((response) => { if (alive) { setData(response); setLoading(false); } })
      .catch(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  if (loading) return <Loader label="Loading your recommendations" />;

  return (
    <div className="watchPage">
      <HeroSlider banners={data?.banners} />

      {data?.categories?.length > 0 && (
        <div className="topicBar">
          {data.categories.map((cat) => (
            <Link key={cat._id} to={`/catalog?genre=${encodeURIComponent(cat.name)}`}>{cat.name}</Link>
          ))}
          <Link to="/categories" className="topicBarAll">All categories →</Link>
        </div>
      )}

      {data?.featuredBooks?.length > 0 && (
        <Shelf title="Recommended for you" link="/catalog?filter=featured" books={data.featuredBooks} />
      )}
      {data?.trendingBooks?.length > 0 && (
        <Shelf title="Trending now" link="/catalog?filter=trending" books={data.trendingBooks} />
      )}
      {data?.newArrivals?.length > 0 && (
        <Shelf title="New releases" link="/catalog" books={data.newArrivals} />
      )}

      {!data && (
        <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--muted)' }}>
          <p style={{ fontSize: 13 }}>Connect your backend to see books here.</p>
          <Link to="/catalog" className="primaryBtn" style={{ display: 'inline-block', marginTop: 10 }}>Browse catalog</Link>
        </div>
      )}

      <section className="perkStrip">
        <div><strong>Cash on Delivery</strong><span>Pay when your books arrive</span></div>
        <div><strong>Easy Returns</strong><span>7-day return window</span></div>
        <div><strong>Verified Sellers</strong><span>Genuine titles only</span></div>
        <div><strong>24/7 Support</strong><span>We're here to help</span></div>
      </section>

      <section className="paymentBanner">
        <div>
          <strong>Cash on Delivery is live</strong>
          <p>Place your order today. UPI will be added soon.</p>
        </div>
        <Link to="/checkout">Go to checkout</Link>
      </section>
    </div>
  );
}

function Shelf({ title, link, books }) {
  return (
    <section className="videoShelf">
      <div className="shelfHead">
        <h2>{title}</h2>
        <Link to={link}>View all</Link>
      </div>
      <div className="shelfTrack">
        {books.map((book) => <BookCard key={book._id} book={book} />)}
      </div>
    </section>
  );
}
