import React from 'react';
import { Link } from 'react-router-dom';

const stats = [
  ['40,000+', 'Titles in catalog'],
  ['120+', 'Genres & categories'],
  ['15,000+', 'Happy readers'],
  ['4.7/5', 'Average rating'],
];

const values = [
  ['Curated, not crammed', 'Every shelf is put together by readers who actually finish books, not just list them.'],
  ['Honest pricing', 'No fake strike-through prices. What you see is the price you pay at checkout.'],
  ['Delivery you can trust', 'Cash on Delivery today, more payment options rolling out soon.'],
  ['Built for readers', 'Wishlists, reviews, and recommendations that actually help you find your next read.'],
];

export default function About() {
  return (
    <section className="staticPage">
      <div className="staticHero">
        <p className="eyebrow">Our story</p>
        <h1>Books first. Everything else second.</h1>
        <p className="staticLead">
          Bookecom started as a shelf of favourite paperbacks passed between friends. Today it's a full
          online bookstore, but the goal hasn't changed: help readers find their next great book without
          the noise.
        </p>
      </div>

      <div className="statGrid">
        {stats.map(([value, label]) => (
          <div className="statCard" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="catalogSection">
        <div className="sectionHead">
          <div>
            <p className="eyebrow">What we care about</p>
            <h2>Why readers choose Bookecom</h2>
          </div>
        </div>
        <div className="valueGrid">
          {values.map(([title, text]) => (
            <div className="valueCard" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="paymentBanner">
        <div>
          <strong>Have a question before you shop?</strong>
          <p>Our support team usually replies within a day.</p>
        </div>
        <Link to="/contact">Contact us</Link>
      </section>
    </section>
  );
}
