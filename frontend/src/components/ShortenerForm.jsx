import React from 'react';
import { AlertCircle, RefreshCw, Zap, Check, Copy } from 'lucide-react';

export default function ShortenerForm({
  originalUrl,
  setOriginalUrl,
  error,
  setError,
  isLoading,
  handleShorten,
  shortenedUrl,
  setShortenedUrl,
  qrLoading,
  qrImage,
  qrError,
  setQrError,
  setQrImage,
  isQRMode,
  setIsQRMode,
  qrUrl,
  setQrUrl,
  handleGenerateQR,
  setQrLoading,
  user,
  handleCopy,
  copied,
  setCopied,
  setCurrentView
}) {
  return (
    <div className="app-container">
      <form onSubmit={handleShorten} className="form-group">
        <div className="input-container">
          <input
            type="text"
            className={`input-field ${error ? 'input-error' : ''}`}
            placeholder="Enter long link to condense..."
            value={originalUrl}
            onChange={(e) => {
              setOriginalUrl(e.target.value);
              if (error) setError('');
            }}
            disabled={isLoading}
          />
        </div>
        {error && (
          <div className="error-msg text-shake">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}
        <button type="submit" className="btn-primary glow-button" disabled={isLoading}>
          {isLoading ? (
            <>
              <RefreshCw className="spinner" size={20} />
              <span>Compressing URL...</span>
            </>
          ) : (
            <>
              <Zap size={20} />
              <span>Condense URL</span>
            </>
          )}
        </button>
        {shortenedUrl && (
          <div className="output-card animate-slide-up">
            <div className="output-header-row">
              <span className="output-label">✓ Short URL Created</span>
            </div>
            <div className="output-group">
              <a href={shortenedUrl} target="_blank" rel="noopener noreferrer" className="output-field output-link" title={shortenedUrl}>
                {shortenedUrl}
              </a>
              <button onClick={handleCopy} className={`btn-copy ${copied ? 'copied' : ''}`} title="Copy Link">
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
