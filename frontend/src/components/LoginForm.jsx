import React from 'react';
import { AlertCircle, RefreshCw, LogIn, Check } from 'lucide-react';

export default function LoginForm({
  email,
  setEmail,
  password,
  setPassword,
  authError,
  setAuthError,
  authSuccess,
  setAuthSuccess,
  authLoading,
  setAuthLoading,
  handleLogin,
  setCurrentView,
}) {
  return (
    <div className="app-container max-w-auth text-center">
      <header className="header animate-fade-in">
        <h2 className="title-small">Welcome Back</h2>
        <p className="subtitle">Sign in to review click analytics and manage active links.</p>
      </header>
      <main className="glass-panel auth-panel show-border">
        <form onSubmit={handleLogin} className="form-group text-left">
          <div className="input-group-styled">
            <label className="input-label-tag">EMAIL ADDRESS</label>
            <input
              type="email"
              className="input-field-auth"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group-styled">
            <label className="input-label-tag">PASSWORD</label>
            <input
              type="password"
              className="input-field-auth"
              placeholder="Enter account password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {authError && (
            <div className="error-msg-auth animate-fade-in">
              <AlertCircle size={16} />
              <span>{authError}</span>
            </div>
          )}
          {authSuccess && (
            <div className="success-msg-auth animate-fade-in">
              <Check size={16} />
              <span>{authSuccess}</span>
            </div>
          )}
          <button type="submit" className="btn-primary glow-button text-bold" disabled={authLoading}>
            {authLoading ? <RefreshCw className="spinner" size={20} /> : <>Login</>}
          </button>
        </form>
        <div className="auth-footer-tag">
          Don't have an account? <span className="auth-link-text" onClick={() => { setCurrentView('signup'); setAuthError(''); setAuthSuccess(''); }}>Register for free</span>
        </div>
      </main>
    </div>
  );
}
