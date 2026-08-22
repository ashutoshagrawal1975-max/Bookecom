import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../api.js';

export default function VerifyEmail() {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState(location.state?.email || '');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.verifyEmail({ email, otp });
      setMessage('Email verified! You can sign in now.');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="authPage">
      <div className="authCard">
        <p className="eyebrow">One last step</p>
        <h2>Verify your email</h2>
        <p className="mutedText">Enter the 6-digit code we emailed to you.</p>
        <form onSubmit={handleSubmit} className="authForm">
          <label>
            Email
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Verification code
            <input required value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="Enter OTP" />
          </label>
          {error && <p className="formMessage errorText">{error}</p>}
          {message && <p className="formMessage">{message}</p>}
          <button className="primaryBtn fullWidth" disabled={submitting} type="submit">
            {submitting ? 'Verifying…' : 'Verify email'}
          </button>
        </form>
        <div className="authLinks">
          <span>Already verified? <Link to="/login">Sign in</Link></span>
        </div>
      </div>
    </section>
  );
}
