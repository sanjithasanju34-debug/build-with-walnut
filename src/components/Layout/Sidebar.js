import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiStar, 
  FiCalendar, 
  FiBell, 
  FiFileText, 
  FiUsers, 
  FiAward,
  FiMessageCircle,
  FiClock,
  FiX
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar, currentUser }) => {
  const { hasRole } = useAuth();
  
  const allNavItems = [
    { path: '/', icon: <FiHome />, label: 'Dashboard', badge: null, roles: ['admin', 'hr', 'employee'] },
    { path: '/spotlight', icon: <FiStar />, label: 'Employee Spotlight', badge: null, roles: ['admin', 'hr', 'employee'] },
    { path: '/celebrations', icon: <FiCalendar />, label: 'Celebrations', badge: null, roles: ['admin', 'hr', 'employee'] },
    { path: '/announcements', icon: <FiBell />, label: 'Announcements', badge: null, roles: ['admin', 'hr', 'employee'] },
    { path: '/policies', icon: <FiFileText />, label: 'Policy Hub', badge: null, roles: ['admin', 'hr', 'employee'] },
    { path: '/directory', icon: <FiUsers />, label: 'Employee Directory', badge: null, roles: ['admin', 'hr', 'employee'] },
    { path: '/recognition', icon: <FiAward />, label: 'Recognition Wall', badge: null, roles: ['admin', 'hr', 'employee'] },
    { path: '/feedback', icon: <FiMessageCircle />, label: 'Feedback', badge: null, roles: ['admin', 'hr', 'employee'] },
    { path: '/leave', icon: <FiClock />, label: 'Leave Tracker', badge: null, roles: ['admin', 'hr', 'employee'] }
  ];

  // Filter nav items based on user role
  const navItems = allNavItems.filter(item => hasRole(item.roles));

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}
      
      <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-icon">S3X</div>
            <div className="brand-text">
              <h2>Simplify3x</h2>
              <p>HR Portal</p>
            </div>
          </div>
          <button className="close-btn mobile-only" onClick={toggleSidebar}>
            <FiX />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => window.innerWidth <= 1024 && toggleSidebar()}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {item.badge && (
                <span className="nav-badge">{item.badge}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="help-card">
            <FiMessageCircle className="help-icon" />
            <h4>Need Help?</h4>
            <p>Contact HR support for assistance</p>
            <button className="help-btn">Get Support</button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
