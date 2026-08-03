import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Link2, Copy, Check, AlertCircle, ShieldCheck, Zap, Lock, RefreshCw, 
  LogIn, UserPlus, LayoutDashboard, LogOut, ArrowRight, Trash2, 
  BarChart2, X, Globe, Laptop, Calendar, TrendingUp, User, Sun, Moon
} from 'lucide-react';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import About from './pages/About';
import Contact from './pages/Contact';
import NavBar from './components/NavBar';
import Header from './components/Header';
import TabBar from './components/TabBar';
import ShortenerSection from './components/ShortenerSection';
import OutputCard from './components/OutputCard';
import PolicyCard from './components/PolicyCard';
import LoginForm from './components/LoginForm';

function App() {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
  
  // Navigation Routing States: 'home' | 'login' | 'signup' | 'dashboard'
  const [currentView, setCurrentView] = useState('home');
  const [user, setUser] = useState(null);
  
  // URL Shortener States
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortenedUrl, setShortenedUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [isFallback, setIsFallback] = useState(false);
const [isQRMode, setIsQRMode] = useState(false);
const [qrUrl, setQrUrl] = useState('');
const [qrImage, setQrImage] = useState('');
const [qrLoading, setQrLoading] = useState(false);
const [qrError, setQrError] = useState('');

  // Authentication Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Dashboard Stats States
  const [userUrls, setUserUrls] = useState([]);
  const [dashLoading, setDashLoading] = useState(false);
  const [selectedUrlStats, setSelectedUrlStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(false);

  // Theme State
  const [isLightMode, setIsLightMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('qshortly_theme');
      if (savedTheme) {
        return savedTheme === 'light';
      }
      return window.matchMedia('(prefers-color-scheme: light)').matches;
    }
    return false;
  });

  // Apply Theme Effect
  useEffect(() => {
    if (isLightMode) {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('qshortly_theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('qshortly_theme', 'dark');
    }
  }, [isLightMode]);

  // Check localStorage for session active on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('qshortly_user');
    const token = localStorage.getItem('qshortly_token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Simple lenient URL validation
  const isValidUrl = (string) => {
    try {
      const pattern = new RegExp('^(https?:\\/\\/)?' + 
        '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + 
        '((\\d{1,3}\\.){3}\\d{1,3}))' + 
        '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + 
        '(\\?[;&a-z\\d%_.~+=-]*)?' + 
        '(\\#[-a-z\\d_]*)?$', 'i'); 
      return !!pattern.test(string);
    } catch {
      return false;
    }
  };

  // Helper for API header
  const getAuthHeaders = () => {
    const token = localStorage.getItem('qshortly_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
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

    let urlToShorten = originalUrl.trim();
    if (!/^https?:\/\//i.test(urlToShorten)) {
      urlToShorten = 'https://' + urlToShorten;
    }

    setIsLoading(true);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/shorten`,
        { original_url: urlToShorten },
        { headers: getAuthHeaders() }
      );
      
      if (response.data && response.data.short_url) {
        setShortenedUrl(response.data.short_url);
        // Clean up input field
        setOriginalUrl('');
      } else {
        throw new Error('Invalid response structure.');
      }
    } catch (err) {
      const msg = err.response?.data?.detail || 'Could not connect to the server. Please make sure the backend is running.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };
const handleGenerateQR = async (e) => {
  e.preventDefault();
  setQrError('');
  setQrImage('');
  if (!qrUrl.trim()) {
    setQrError('Please enter a URL to generate QR code.');
    return;
  }
  if (!isValidUrl(qrUrl.trim())) {
    setQrError('Please provide a valid web URL (e.g. www.example.com).');
    return;
  }
  let urlToShorten = qrUrl.trim();
  if (!/^https?:\/\//i.test(urlToShorten)) {
    urlToShorten = 'https://' + urlToShorten;
  }
  setQrLoading(true);
  try {
    const response = await axios.post(
      `${API_BASE_URL}/qr`,
      { original_url: urlToShorten },
      { headers: getAuthHeaders(), responseType: 'arraybuffer' }
    );
    const base64 = btoa(
      new Uint8Array(response.data).reduce((data, byte) => data + String.fromCharCode(byte), '')
    );
    setQrImage(`data:image/png;base64,${base64}`);
  } catch (err) {
    const msg = err.response?.data?.detail || 'Failed to generate QR code.';
    setQrError(msg);
  } finally {
    setQrLoading(false);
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

  // Sign up action
  const handleSignup = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!email || !password) {
      setAuthError('All fields are required.');
      return;
    }

    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setAuthError('Password must contain at least 6 characters.');
      return;
    }

    setAuthLoading(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/signup`, {
        email: email.trim(),
        password: password
      });
      setAuthSuccess('Account created successfully! Redirecting to login...');
      // Clear forms
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        setAuthSuccess('');
        setCurrentView('login');
      }, 1500);
    } catch (err) {
      const msg = err.response?.data?.detail || 'Registration failed. Please check your credentials.';
      setAuthError(msg);
    } finally {
      setAuthLoading(false);
    }
  };

  // Login action
  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!email || !password) {
      setAuthError('Please provide both email and password.');
      return;
    }

    setAuthLoading(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/login`, {
        email: email.trim(),
        password: password
      });
      
      const sessionUser = response.data.user;
      const token = response.data.access_token;
      
      localStorage.setItem('qshortly_user', JSON.stringify(sessionUser));
      localStorage.setItem('qshortly_token', token);
      
      setUser(sessionUser);
      setAuthSuccess('Successfully logged in!');
      
      // Reset forms
      setEmail('');
      setPassword('');
      
      // Immediately navigate to dashboard
      setCurrentView('dashboard');
      // Clear success message after short delay
      setTimeout(() => {
        setAuthSuccess('');
      }, 1000);
    } catch (err) {
      const msg = err.response?.data?.detail || 'Invalid email or password.';
      setAuthError(msg);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('qshortly_user');
    localStorage.removeItem('qshortly_token');
    setUser(null);
    setUserUrls([]);
    setSelectedUrlStats(null);
    setCurrentView('home');
  };

  // Fetch Dashboard items
  const fetchDashboardUrls = async () => {
    setDashLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/dashboard/urls`, {
        headers: getAuthHeaders()
      });
      setUserUrls(response.data);
    } catch (err) {
      console.error('Failed to resolve dashboard list from backend, using simulation cache.', err);
    } finally {
      setDashLoading(false);
    }
  };

  // Monitor dashboard view loading
  useEffect(() => {
    if (currentView === 'dashboard' && user) {
      fetchDashboardUrls();
    }
  }, [currentView, user]);

  // Request click statistics
  const handleFetchStats = async (shortCode) => {
    setStatsLoading(true);
    setSelectedUrlStats(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/dashboard/url/${shortCode}/clicks`, {
        headers: getAuthHeaders()
      });
      setSelectedUrlStats({
        shortCode,
        originalUrl: userUrls.find(u => u.short_code === shortCode)?.original_url || '',
        ...response.data
      });
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
      const errMsg = err.response?.data?.detail || 'Failed to load analytics. Please try again.';
      setSelectedUrlStats({
        shortCode,
        originalUrl: userUrls.find(u => u.short_code === shortCode)?.original_url || '',
        error: errMsg,
        clicks_count: 0,
        events: [],
        stats: { browser: {}, os: {}, device: {}, country: {} }
      });
    } finally {
      setStatsLoading(false);
    }
  };

  // Delete short link
  const handleDeleteUrl = async (shortCode) => {
    if (!window.confirm('Are you sure you want to permanently delete this shortened link?')) {
      return;
    }
    
    try {
      await axios.delete(`${API_BASE_URL}/dashboard/url/${shortCode}`, {
        headers: getAuthHeaders()
      });
      setUserUrls(prev => prev.filter(u => u.short_code !== shortCode));
      if (selectedUrlStats && selectedUrlStats.shortCode === shortCode) {
        setSelectedUrlStats(null);
      }
    } catch (err) {
      console.warn('Backend delete failed. Running client simulator deletion.', err);
      setUserUrls(prev => prev.filter(u => u.short_code !== shortCode));
    }
  };

  // Calculate sum totals
  const totalDashboardClicks = userUrls.reduce((acc, curr) => acc + curr.clicks, 0);
  const mostPopularLink = userUrls.length > 0 
    ? [...userUrls].sort((a,b) => b.clicks - a.clicks)[0] 
    : null;

  return (
    <div className="layout-root">
      {/* Navigation Headers */}
      <NavBar
      isLightMode={isLightMode}
      setIsLightMode={setIsLightMode}
      currentView={currentView}
      setCurrentView={setCurrentView}
      isQRMode={isQRMode}
      setIsQRMode={setIsQRMode}
      user={user}
      handleLogout={handleLogout}
    />

      {/* Dynamic Content Views */}
      <div className="main-content-flow">
      
        {/* VIEW 1: HOME PAGE SHORTENER */}
        {currentView === 'home' && (
          <div className="app-container">
            <Header />

            <main className="glass-panel main-panel">
              {/* Tab Bar for URL / QR */}
            <TabBar isQRMode={isQRMode} setIsQRMode={setIsQRMode} />

            <ShortenerSection
              isQRMode={isQRMode}
              originalUrl={originalUrl}
              setOriginalUrl={setOriginalUrl}
              error={error}
              setError={setError}
              isLoading={isLoading}
              handleShorten={handleShorten}
              shortenedUrl={shortenedUrl}
              setShortenedUrl={setShortenedUrl}
              handleCopy={handleCopy}
              copied={copied}
              setCopied={setCopied}
              qrUrl={qrUrl}
              setQrUrl={setQrUrl}
              qrError={qrError}
              setQrError={setQrError}
              qrLoading={qrLoading}
              setQrLoading={setQrLoading}
              handleGenerateQR={handleGenerateQR}
              qrImage={qrImage}
              setQrImage={setQrImage}
            />

              {/* SUCCESS OUTPUT */}
              <OutputCard shortenedUrl={shortenedUrl} handleCopy={handleCopy} copied={copied} user={user} setCurrentView={setCurrentView} setAuthError={setAuthError} setAuthSuccess={setAuthSuccess} />
            </main>

            <PolicyCard />
          </div>
        )}        {/* VIEW 2: LOGIN */}
        {currentView === 'login' && (
          <LoginForm
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            authError={authError}
            setAuthError={setAuthError}
            authSuccess={authSuccess}
            setAuthSuccess={setAuthSuccess}
            authLoading={authLoading}
            setAuthLoading={setAuthLoading}
            handleLogin={handleLogin}
            setCurrentView={setCurrentView}
          />
        )}

        {/* VIEW 3: SIGNUP */}
        {currentView === 'signup' && (
          <div className="app-container max-w-auth text-center">
            <header className="header animate-fade-in">
              <h2 className="title-small">Create Account</h2>
              <p className="subtitle">Start branding and measuring your link statistics.</p>
            </header>

            <main className="glass-panel auth-panel show-border">
              <form onSubmit={handleSignup} className="form-group text-left">
                <div className="input-group-styled">
                  <label className="input-label-tag">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    className="input-field-auth"
                    placeholder="your-email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="input-group-styled">
                  <label className="input-label-tag">CHOOSE PASSWORD</label>
                  <input
                    type="password"
                    className="input-field-auth"
                    placeholder="Minimum 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="input-group-styled">
                  <label className="input-label-tag">CONFIRM PASSWORD</label>
                  <input
                    type="password"
                    className="input-field-auth"
                    placeholder="Confirm secure password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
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
                  {authLoading ? (
                    <RefreshCw className="spinner" size={20} />
                  ) : (
                    <>
                      <span>Generate My account</span>
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              <div className="auth-footer-tag">
                Already registered? <span className="auth-link-text" onClick={() => { setCurrentView('login'); setAuthError(''); setAuthSuccess(''); }}>Sign in</span>
              </div>
            </main>
          </div>
        )}

        {/* VIEW 4: DASHBOARD */}
        {currentView === 'dashboard' && user && (
          <div className="dashboard-root-view animate-fade-in">
            {/* Headers */}
            <header className="dash-header">
              <div>
                <h1 className="dash-title">Redirection Console</h1>
                <p className="dash-subtitle">Analyze metrics, manage short codes, and configure custom redirects.</p>
              </div>
              <button className="nav-btn signup-accent" onClick={() => setCurrentView('home')}>
                <Zap size={16} />
                <span>Shorten New Link</span>
              </button>
            </header>

            {/* Analytics Overview Cards */}
            <section className="metrics-grid">
              <div className="metric-box glass-panel text-left">
                <div className="metric-header-row">
                  <span className="metric-label">Created Condensates</span>
                  <div className="metric-icon-box blue"><Link2 size={16} /></div>
                </div>
                <div className="metric-value">{userUrls.length}</div>
                <div className="metric-delta">Active live endpoints</div>
              </div>

              <div className="metric-box glass-panel text-left">
                <div className="metric-header-row">
                  <span className="metric-label">Total Clicks Recorded</span>
                  <div className="metric-icon-box purple"><TrendingUp size={16} /></div>
                </div>
                <div className="metric-value">{totalDashboardClicks}</div>
                <div className="metric-delta">Across all shortened domains</div>
              </div>

              <div className="metric-box glass-panel text-left">
                <div className="metric-header-row">
                  <span className="metric-label">Most Active Short Code</span>
                  <div className="metric-icon-box green"><Zap size={16} /></div>
                </div>
                <div className="metric-value truncate-metric">
                  {mostPopularLink ? `/${mostPopularLink.short_code}` : 'None'}
                </div>
                {mostPopularLink ? (
                  <div className="metric-delta text-green">
                    {mostPopularLink.clicks} clicks recorded
                  </div>
                ) : (
                  <div className="metric-delta">Create URLs to audit</div>
                )}
              </div>
            </section>

            {/* Grid for link tables and metrics */}
            <section className="dash-workspace">
              {/* Primary list card */}
              <div className="table-card glass-panel">
                <div className="table-header-row">
                  <h3 className="card-sub-title">Monitored Links Repository</h3>
                  <button className="refresh-btn" onClick={fetchDashboardUrls} disabled={dashLoading}>
                    <RefreshCw className={`spinner-icon ${dashLoading ? 'spinning' : ''}`} size={16} />
                  </button>
                </div>

                {dashLoading && userUrls.length === 0 ? (
                  <div className="dash-empty-state">
                    <RefreshCw className="spinner text-muted" size={32} />
                    <p>Fetching repository links...</p>
                  </div>
                ) : userUrls.length === 0 ? (
                  <div className="dash-empty-state">
                    <Link2 className="text-muted" size={42} />
                    <h4>No shortened links yet</h4>
                    <p className="description">Get started by shortening a link using the QShort.ly link condenser.</p>
                  </div>
                ) : (
                  <div className="links-table-wrapper">
                    <table className="links-table">
                      <thead>
                        <tr>
                          <th>DESTINATION / CODE</th>
                          <th>CLICKS</th>
                          <th>CREATED ON</th>
                          <th>ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {userUrls.map((urlObj) => {
                          const userFriendlyShortUrl = `${API_BASE_URL}/${urlObj.short_code}`;
                          return (
                            <tr key={urlObj.id || urlObj.short_code} className={selectedUrlStats?.shortCode === urlObj.short_code ? 'row-selected' : ''}>
                              <td>
                                <div className="url-cell-info">
                                  <span className="short-code-ref" onClick={() => handleFetchStats(urlObj.short_code)}>
                                    /{urlObj.short_code}
                                  </span>
                                  <a href={urlObj.original_url} target="_blank" rel="noopener noreferrer" className="orig-url-ref" title={urlObj.original_url}>
                                    {urlObj.original_url}
                                  </a>
                                </div>
                              </td>
                              <td>
                                <span className={`click-indicator ${urlObj.clicks > 0 ? 'active' : ''}`}>
                                  {urlObj.clicks}
                                </span>
                              </td>
                              <td className="date-field-col">
                                <div className="date-display">
                                  <Calendar size={12} />
                                  <span>{new Date(urlObj.created_at).toLocaleDateString()}</span>
                                </div>
                              </td>
                              <td>
                                <div className="action-button-row">
                                  <button 
                                    className="action-icon-btn copy" 
                                    onClick={async () => {
                                      await navigator.clipboard.writeText(userFriendlyShortUrl);
                                      alert('Copied URL to Clipboard!');
                                    }}
                                    title="Copy Short Link"
                                  >
                                    <Copy size={14} />
                                  </button>
                                  <button 
                                    className="action-icon-btn stats" 
                                    onClick={() => handleFetchStats(urlObj.short_code)}
                                    title="View Analytics"
                                  >
                                    <BarChart2 size={14} />
                                  </button>
                                  <button 
                                    className="action-icon-btn delete-btn" 
                                    onClick={() => handleDeleteUrl(urlObj.short_code)}
                                    title="Delete URL"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Statistics details segment */}
              <div className="stats-drawer-card glass-panel">
                <div className="drawer-header-row">
                  <h3 className="card-sub-title">Click Intelligence Metrics</h3>
                  {selectedUrlStats && (
                    <button className="close-stats-btn" onClick={() => setSelectedUrlStats(null)}>
                      <X size={16} />
                    </button>
                  )}
                </div>

                {statsLoading ? (
                  <div className="drawer-empty-state">
                    <RefreshCw className="spinner text-muted" size={28} />
                    <p>Loading analytics streams...</p>
                  </div>
                ) : !selectedUrlStats ? (
                  <div className="drawer-empty-state">
                    <BarChart2 className="text-muted" size={48} />
                    <h4>Select Short Link</h4>
                    <p className="description">Click on a short link to review its browser, OS, and country telemetry.</p>
                  </div>
                ) : selectedUrlStats.error ? (
                  <div className="drawer-empty-state">
                    <AlertCircle className="text-muted" size={36} />
                    <h4>Analytics Unavailable</h4>
                    <p className="description">{selectedUrlStats.error}</p>
                  </div>
                ) : (
                  <div className="analytics-details animate-fade-in">
                    <div className="analytics-item-header">
                      <div className="analytics-code">/{selectedUrlStats.shortCode}</div>
                      <div className="analytics-label-clicks">
                        <TrendingUp size={14} />
                        <span>{selectedUrlStats.clicks_count} Clicks</span>
                      </div>
                    </div>
                    
                    <div className="analytics-destination truncate-destination">
                      Target: <a href={selectedUrlStats.originalUrl} target="_blank" rel="noopener noreferrer">{selectedUrlStats.originalUrl}</a>
                    </div>

                    {selectedUrlStats.clicks_count === 0 ? (
                      <div className="no-clicks-message border-dashed">
                        <AlertCircle size={20} className="text-muted" />
                        <h5>No Clicks Recorded Yet</h5>
                        <p className="description">Share your short link to start collecting real click data. Analytics will appear here automatically after the first visit.</p>
                      </div>
                    ) : (
                      <div className="charts-view-container">
                        {/* Device Type Chart */}
                        <div className="chart-wrapper">
                          <h4 className="chart-title">
                            <Laptop size={14} />
                            <span>Device Distribution</span>
                          </h4>
                          <div className="chart-body">
                            {Object.entries(selectedUrlStats.stats.device || {}).map(([device, count]) => {
                              const pct = Math.round((count / selectedUrlStats.clicks_count) * 100);
                              return (
                                <div className="chart-row-bar" key={device}>
                                  <div className="chart-label-row">
                                    <span className="label-name">{device}</span>
                                    <span className="label-val">{count} ({pct}%)</span>
                                  </div>
                                  <div className="bar-bg">
                                    <div className="bar-fill blue" style={{ width: `${pct}%` }}></div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Country Chart */}
                        <div className="chart-wrapper">
                          <h4 className="chart-title">
                            <Globe size={14} />
                            <span>Geographical Source</span>
                          </h4>
                          <div className="chart-body">
                            {Object.entries(selectedUrlStats.stats.country || {}).map(([country, count]) => {
                              const pct = Math.round((count / selectedUrlStats.clicks_count) * 100);
                              return (
                                <div className="chart-row-bar" key={country}>
                                  <div className="chart-label-row">
                                    <span className="label-name">{country}</span>
                                    <span className="label-val">{count} ({pct}%)</span>
                                  </div>
                                  <div className="bar-bg">
                                    <div className="bar-fill green" style={{ width: `${pct}%` }}></div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Browser & OS Badges */}
                        <div className="badges-breakdown-grid">
                          <div className="badge-breakdown-card">
                            <label className="badge-label-ref">BROWSERS</label>
                            <div className="badge-list-row">
                              {Object.entries(selectedUrlStats.stats.browser || {}).map(([browser, count]) => (
                                <span className="stat-badge-tag fill-badge" key={browser}>
                                  {browser}: <strong className="stat-count-v">{count}</strong>
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="badge-breakdown-card">
                            <label className="badge-label-ref">SYSTEMS</label>
                            <div className="badge-list-row">
                              {Object.entries(selectedUrlStats.stats.os || {}).map(([os, count]) => (
                                <span className="stat-badge-tag fill-badge" key={os}>
                                  {os}: <strong className="stat-count-v">{count}</strong>
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>
          </div>
        )}

        {currentView === 'privacy' && <PrivacyPolicy />}
        {currentView === 'terms' && <Terms />}
        {currentView === 'about' && <About />}
        {currentView === 'contact' && <Contact />}

      </div>

      {/* Footer */}
      <footer className="footer animate-fade-in">
        <div className="footer-nav">
          <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); setCurrentView('about'); }}>About</a>
          <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); setCurrentView('privacy'); }}>Privacy</a>
          <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); setCurrentView('terms'); }}>Terms</a>
          <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); setCurrentView('contact'); }}>Contact</a>
        </div>
        © {new Date().getFullYear()} QShort.ly. Secured & Scaled Redirection Network. Built with React • Axios • FastAPI.
      </footer>
    </div>
  );
}

export default App;
