import React, { useEffect } from 'react';
import { FiCalendar, FiGift } from 'react-icons/fi';
import confetti from 'canvas-confetti';
import { getTodaysBirthdays, getWorkAnniversaries, getUpcomingCelebrations } from '../data/mockData';
import './Celebrations.css';

const Celebrations = () => {
  const todaysBirthdays = getTodaysBirthdays();
  const anniversaries = getWorkAnniversaries();
  const upcomingCelebrations = getUpcomingCelebrations();

  useEffect(() => {
    if (todaysBirthdays.length > 0) {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 }
      });
    }
  }, [todaysBirthdays.length]);

  return (
    <div className="celebrations-page">
      <div className="page-header">
        <h1><FiCalendar /> Celebrations</h1>
        <p>Celebrating our amazing team members</p>
      </div>

      {/* Today's Birthdays */}
      {todaysBirthdays.length > 0 && (
        <div className="celebration-section">
          <h2 className="section-title">🎂 Today's Birthdays</h2>
          <div className="birthdays-grid">
            {todaysBirthdays.map(person => (
              <div key={person.id} className="birthday-celebration-card">
                <div className="birthday-confetti">🎉</div>
                <img src={person.profileImage} alt={person.name} className="celebration-avatar" />
                <h3>{person.name}</h3>
                <p className="celebration-role">{person.role}</p>
                <p className="celebration-dept">{person.department}</p>
                <button className="celebration-btn birthday-btn">
                  🎂 Send Birthday Wishes
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Work Anniversaries */}
      {anniversaries.length > 0 && (
        <div className="celebration-section">
          <h2 className="section-title">🎉 Work Anniversaries</h2>
          <div className="anniversaries-grid">
            {anniversaries.map(person => (
              <div key={person.id} className="anniversary-card">
                <div className="anniversary-badge">{person.years} {person.years === 1 ? 'Year' : 'Years'}</div>
                <img src={person.profileImage} alt={person.name} className="celebration-avatar" />
                <h3>{person.name}</h3>
                <p className="celebration-role">{person.role}</p>
                <p className="anniversary-text">Joined on {person.joinDate}</p>
                <button className="celebration-btn anniversary-btn">
                  🎊 Congratulate
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Celebrations */}
      <div className="celebration-section">
        <h2 className="section-title"><FiGift /> Upcoming Celebrations (Next 30 Days)</h2>
        <div className="upcoming-list">
          {upcomingCelebrations.map((celebration, index) => (
            <div key={index} className="upcoming-item">
              <div className="upcoming-date">
                <span className="date-day">{new Date(celebration.date).getDate()}</span>
                <span className="date-month">
                  {new Date(celebration.date).toLocaleDateString('en-US', { month: 'short' })}
                </span>
              </div>
              
              <img 
                src={celebration.employee.profileImage} 
                alt={celebration.employee.name}
                className="upcoming-avatar"
              />
              
              <div className="upcoming-info">
                <h4>{celebration.employee.name}</h4>
                <p>{celebration.employee.role}</p>
              </div>
              
              <div className="upcoming-type">
                {celebration.type === 'birthday' ? (
                  <span className="type-badge birthday-badge">🎂 Birthday</span>
                ) : (
                  <span className="type-badge anniversary-badge">
                    🎉 {celebration.years} {celebration.years === 1 ? 'Year' : 'Years'} Anniversary
                  </span>
                )}
              </div>
              
              <div className="upcoming-days">
                {celebration.daysUntil === 1 ? 'Tomorrow' : `In ${celebration.daysUntil} days`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Celebrations;
