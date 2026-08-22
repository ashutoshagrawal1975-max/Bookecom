import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

export function Loader({ label = 'Loading' }) {
  return (
    <div className="loaderWrap">
      <div className="spinner" />
      <span>{label}…</span>
    </div>
  );
}

export function EmptyState({ title, message, actionTo, actionLabel }) {
  return (
    <div className="emptyState">
      <h3>{title}</h3>
      <p>{message}</p>
      {actionTo && (
        <a className="primaryBtn" href={actionTo}>
          {actionLabel}
        </a>
      )}
    </div>
  );
}

export function ErrorBanner({ message }) {
  if (!message) return null;
  return <div className="errorBanner">{message}</div>;
}

export function ProtectedRoute({ children }) {
  const { isAuthenticated, ready } = useAuth();
  const location = useLocation();
  if (!ready) return <Loader label="Checking your session" />;
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return children;
}

export function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return <div className="toast">{toast}</div>;
}
