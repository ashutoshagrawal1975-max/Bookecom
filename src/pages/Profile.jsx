import React, { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Loader, ErrorBanner } from '../components/Common.jsx';

const emptyAddress = { fullName: '', mobile: '', address: '', city: '', state: '', pincode: '', country: 'India' };

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [profileForm, setProfileForm] = useState({ name: '', phone: '', address: '' });
  const [profileMsg, setProfileMsg] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  const [addresses, setAddresses] = useState([]);
  const [addressForm, setAddressForm] = useState(emptyAddress);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    Promise.all([api.getProfile(), api.getAddresses()])
      .then(([profileRes, addressRes]) => {
        if (!alive) return;
        const u = profileRes.user;
        setProfileForm({ name: u.name || '', phone: u.phone || '', address: u.address || '' });
        setAddresses(addressRes.addresses || []);
      })
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  async function saveProfile(e) {
    e.preventDefault();
    setProfileMsg('');
    setSavingProfile(true);
    try {
      const res = await api.updateProfile(profileForm);
      updateUser(res.user);
      setProfileMsg('Profile updated.');
    } catch (err) {
      setProfileMsg(err.message);
    } finally {
      setSavingProfile(false);
    }
  }

  async function addAddress(e) {
    e.preventDefault();
    setError('');
    try {
      const res = await api.addAddress(addressForm);
      setAddresses((prev) => [...prev, res.address]);
      setAddressForm(emptyAddress);
      setShowAddressForm(false);
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeAddress(id) {
    try {
      await api.deleteAddress(id);
      setAddresses((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <Loader label="Loading your profile" />;

  return (
    <section className="profilePage">
      <div className="sectionHead">
        <div>
          <p className="eyebrow">Account</p>
          <h2>Hi {user?.name || 'there'}</h2>
        </div>
      </div>

      <ErrorBanner message={error} />

      <div className="profileGrid">
        <div className="checkoutBlock">
          <h3>Profile details</h3>
          <form className="authForm" onSubmit={saveProfile}>
            <label>
              Full name
              <input value={profileForm.name} onChange={(e) => setProfileForm((f) => ({ ...f, name: e.target.value }))} />
            </label>
            <label>
              Email
              <input value={user?.email || ''} disabled />
            </label>
            <label>
              Phone
              <input value={profileForm.phone} onChange={(e) => setProfileForm((f) => ({ ...f, phone: e.target.value }))} />
            </label>
            <label>
              Address note
              <input value={profileForm.address} onChange={(e) => setProfileForm((f) => ({ ...f, address: e.target.value }))} />
            </label>
            {profileMsg && <p className="formMessage">{profileMsg}</p>}
            <button className="primaryBtn" disabled={savingProfile} type="submit">
              {savingProfile ? 'Saving…' : 'Save changes'}
            </button>
          </form>
        </div>

        <div className="checkoutBlock">
          <h3>Saved addresses</h3>
          <div className="addressList">
            {addresses.map((a) => (
              <div key={a._id} className="addressOption">
                <div>
                  <strong>{a.fullName}</strong>
                  <p>{a.address}, {a.city}, {a.state} - {a.pincode}</p>
                  <p>{a.mobile}</p>
                </div>
                <button className="linkBtn removeBtn" onClick={() => removeAddress(a._id)}>Remove</button>
              </div>
            ))}
            {addresses.length === 0 && <p className="mutedText">No saved addresses yet.</p>}
          </div>

          {!showAddressForm && (
            <button className="secondaryBtn" onClick={() => setShowAddressForm(true)}>+ Add new address</button>
          )}

          {showAddressForm && (
            <form className="addressForm" onSubmit={addAddress}>
              <div className="formRow">
                <input placeholder="Full name" required value={addressForm.fullName} onChange={(e) => setAddressForm((f) => ({ ...f, fullName: e.target.value }))} />
                <input placeholder="Mobile number" required value={addressForm.mobile} onChange={(e) => setAddressForm((f) => ({ ...f, mobile: e.target.value }))} />
              </div>
              <input placeholder="Address" required value={addressForm.address} onChange={(e) => setAddressForm((f) => ({ ...f, address: e.target.value }))} />
              <div className="formRow">
                <input placeholder="City" required value={addressForm.city} onChange={(e) => setAddressForm((f) => ({ ...f, city: e.target.value }))} />
                <input placeholder="State" required value={addressForm.state} onChange={(e) => setAddressForm((f) => ({ ...f, state: e.target.value }))} />
                <input placeholder="Pincode" required value={addressForm.pincode} onChange={(e) => setAddressForm((f) => ({ ...f, pincode: e.target.value }))} />
              </div>
              <div className="formActions">
                <button className="primaryBtn" type="submit">Save address</button>
                <button type="button" className="linkBtn" onClick={() => setShowAddressForm(false)}>Cancel</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
