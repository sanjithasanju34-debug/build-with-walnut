import React, { useState } from 'react';
import { FiMessageCircle, FiCheckCircle } from 'react-icons/fi';
import './Feedback.css';

const Feedback = () => {
  const [formData, setFormData] = useState({ name: '', department: '', type: 'Suggestion', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', department: '', type: 'Suggestion', message: '' });
    }, 3000);
  };

  return (
    <div className="feedback-page">
      <div className="page-header">
        <h1><FiMessageCircle /> Feedback</h1>
        <p>Your voice matters! Share your ideas, suggestions, or concerns</p>
      </div>

      <div className="feedback-container">
        <div className="feedback-info">
          <div className="info-card">
            <h3>💡 Why Your Feedback Matters</h3>
            <p>We believe in continuous improvement. Your feedback helps us create a better workplace for everyone.</p>
          </div>

          <div className="info-card">
            <h3>📋 What You Can Share</h3>
            <ul>
              <li>Suggestions for improvement</li>
              <li>Ideas for new initiatives</li>
              <li>Process improvements</li>
              <li>Workplace concerns</li>
              <li>Recognition of great work</li>
            </ul>
          </div>

          <div className="info-card">
            <h3>🔒 Confidentiality</h3>
            <p>All feedback is reviewed by HR and handled with confidentiality. We're here to listen and act on your input.</p>
          </div>
        </div>

        <div className="feedback-form-section">
          {submitted ? (
            <div className="success-message">
              <FiCheckCircle className="success-icon" />
              <h2>Thank You!</h2>
              <p>Your feedback has been submitted successfully. We'll review it and take appropriate action.</p>
            </div>
          ) : (
            <form className="feedback-form" onSubmit={handleSubmit}>
              <h2>Submit Feedback</h2>

              <div className="form-row">
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Department</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                    required
                  >
                    <option value="">Select department</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Product">Product</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Human Resources">Human Resources</option>
                    <option value="Analytics">Analytics</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Feedback Type</label>
                <div className="type-selector">
                  {['Suggestion', 'Issue', 'Idea'].map(type => (
                    <button
                      key={type}
                      type="button"
                      className={`type-btn ${formData.type === type ? 'active' : ''}`}
                      onClick={() => setFormData({...formData, type})}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Share your thoughts, ideas, or concerns..."
                  rows="6"
                  required
                />
              </div>

              <button type="submit" className="submit-feedback-btn">
                Submit Feedback
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Feedback;
