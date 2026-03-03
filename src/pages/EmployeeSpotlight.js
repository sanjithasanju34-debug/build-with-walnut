import React from 'react';
import { FiStar, FiAward, FiTrendingUp } from 'react-icons/fi';
import { achievements, employees } from '../data/mockData';
import './EmployeeSpotlight.css';

const EmployeeSpotlight = () => {
  const getEmployeeById = (id) => employees.find(emp => emp.id === id);

  const getBadgeIcon = (badge) => {
    switch(badge) {
      case 'star': return '⭐';
      case 'lightbulb': return '💡';
      case 'trophy': return '🏆';
      case 'award': return '🎖️';
      case 'rocket': return '🚀';
      default: return '⭐';
    }
  };

  const featuredAchievement = achievements[0];
  const featuredEmployee = getEmployeeById(featuredAchievement.employeeId);

  return (
    <div className="spotlight-page">
      <div className="page-header">
        <h1><FiStar /> Employee Spotlight</h1>
        <p>Celebrating excellence and achievements at Simplify3x</p>
      </div>

      {/* Featured Employee of the Month */}
      <div className="featured-spotlight">
        <div className="featured-badge-container">
          <div className="featured-badge">
            <FiStar className="featured-icon" />
            <span>Employee of the Month - March 2026</span>
          </div>
        </div>
        
        <div className="featured-content">
          <div className="featured-image-section">
            <img 
              src={featuredEmployee.profileImage} 
              alt={featuredEmployee.name}
              className="featured-image"
            />
            <div className="featured-info">
              <h2>{featuredEmployee.name}</h2>
              <p className="featured-role">{featuredEmployee.role}</p>
              <p className="featured-department">{featuredEmployee.department}</p>
            </div>
          </div>
          
          <div className="featured-achievement">
            <h3>{featuredAchievement.title}</h3>
            <p>{featuredAchievement.description}</p>
            <button className="congratulate-btn-large">
              <FiAward /> Send Congratulations
            </button>
          </div>
        </div>
      </div>

      {/* All Achievements */}
      <div className="achievements-section">
        <h2 className="section-title">
          <FiTrendingUp /> Recent Achievements
        </h2>
        
        <div className="achievements-grid">
          {achievements.map((achievement) => {
            const employee = getEmployeeById(achievement.employeeId);
            return (
              <div key={achievement.id} className="achievement-card">
                <div className="achievement-badge-icon">
                  {getBadgeIcon(achievement.badge)}
                </div>
                
                <div className="achievement-employee">
                  <img src={employee.profileImage} alt={employee.name} />
                  <div>
                    <h4>{employee.name}</h4>
                    <p>{employee.role}</p>
                  </div>
                </div>
                
                <div className="achievement-details">
                  <h3>{achievement.title}</h3>
                  <p>{achievement.description}</p>
                  <span className="achievement-date">{achievement.date}</span>
                </div>
                
                <button className="achievement-btn">
                  👏 Congratulate
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default EmployeeSpotlight;
