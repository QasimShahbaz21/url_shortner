import React from 'react';
import { Link2, Moon, Sun, LayoutDashboard, User, LogOut, LogIn, UserPlus, Zap } from 'lucide-react';

export default function NavBar({ isLightMode, setIsLightMode, currentView, setCurrentView, isQRMode, setIsQRMode, user, handleLogout }) {
  return (
    <nav className="navbar glass-panel">
      <div className="nav-brand" onClick={() => setCurrentView('home')}>
        <Link2 className="brand-logo" size={24} />
        <span className="brand-text">QShort<span className="accent-dot">.ly</span></span>
      </div>
      <div className="nav-links">
        <button className="nav-btn" onClick={() => setIsLightMode(!isLightMode)} title="Toggle Theme">
          {isLightMode ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <button className={`nav-btn ${currentView === 'home' ? 'active' : ''}`} onClick={() => setCurrentView('home')}>
          <Zap size={16} />
          <span>Shortener</span>
        </button>
        {user ? (
          <>
            <button className={`nav-btn ${currentView === 'dashboard' ? 'active' : ''}`} onClick={() => setCurrentView('dashboard')}>
              <LayoutDashboard size={16} />
              <span>Dashboard</span>
            </button>
            <div className="nav-user-badge">
              <User size={14} />
              <span>{user.email.split('@')[0]}</span>
            </div>
            <button className="nav-btn logout-btn" onClick={handleLogout}>
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </>
        ) : (
          <>
            <button className={`nav-btn ${currentView === 'login' ? 'active' : ''}`} onClick={() => setCurrentView('login')}>
              <LogIn size={16} />
              <span>Login</span>
            </button>
            <button className={`nav-btn signup-accent ${currentView === 'signup' ? 'active' : ''}`} onClick={() => setCurrentView('signup')}>
              <UserPlus size={16} />
              <span>Join Free</span>
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
