import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiCalendar, 
  FiStar, 
  FiBell, 
  FiFileText, 
  FiTrendingUp,
  FiUsers,
  FiAward,
  FiArrowRight
} from 'react-icons/fi';
import confetti from 'canvas-confetti';
import { 
  getTodaysBirthdays, 
  getWorkAnniversaries, 
  achievements, 
  announcements,
  upcomingEvents,
  recognitions
} from '../data/mockData';
import './Dashboard.css';

const Dashboard = ({ currentUser }) => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const todaysBirthdays = getTodaysBirthdays();
  const anniversaries = getWorkAnniversaries();
  const spotlightEmployee = achievements[0];

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    
    // Celebrate birthdays with confetti
    if (todaysBirthdays.length > 0) {
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }, 500);
    }
    
    return () => clearInterval(timer);
  }, [todaysBirthdays.length]);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const formatDate = () => {
    return currentTime.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="dashboard">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <h1 className="welcome-title">
            {getGreeting()}, {currentUser.name}! 👋
          </h1>
          <p className="welcome-subtitle">
            Here's what's happening at Simplify3x today
          </p>
          <p className="welcome-date">{formatDate()}</p>
        </div>
        <div className="welcome-image">
          <div className="welcome-illustration">
            <div className="illustration-circle circle-1"></div>
            <div className="illustration-circle circle-2"></div>
            <div className="illustration-circle circle-3"></div>
          </div>
        </div>
      </div>

      {/* Quick Summary Cards */}
      <div className="summary-grid">
        <div className="summary-card card-birthday" onClick={() => navigate('/celebrations')}>
          <div className="summary-icon">
            <FiCalendar />
          </div>
          <div className="summary-content">
            <h3>{todaysBirthdays.length}</h3>
            <p>Birthday{todaysBirthdays.length !== 1 ? 's' : ''} Today</p>
          </div>
          <div className="summary-arrow">
            <FiArrowRight />
          </div>
        </div>

        <div className="summary-card card-spotlight" onClick={() => navigate('/spotlight')}>
          <div className="summary-icon">
            <FiStar />
          </div>
          <div className="summary-content">
            <h3>Spotlight</h3>
            <p>Employee of the Month</p>
          </div>
          <div className="summary-arrow">
            <FiArrowRight />
          </div>
        </div>

        <div className="summary-card card-announcements" onClick={() => navigate('/announcements')}>
          <div className="summary-icon">
            <FiBell />
          </div>
          <div className="summary-content">
            <h3>{announcements.filter(a => a.isPinned).length}</h3>
            <p>New Announcements</p>
          </div>
          <div className="summary-arrow">
            <FiArrowRight />
          </div>
        </div>

        <div className="summary-card card-recognition" onClick={() => navigate('/recognition')}>
          <div className="summary-icon">
            <FiAward />
          </div>
          <div className="summary-content">
            <h3>{recognitions.length}</h3>
            <p>Recent Recognitions</p>
          </div>
          <div className="summary-arrow">
            <FiArrowRight />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-grid">
        {/* Today's Birthdays */}
        {todaysBirthdays.length > 0 && (
          <div className="dashboard-card birthday-card">
            <div className="card-header">
              <h2>🎉 Today's Birthdays</h2>
              <button className="view-all-btn" onClick={() => navigate('/celebrations')}>
                View All
              </button>
            </div>
            <div className="birthday-list">
              {todaysBirthdays.map(person => (
                <div key={person.id} className="birthday-item">
                  <img src={person.profileImage} alt={person.name} className="birthday-avatar" />
                  <div className="birthday-info">
                    <h4>{person.name}</h4>
                    <p>{person.role}</p>
                  </div>
                  <button className="wish-btn">🎂 Wish</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Employee Spotlight */}
        <div className="dashboard-card spotlight-card">
          <div className="card-header">
            <h2>⭐ Employee Spotlight</h2>
            <button className="view-all-btn" onClick={() => navigate('/spotlight')}>
              View All
            </button>
          </div>
          {spotlightEmployee && (
            <div className="spotlight-content">
              <div className="spotlight-badge">
                <FiStar className="badge-icon" />
                <span>Employee of the Month</span>
              </div>
              <img 
                src={achievements.find(a => a.employeeId === spotlightEmployee.employeeId)?.employeeId 
                  ? `https://i.pravatar.cc/150?img=${spotlightEmployee.employeeId}` 
                  : 'https://i.pravatar.cc/150?img=5'} 
                alt="Spotlight" 
                className="spotlight-image" 
              />
              <h3 className="spotlight-name">{spotlightEmployee.title}</h3>
              <p className="spotlight-description">{spotlightEmployee.description}</p>
              <button className="congratulate-btn" onClick={() => navigate('/spotlight')}>
                <FiAward /> Send Congratulations
              </button>
            </div>
          )}
        </div>

        {/* Latest Announcements */}
        <div className="dashboard-card announcements-card">
          <div className="card-header">
            <h2>📢 Latest Announcements</h2>
            <button className="view-all-btn" onClick={() => navigate('/announcements')}>
              View All
            </button>
          </div>
          <div className="announcements-list">
            {announcements.slice(0, 3).map(announcement => (
              <div key={announcement.id} className="announcement-item">
                <div className="announcement-header">
                  <span className={`category-badge badge-${announcement.category.toLowerCase()}`}>
                    {announcement.category}
                  </span>
                  <span className="announcement-date">{announcement.date}</span>
                </div>
                <h4>{announcement.title}</h4>
                <p>{announcement.description.substring(0, 100)}...</p>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="dashboard-card events-card">
          <div className="card-header">
            <h2>📅 Upcoming Events</h2>
          </div>
          <div className="events-list">
            {upcomingEvents.slice(0, 4).map(event => (
              <div key={event.id} className="event-item">
                <div className="event-date">
                  <span className="event-day">{new Date(event.date).getDate()}</span>
                  <span className="event-month">
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                  </span>
                </div>
                <div className="event-details">
                  <h4>{event.title}</h4>
                  <p>{event.time} • {event.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Recognitions */}
        <div className="dashboard-card recognitions-card">
          <div className="card-header">
            <h2>🏆 Recent Recognitions</h2>
            <button className="view-all-btn" onClick={() => navigate('/recognition')}>
              View All
            </button>
          </div>
          <div className="recognitions-list">
            {recognitions.slice(0, 3).map(recognition => (
              <div key={recognition.id} className="recognition-item">
                <div className="recognition-badge">
                  <FiAward />
                </div>
                <div className="recognition-content">
                  <p className="recognition-text">
                    <strong>{recognition.from}</strong> recognized <strong>{recognition.to}</strong>
                  </p>
                  <span className="recognition-type">{recognition.badge}</span>
                  <p className="recognition-message">{recognition.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Access */}
        <div className="dashboard-card quick-access-card">
          <div className="card-header">
            <h2>⚡ Quick Access</h2>
          </div>
          <div className="quick-access-grid">
            <button className="quick-access-btn" onClick={() => navigate('/policies')}>
              <FiFileText />
              <span>View Policies</span>
            </button>
            <button className="quick-access-btn" onClick={() => navigate('/leave')}>
              <FiCalendar />
              <span>Apply Leave</span>
            </button>
            <button className="quick-access-btn" onClick={() => navigate('/directory')}>
              <FiUsers />
              <span>Find Colleague</span>
            </button>
            <button className="quick-access-btn" onClick={() => navigate('/recognition')}>
              <FiAward />
              <span>Send Kudos</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
