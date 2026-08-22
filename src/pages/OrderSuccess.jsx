import React from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';

export default function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) return <Navigate to="/orders" replace />;

  return (
    <section className="orderSuccess">
      <div className="successIcon">✓</div>
      <h1>Order placed successfully</h1>
      <p>Thanks for shopping with Bookecom. A confirmation has been recorded on your account.</p>

      <div className="successCard">
        <div className="summaryRow"><span>Order ID</span><span>{order._id}</span></div>
        <div className="summaryRow"><span>Payment method</span><span>{order.paymentMethod}</span></div>
        <div className="summaryRow"><span>Status</span><span>{order.orderStatus}</span></div>
        <div className="summaryRow summaryTotal"><span>Total paid</span><span>₹{order.totalAmount}</span></div>
      </div>

      <div className="successActions">
        <Link to="/orders" className="primaryBtn">View my orders</Link>
        <Link to="/catalog" className="secondaryBtn">Continue shopping</Link>
      </div>
    </section>
  );
}
