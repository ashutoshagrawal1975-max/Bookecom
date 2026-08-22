import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState('request');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function requestOtp(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.forgotPassword({ email });
      setStep('reset');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function resetPassword(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.resetPassword({ email, otp, password });
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="authPage">
      <div className="authCard">
        <p className="eyebrow">Account recovery</p>
        <h2>{step === 'request' ? 'Reset your password' : 'Enter new password'}</h2>

        {step === 'request' ? (
          <form onSubmit={requestOtp} className="authForm">
            <label>
              Email
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            {error && <p className="formMessage errorText">{error}</p>}
            <button className="primaryBtn fullWidth" disabled={submitting} type="submit">
              {submitting ? 'Sending code…' : 'Send reset code'}
            </button>
          </form>
        ) : (
          <form onSubmit={resetPassword} className="authForm">
            <label>
              Verification code
              <input required value={otp} onChange={(e) => setOtp(e.target.value)} />
            </label>
            <label>
              New password
              <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
            </label>
            {error && <p className="formMessage errorText">{error}</p>}
            <button className="primaryBtn fullWidth" disabled={submitting} type="submit">
              {submitting ? 'Updating…' : 'Update password'}
            </button>
          </form>
        )}

        <div className="authLinks">
          <span>Remembered it? <Link to="/login">Sign in</Link></span>
        </div>
      </div>
    </section>
  );
}
