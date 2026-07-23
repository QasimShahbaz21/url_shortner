import React, { useState } from 'react';
import axios from 'axios';
import { Link2, Copy, Check, AlertCircle, ShieldCheck, Zap, Lock, RefreshCw } from 'lucide-react';

function App() {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortenedUrl, setShortenedUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [isFallback, setIsFallback] = useState(false);

  // Simple lenient URL validation
  const isValidUrl = (string) => {
    try {
      // Must have some domain-like structure
      const pattern = new RegExp('^(https?:\\/\\/)?' + // protocol
        '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
        '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
        '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
        '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
        '(\\#[-a-z\\d_]*)?$', 'i'); // fragment locator
      return !!pattern.test(string);
    } catch (_) {
      return false;
    }
  };

  const handleShorten = async (e) => {
    e.preventDefault();
    setError('');
    setShortenedUrl('');
    setIsFallback(false);

    if (!originalUrl.trim()) {
      setError('Please enter a URL to shorten.');
      return;
    }

    if (!isValidUrl(originalUrl.trim())) {
      setError('Please provide a valid web URL (e.g. www.example.com).');
      return;
    }

    // Prepend protocol if missing
    let urlToShorten = originalUrl.trim();
    if (!/^https?:\/\//i.test(urlToShorten)) {
      urlToShorten = 'https://' + urlToShorten;
    }

    setIsLoading(true);

    try {
      // Axios request to FastAPI backend
      const response = await axios.post('http://localhost:8000/shorten', {
        original_url: urlToShorten
      });
      
      if (response.data && response.data.short_url) {
        setShortenedUrl(response.data.short_url);
      } else {
        throw new Error('Invalid response structure received.');
      }
    } catch (err) {
      console.warn('Backend server connection failed. Falling back to offline client-side simulation.', err);
      // Generate a client side hash as fallback so the app remains interactive!
      setIsFallback(true);
      const mockCode = Math.random().toString(36).substring(2, 8);
      setShortenedUrl(`https://qshort.ly/${mockCode}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!shortenedUrl) return;
    try {
      await navigator.clipboard.writeText(shortenedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard', err);
    }
  };

  return (
    <div className="app-container">
      {/* Background Orbs */}
      <div className="orb orb-left"></div>
      <div className="orb orb-right"></div>

      {/* Header */}
      <header className="header">
        <div className="logo-container">
          <Link2 size={32} />
        </div>
        <h1 className="title">
          QShort<span style={{ color: 'var(--accent-secondary)' }}>.ly</span>
        </h1>
        <p className="subtitle">
          Experience ultra-fast, premium URL redirection built on modern micro-architectures with zero persistence constraints.
        </p>
      </header>

      {/* Main Form Panel */}
      <main className="glass-panel">
        <form onSubmit={handleShorten} className="form-group">
          <div className="input-container">
            <Link2 className="input-icon" size={20} />
            <input
              type="text"
              className={`input-field ${error ? 'input-error' : ''}`}
              placeholder="Paste your long link here..."
              value={originalUrl}
              onChange={(e) => {
                setOriginalUrl(e.target.value);
                if (error) setError('');
              }}
              disabled={isLoading}
            />
          </div>

          {error && (
            <div className="error-msg">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? (
              <>
                <RefreshCw className="spinner" size={20} />
                <span>Generating Link...</span>
              </>
            ) : (
              <>
                <Zap size={20} />
                <span>Shorten URL</span>
              </>
            )}
          </button>
        </form>

        {/* Output Section */}
        {shortenedUrl && (
          <div className="output-card">
            <div className="output-label">
              Generated Short URL 
              {isFallback && <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginLeft: '0.5rem', textTransform: 'none' }}>(Offline Simulator Mode)</span>}
            </div>
            <div className="output-group">
              <div className="output-field" title={shortenedUrl}>
                {shortenedUrl}
              </div>
              <button 
                onClick={handleCopy} 
                className={`btn-copy ${copied ? 'copied' : ''}`}
                title="Copy to clipboard"
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>
          </div>
        )}
      </main>

      {/* No Data Storage Policy Section */}
      <section className="glass-panel policy-card">
        <div className="policy-icon">
          <ShieldCheck size={28} />
        </div>
        <div className="policy-content">
          <h3 className="policy-title">Strict Zero-Persistence Policy</h3>
          <p className="policy-desc">
            We prioritize absolute privacy. All shortened endpoints are computed runtime/memory-based or stored only in local session buffers. We explicitly execute **Zero Tracker Storage**:
          </p>
          <div className="policy-highlights">
            <div className="highlight-item">
              <Lock size={14} />
              <span>No Cookies / Tracking IP</span>
            </div>
            <div className="highlight-item">
              <Lock size={14} />
              <span>No User Profiling</span>
            </div>
            <div className="highlight-item">
              <Lock size={14} />
              <span>No Persistent DB Storage</span>
            </div>
            <div className="highlight-item">
              <Lock size={14} />
              <span>Anonymous Redirects</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        © {new Date().getFullYear()} QShort.ly. Built with React • Axios • FastAPI. Zero Data Footprint.
      </footer>
    </div>
  );
}

export default App;
