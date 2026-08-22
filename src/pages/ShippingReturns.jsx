import React from 'react';

export default function ShippingReturns() {
  return (
    <section className="staticPage legalPage">
      <div className="staticHero">
        <p className="eyebrow">Support</p>
        <h1>Shipping & Returns</h1>
        <p className="staticLead">How delivery, cancellations, and returns work on Bookecom.</p>
      </div>

      <div className="legalBody">
        <h2>Delivery times</h2>
        <p>Orders are typically delivered within 3–7 business days, depending on your location. You'll receive updates by email, and can always check the latest status from your Orders page.</p>

        <h2>Delivery charges</h2>
        <p>Delivery is free on orders above ₹499. A small delivery fee applies to smaller orders, shown clearly at checkout before you confirm.</p>

        <h2>Cancelling an order</h2>
        <p>You can cancel an order from your Orders page any time before it's marked as shipped.</p>

        <h2>Returns</h2>
        <p>If a book arrives damaged, or isn't what you ordered, you can request a return within 7 days of delivery. Books must be unused and in their original condition.</p>

        <h2>Refunds</h2>
        <p>Approved returns are refunded to your original payment method, or adjusted against Cash on Delivery orders as store credit, within 5–7 business days of the return being received.</p>
      </div>
    </section>
  );
}
