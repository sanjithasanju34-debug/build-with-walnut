import React, { useState, useEffect } from 'react';
import { FiBell, FiSearch, FiFilter, FiPlus, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import dataService from '../services/dataService';
import './Announcements.css';

const Announcements = ({ currentUser }) => {
  const { hasRole } = useAuth();
  const { showSuccess, showError } = useToast();
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [announcements, setAnnouncements] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General'
  });
  const [errors, setErrors] = useState({});

  const categories = ['All', 'Event', 'Policy', 'General', 'Urgent'];
  const isHROrAdmin = hasRole(['admin', 'hr']);

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = () => {
    const data = dataService.getAnnouncements();
    setAnnouncements(data);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length < 10) {
      newErrors.title = 'Title must be at least 10 characters';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 20) {
      newErrors.description = 'Description must be at least 20 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showError('Please fix the errors in the form');
      return;
    }

    const newAnnouncement = {
      ...formData,
      postedBy: currentUser.name
    };
    
    dataService.addAnnouncement(newAnnouncement);
    showSuccess('Announcement posted successfully!');
    
    setShowCreateForm(false);
    setFormData({ title: '', description: '', category: 'General' });
    setErrors({});
    loadAnnouncements();
  };

  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesFilter = filter === 'All' || announcement.category === filter;
    const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         announcement.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const pinnedAnnouncements = filteredAnnouncements.filter(a => a.isPinned);
  const regularAnnouncements = filteredAnnouncements.filter(a => !a.isPinned);

  return (
    <div className="announcements-page">
      <div className="page-header">
        <div>
          <h1><FiBell /> Announcements</h1>
          <p>Stay updated with the latest news and updates</p>
        </div>
        {isHROrAdmin && (
          <button 
            className="create-announcement-btn"
            onClick={() => setShowCreateForm(!showCreateForm)}
          >
            <FiPlus /> {showCreateForm ? 'Cancel' : 'New Announcement'}
          </button>
        )}
      </div>

      {/* Create Announcement Form */}
      {showCreateForm && isHROrAdmin && (
        <div className="create-form-container">
          <form className="create-announcement-form" onSubmit={handleSubmit}>
            <h2>Create New Announcement</h2>
            
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => {
                  setFormData({...formData, title: e.target.value});
                  if (errors.title) setErrors({...errors, title: ''});
                }}
                placeholder="Enter announcement title..."
                className={errors.title ? 'error' : ''}
              />
              {errors.title && <span className="error-text">{errors.title}</span>}
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="General">General</option>
                <option value="Event">Event</option>
                <option value="Policy">Policy</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => {
                  setFormData({...formData, description: e.target.value});
                  if (errors.description) setErrors({...errors, description: ''});
                }}
                placeholder="Enter announcement description..."
                rows="5"
                className={errors.description ? 'error' : ''}
              />
              {errors.description && <span className="error-text">{errors.description}</span>}
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="cancel-btn"
                onClick={() => {
                  setShowCreateForm(false);
                  setFormData({ title: '', description: '', category: 'General' });
                  setErrors({});
                }}
              >
                Cancel
              </button>
              <button type="submit" className="submit-btn">
                Post Announcement
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="announcements-controls">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search announcements..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-buttons">
          <FiFilter className="filter-icon" />
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {pinnedAnnouncements.length > 0 && (
        <div className="pinned-section">
          <h2 className="section-subtitle">📌 Pinned Announcements</h2>
          <div className="announcements-feed">
            {pinnedAnnouncements.map(announcement => (
              <div key={announcement.id} className="announcement-card pinned">
                <div className="announcement-pin">📌 Pinned</div>
                <div className="announcement-meta">
                  <span className={`announcement-category ${announcement.category.toLowerCase()}`}>
                    {announcement.category}
                  </span>
                  <span className="announcement-date">{announcement.date}</span>
                </div>
                <h3>{announcement.title}</h3>
                <p>{announcement.description}</p>
                <div className="announcement-footer">
                  <span className="posted-by">Posted by {announcement.postedBy}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="regular-section">
        <h2 className="section-subtitle">All Announcements</h2>
        <div className="announcements-feed">
          {regularAnnouncements.map(announcement => (
            <div key={announcement.id} className="announcement-card">
              <div className="announcement-meta">
                <span className={`announcement-category ${announcement.category.toLowerCase()}`}>
                  {announcement.category}
                </span>
                <span className="announcement-date">{announcement.date}</span>
              </div>
              <h3>{announcement.title}</h3>
              <p>{announcement.description}</p>
              <div className="announcement-footer">
                <span className="posted-by">Posted by {announcement.postedBy}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Announcements;
