import React from 'react';
import { Check, Copy, LayoutDashboard, ArrowRight, Lock } from 'lucide-react';

export default function OutputCard({
  shortenedUrl,
  handleCopy,
  copied,
  user,
  setCurrentView,
  setAuthError,
  setAuthSuccess
}) {
  return (
    shortenedUrl && (
      <div className="output-card animate-slide-up">
        <div className="output-header-row">
          <span className="output-label">✓ Short URL Created</span>
        </div>
        <div className="output-group">
          <a
            href={shortenedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="output-field output-link"
            title={shortenedUrl}
          >
            {shortenedUrl}
          </a>
          <button
            onClick={handleCopy}
            className={`btn-copy ${copied ? 'copied' : ''}`}
            title="Copy Link"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
        </div>
        {user ? (
          <div className="output-actions-row">
            <div className="output-hint">Link saved to your account.</div>
            <button
              className="btn-go-dashboard"
              onClick={() => setCurrentView('dashboard')}
            >
              <LayoutDashboard size={15} />
              <span>Go to Dashboard</span>
              <ArrowRight size={14} />
            </button>
          </div>
        ) : (
          <div className="output-hint-login">
            <Lock size={13} />
            <span>
              <span className="accent-link" onClick={() => { setCurrentView('login'); setAuthError(''); setAuthSuccess(''); }}>Log in</span> or 
              <span className="accent-link" onClick={() => { setCurrentView('signup'); setAuthError(''); setAuthSuccess(''); }}>Sign up free</span> to track clicks & analytics on this link.
            </span>
          </div>
        )}
      </div>
    )
  );
}
