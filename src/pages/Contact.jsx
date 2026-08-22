import React, { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';

export default function Contact() {
  const { notify } = useCart();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  function update(field) {
    return (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      notify('Please fill in your name, email, and message');
      return;
    }
    setSent(true);
    notify('Message sent — we will get back to you soon');
    setForm({ name: '', email: '', subject: '', message: '' });
  }

  return (
    <section className="staticPage">
      <div className="staticHero">
        <p className="eyebrow">We'd love to hear from you</p>
        <h1>Contact Bookecom</h1>
        <p className="staticLead">
          Questions about an order, a book, or a partnership? Send a message and our team will follow up.
        </p>
      </div>

      <div className="contactGrid">
        <form className="authCard contactForm" onSubmit={submit}>
          <label>
            Name
            <input value={form.name} onChange={update('name')} placeholder="Your full name" />
          </label>
          <label>
            Email
            <input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" />
          </label>
          <label>
            Subject
            <input value={form.subject} onChange={update('subject')} placeholder="Order, book request, feedback…" />
          </label>
          <label>
            Message
            <textarea rows={5} value={form.message} onChange={update('message')} placeholder="How can we help?" />
          </label>
          <button type="submit" className="primaryBtn fullWidth">Send message</button>
          {sent && <p className="mutedText">Thanks — we typically reply within 24 hours.</p>}
        </form>

        <div className="contactInfo">
          <div className="panelCard">
            <h3>Support</h3>
            <p>support@bookecom.example</p>
            <p>Mon–Sat, 9am–7pm</p>
          </div>
          <div className="panelCard">
            <h3>Order help</h3>
            <p>Track or manage an order from your <a href="/orders">order history</a>.</p>
          </div>
          <div className="panelCard">
            <h3>Head office</h3>
            <p>Bookecom Retail Pvt Ltd</p>
            <p>Kanpur, Uttar Pradesh, India</p>
          </div>
        </div>
      </div>
    </section>
  );
}
