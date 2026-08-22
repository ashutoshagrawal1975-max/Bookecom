import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useCart } from '../context/CartContext.jsx';
import { Loader, ErrorBanner, EmptyState } from '../components/Common.jsx';

const emptyAddress = { fullName: '', mobile: '', address: '', city: '', state: '', pincode: '', country: 'India' };

export default function Checkout() {
  const { cart, subtotal, refreshCart } = useCart();
  const navigate = useNavigate();
  const items = cart.items || [];

  const [addresses, setAddresses] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyAddress);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    let alive = true;
    api
      .getAddresses()
      .then((res) => {
        if (!alive) return;
        const list = res.addresses || [];
        setAddresses(list);
        const def = list.find((a) => a.isDefault) || list[0];
        if (def) setSelectedId(def._id);
        else setShowForm(true);
      })
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  async function saveAddress(e) {
    e.preventDefault();
    setError('');
    try {
      const res = await api.addAddress(form);
      setAddresses((prev) => [...prev, res.address]);
      setSelectedId(res.address._id);
      setShowForm(false);
      setForm(emptyAddress);
    } catch (err) {
      setError(err.message);
    }
  }

  async function placeOrder() {
    setError('');
    const chosen = addresses.find((a) => a._id === selectedId);
    if (!chosen) {
      setError('Please select or add a delivery address.');
      return;
    }
    if (paymentMethod === 'UPI') {
      setError('UPI is coming soon — please choose Cash on Delivery for now.');
      return;
    }
    setPlacing(true);
    const shippingAddress = `${chosen.fullName}, ${chosen.address}, ${chosen.city}, ${chosen.state} - ${chosen.pincode}, ${chosen.country}. Phone: ${chosen.mobile}`;
    try {
      const res = await api.placeOrder({ paymentMethod, shippingAddress });
      await refreshCart();
      navigate('/order-success', { state: { order: res.order } });
    } catch (err) {
      setError(err.message);
    } finally {
      setPlacing(false);
    }
  }

  if (loading) return <Loader label="Preparing checkout" />;

  if (items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        message="Add a few books before heading to checkout."
        actionTo="/catalog"
        actionLabel="Browse catalog"
      />
    );
  }

  const delivery = subtotal >= 499 ? 0 : 49;
  const total = subtotal + delivery;

  return (
    <section className="checkoutPage">
      <div className="sectionHead">
        <div>
          <p className="eyebrow">Checkout</p>
          <h2>Review and place your order</h2>
        </div>
      </div>

      <ErrorBanner message={error} />

      <div className="checkoutLayout">
        <div className="checkoutMain">
          <div className="checkoutBlock">
            <h3>Delivery address</h3>
            <div className="addressList">
              {addresses.map((a) => (
                <label key={a._id} className={`addressOption ${selectedId === a._id ? 'addressSelected' : ''}`}>
                  <input
                    type="radio"
                    name="address"
                    checked={selectedId === a._id}
                    onChange={() => setSelectedId(a._id)}
                  />
                  <div>
                    <strong>{a.fullName}</strong>
                    <p>{a.address}, {a.city}, {a.state} - {a.pincode}</p>
                    <p>{a.mobile}</p>
                  </div>
                </label>
              ))}
            </div>

            {!showForm && (
              <button className="secondaryBtn" onClick={() => setShowForm(true)}>+ Add new address</button>
            )}

            {showForm && (
              <form className="addressForm" onSubmit={saveAddress}>
                <div className="formRow">
                  <input placeholder="Full name" required value={form.fullName} onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))} />
                  <input placeholder="Mobile number" required value={form.mobile} onChange={(e) => setForm((f) => ({ ...f, mobile: e.target.value }))} />
                </div>
                <input placeholder="Address" required value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} />
                <div className="formRow">
                  <input placeholder="City" required value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} />
                  <input placeholder="State" required value={form.state} onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))} />
                  <input placeholder="Pincode" required value={form.pincode} onChange={(e) => setForm((f) => ({ ...f, pincode: e.target.value }))} />
                </div>
                <div className="formActions">
                  <button className="primaryBtn" type="submit">Save address</button>
                  {addresses.length > 0 && (
                    <button type="button" className="linkBtn" onClick={() => setShowForm(false)}>Cancel</button>
                  )}
                </div>
              </form>
            )}
          </div>

          <div className="checkoutBlock">
            <h3>Payment method</h3>
            <label className={`paymentOption ${paymentMethod === 'COD' ? 'paymentSelected' : ''}`}>
              <input type="radio" name="payment" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} />
              <div>
                <strong>Cash on Delivery</strong>
                <p>Pay in cash when your order arrives.</p>
              </div>
            </label>
            <label className="paymentOption paymentDisabled">
              <input type="radio" name="payment" disabled checked={paymentMethod === 'UPI'} onChange={() => setPaymentMethod('UPI')} />
              <div>
                <strong>UPI <span className="chip amber">Coming soon</span></strong>
                <p>QR / collect-request checkout is on the roadmap.</p>
              </div>
            </label>
          </div>
        </div>

        <aside className="orderSummary">
          <h3>Order summary</h3>
          {items.map((item) => (
            <div className="summaryLine" key={item.book?._id}>
              <span>{item.book?.title} × {item.quantity}</span>
              <span>₹{(item.book?.price || 0) * item.quantity}</span>
            </div>
          ))}
          <div className="summaryRow"><span>Subtotal</span><span>₹{subtotal}</span></div>
          <div className="summaryRow"><span>Delivery</span><span>{delivery === 0 ? 'Free' : `₹${delivery}`}</span></div>
          <div className="summaryRow summaryTotal"><span>Total</span><span>₹{total}</span></div>
          <button className="primaryBtn fullWidth" disabled={placing} onClick={placeOrder}>
            {placing ? 'Placing order…' : 'Place order'}
          </button>
        </aside>
      </div>
    </section>
  );
}
