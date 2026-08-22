import React, { useState } from 'react';

const faqs = [
  ['How do I place an order?', 'Add any book to your bag from its details page or a shelf, review your bag, then go to checkout and confirm your delivery address.'],
  ['What payment methods are supported?', 'Cash on Delivery is live today. UPI and card payments are on the way and will appear at checkout once enabled.'],
  ['How long does delivery take?', 'Most orders arrive within 3–7 business days depending on your location. You can track order status from your Orders page.'],
  ['Can I return a book?', 'Yes, unopened and undamaged books can be returned within 7 days of delivery. See our Shipping & Returns page for details.'],
  ['How do I create a wishlist?', 'Tap the save icon on any book card or details page while signed in. Your saved titles show up under Wishlist.'],
  ['I forgot my password. What now?', 'Use the "Forgot password" link on the sign-in page to receive a reset link by email.'],
  ['Do you sell used or second-hand books?', 'Not currently — every title on Bookecom is new and sourced directly from publishers or authorised distributors.'],
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="staticPage">
      <div className="staticHero">
        <p className="eyebrow">Support</p>
        <h1>Frequently asked questions</h1>
        <p className="staticLead">Can't find what you're looking for? Reach out on our Contact page.</p>
      </div>

      <div className="faqList">
        {faqs.map(([question, answer], index) => {
          const isOpen = open === index;
          return (
            <div className={`faqItem${isOpen ? ' faqOpen' : ''}`} key={question}>
              <button type="button" className="faqQuestion" onClick={() => setOpen(isOpen ? -1 : index)}>
                <span>{question}</span>
                <span className="faqIcon">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && <p className="faqAnswer">{answer}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
