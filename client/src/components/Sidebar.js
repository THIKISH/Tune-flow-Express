import React from 'react';
import { Home, Heart, LogOut, User } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ user, onLogout, onSelectPage, currentPage }) => {
  return (
    <div className="sidebar">
      {/* Profile Section */}
      {user && (
        <div className="sidebar-profile">
          <div className="profile-avatar">
            <User size={24} />
          </div>
          <div className="profile-info">
            <p className="profile-username">{user?.username}</p>
            <p className="profile-email">{user?.email}</p>
          </div>
        </div>
      )}
      
      <div className="sidebar-header">
        <h2>TuneFlow</h2>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          <li>
            <button type="button" className={`nav-item${currentPage === 'home' ? ' active' : ''}`} onClick={() => onSelectPage('home')}>
              <Home size={20} />
              <span>Home</span>
            </button>
          </li>
          <li>
            <button type="button" className={`nav-item${currentPage === 'liked' ? ' active' : ''}`} onClick={() => onSelectPage('liked')}>
              <Heart size={20} />
              <span>Liked Songs</span>
            </button>
          </li>
        </ul>
      </nav>
      
      <div className="sidebar-footer">
        {/* Show login if user is not authenticated, otherwise show logout */}
        {user ? (
          <button className="logout-btn" onClick={onLogout} style={{marginRight: '10px'}}>
            <LogOut size={16} />
            Logout
          </button>
        ) : (
          <button
            className="login-btn"
            style={{marginRight: '10px', background: '#1db954', color: '#fff', border: 'none', borderRadius: '20px', padding: '8px 16px', fontWeight: 'bold', cursor: 'pointer'}}
            onClick={() => window.location.href = '/login'}
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
};

export default Sidebar; 