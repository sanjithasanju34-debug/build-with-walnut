import React, { useState } from 'react';
import { FiAward, FiThumbsUp } from 'react-icons/fi';
import { recognitions, employees } from '../data/mockData';
import './RecognitionWall.css';

const RecognitionWall = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ to: '', badge: 'Team Player', message: '' });

  const getBadgeColor = (badge) => {
    const colors = {
      'Team Player': '#3B82F6',
      'Innovator': '#8B5CF6',
      'Leader': '#F59E0B'
    };
    return colors[badge] || '#14B8A6';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Recognition sent successfully! 🎉');
    setShowForm(false);
    setFormData({ to: '', badge: 'Team Player', message: '' });
  };

  return (
    <div className="recognition-page">
      <div className="page-header">
        <div>
          <h1><FiAward /> Recognition Wall</h1>
          <p>Celebrate and appreciate your colleagues</p>
        </div>
        <button className="send-kudos-btn" onClick={() => setShowForm(!showForm)}>
          <FiAward /> Send Kudos
        </button>
      </div>

      {showForm && (
        <div className="recognition-form-container">
          <div className="recognition-form">
            <h3>Send Recognition</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>To</label>
                <select
                  value={formData.to}
                  onChange={(e) => setFormData({...formData, to: e.target.value})}
                  required
                >
                  <option value="">Select a colleague</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.name}>{emp.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Badge Type</label>
                <div className="badge-selector">
                  {['Team Player', 'Innovator', 'Leader'].map(badge => (
                    <button
                      key={badge}
                      type="button"
                      className={`badge-option ${formData.badge === badge ? 'selected' : ''}`}
                      onClick={() => setFormData({...formData, badge})}
                      style={{ borderColor: formData.badge === badge ? getBadgeColor(badge) : 'var(--border-color)' }}
                    >
                      {badge}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Write your appreciation message..."
                  rows="4"
                  required
                />
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Send Recognition
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="recognition-feed">
        {recognitions.map(recognition => (
          <div key={recognition.id} className="recognition-post">
            <div className="recognition-header">
              <div className="recognition-users">
                <strong>{recognition.from}</strong> recognized <strong>{recognition.to}</strong>
              </div>
              <span className="recognition-badge" style={{ backgroundColor: getBadgeColor(recognition.badge) + '20', color: getBadgeColor(recognition.badge) }}>
                {recognition.badge}
              </span>
            </div>

            <p className="recognition-message">{recognition.message}</p>

            <div className="recognition-footer">
              <span className="recognition-date">{recognition.date}</span>
              <button className="like-btn">
                <FiThumbsUp /> {recognition.likes}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecognitionWall;
