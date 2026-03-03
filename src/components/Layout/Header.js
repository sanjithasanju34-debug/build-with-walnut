import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMenu, FiBell, FiSearch, FiSettings, FiChevronDown, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import './Header.css';

const Header = ({ currentUser, toggleSidebar }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { showSuccess } = useToast();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    logout();
    showSuccess('Logged out successfully');
    navigate('/login');
  };

  const notifications = [
    { id: 1, text: "New policy update available", time: "5 min ago", unread: true },
    { id: 2, text: "Team meeting starts in 30 minutes", time: "25 min ago", unread: true },
    { id: 3, text: "Your leave request was approved", time: "2 hours ago", unread: false }
  ];

  return (
    <header className="app-header">
      <div className="header-left">
        <button className="menu-btn" onClick={toggleSidebar}>
          <FiMenu />
        </button>
        
        <div className="search-container">
          <FiSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Search employees, policies, announcements..." 
            className="search-input"
          />
        </div>
      </div>

      <div className="header-right">
        <div className="notification-container">
          <button 
            className="icon-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <FiBell />
            <span className="notification-badge">2</span>
          </button>

          {showNotifications && (
            <div className="dropdown-menu notifications-dropdown">
              <div className="dropdown-header">
                <h4>Notifications</h4>
                <button className="text-btn">Mark all read</button>
              </div>
              <div className="notifications-list">
                {notifications.map(notif => (
                  <div key={notif.id} className={`notification-item ${notif.unread ? 'unread' : ''}`}>
                    <p>{notif.text}</p>
                    <span className="notification-time">{notif.time}</span>
                  </div>
                ))}
              </div>
              <div className="dropdown-footer">
                <button className="text-btn">View all notifications</button>
              </div>
            </div>
          )}
        </div>

        <button className="icon-btn">
          <FiSettings />
        </button>

        <div className="profile-container">
          <button 
            className="profile-btn"
            onClick={() => setShowProfile(!showProfile)}
          >
            <img 
              src={currentUser.profileImage} 
              alt={currentUser.name}
              className="profile-image"
            />
            <div className="profile-info">
              <span className="profile-name">{currentUser.name}</span>
              <span className="profile-role">{currentUser.role}</span>
            </div>
            <FiChevronDown className="chevron-icon" />
          </button>

          {showProfile && (
            <div className="dropdown-menu profile-dropdown">
              <div className="profile-dropdown-header">
                <img src={currentUser.profileImage} alt={currentUser.name} />
                <div>
                  <h4>{currentUser.name}</h4>
                  <p>{currentUser.role}</p>
                </div>
              </div>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item">My Profile</button>
              <button className="dropdown-item">Settings</button>
              <button className="dropdown-item">Help & Support</button>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item logout" onClick={handleLogout}>
                <FiLogOut /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
