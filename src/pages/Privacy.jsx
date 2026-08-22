import React from 'react';

export default function Privacy() {
  return (
    <section className="staticPage legalPage">
      <div className="staticHero">
        <p className="eyebrow">Legal</p>
        <h1>Privacy Policy</h1>
        <p className="staticLead">Last updated: January 2026. Sample policy for demonstration purposes — replace with your own before going live.</p>
      </div>

      <div className="legalBody">
        <h2>Information we collect</h2>
        <p>When you create an account, we collect your name, email address, and the shipping addresses you add to your profile. When you place an order, we store the items, quantities, and delivery details needed to fulfil it.</p>

        <h2>How we use your information</h2>
        <p>We use your details to process orders, send order and account-related emails (like verification and order confirmations), personalise recommendations, and improve Bookecom.</p>

        <h2>Cookies & local storage</h2>
        <p>We use browser storage to keep you signed in and to remember items in your bag between visits. You can clear this at any time from your browser settings.</p>

        <h2>Sharing your information</h2>
        <p>We do not sell your personal information. Limited data is shared with delivery partners solely to fulfil your orders.</p>

        <h2>Your choices</h2>
        <p>You can review and update your profile and saved addresses at any time, or contact us to request that your account be deleted.</p>
      </div>
    </section>
  );
}
