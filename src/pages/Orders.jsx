import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { Loader, ErrorBanner, EmptyState } from '../components/Common.jsx';

const statusClass = {
  Placed: 'statusPlaced',
  Confirmed: 'statusConfirmed',
  Packed: 'statusConfirmed',
  Shipped: 'statusConfirmed',
  Delivered: 'statusDelivered',
  Cancelled: 'statusCancelled',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    api
      .getMyOrders()
      .then((res) => alive && setOrders(res.orders || []))
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  if (loading) return <Loader label="Loading your orders" />;
  if (error) return <ErrorBanner message={error} />;

  if (orders.length === 0) {
    return (
      <EmptyState
        title="No orders yet"
        message="Once you place an order it will show up here with live status."
        actionTo="/catalog"
        actionLabel="Browse catalog"
      />
    );
  }

  return (
    <section className="ordersPage">
      <div className="sectionHead">
        <div>
          <p className="eyebrow">Account</p>
          <h2>Order history</h2>
        </div>
      </div>

      <div className="orderList">
        {orders.map((order) => (
          <div className="orderCard" key={order._id}>
            <div className="orderCardHead">
              <div>
                <strong>Order #{order._id.slice(-8).toUpperCase()}</strong>
                <span className="mutedText"> · {new Date(order.createdAt).toLocaleDateString()}</span>
              </div>
              <span className={`statusPill ${statusClass[order.orderStatus] || ''}`}>{order.orderStatus}</span>
            </div>

            <div className="orderItemsPreview">
              {order.items.map((item) => (
                <div className="orderItemRow" key={item.book?._id || item.book}>
                  <img src={item.book?.coverImage} alt={item.book?.title} />
                  <div>
                    <Link to={`/book/${item.book?._id}`}>{item.book?.title || 'Book'}</Link>
                    <p className="mutedText">Qty {item.quantity} · ₹{item.price} each</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="orderCardFoot">
              <span>Payment: {order.paymentMethod} ({order.paymentStatus})</span>
              <strong>Total: ₹{order.totalAmount}</strong>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
