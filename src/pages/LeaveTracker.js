import React, { useState, useEffect } from 'react';
import { FiClock, FiCalendar, FiCheckCircle, FiXCircle, FiCheck, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import dataService from '../services/dataService';
import './LeaveTracker.css';

const LeaveTracker = ({ currentUser }) => {
  const { hasRole } = useAuth();
  const { showSuccess, showError, showWarning } = useToast();
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [formData, setFormData] = useState({ type: 'Sick Leave', startDate: '', endDate: '', reason: '' });
  const [leaveBalance, setLeaveBalance] = useState(null);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const isHROrAdmin = hasRole(['admin', 'hr']);

  useEffect(() => {
    loadData();
  }, [currentUser]);

  const loadData = () => {
    const balance = dataService.getLeaveBalance(currentUser.id);
    setLeaveBalance(balance);
    
    if (isHROrAdmin) {
      // HR/Admin sees all requests
      setLeaveRequests(dataService.getLeaveRequests());
    } else {
      // Employees see only their requests
      const allRequests = dataService.getLeaveRequests();
      setLeaveRequests(allRequests.filter(r => r.userId === currentUser.id));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }
    
    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }
    
    if (formData.startDate && formData.endDate && new Date(formData.startDate) > new Date(formData.endDate)) {
      newErrors.endDate = 'End date must be after start date';
    }
    
    if (!formData.reason.trim()) {
      newErrors.reason = 'Reason is required';
    } else if (formData.reason.trim().length < 10) {
      newErrors.reason = 'Please provide more details (at least 10 characters)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateDays = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showError('Please fix the errors in the form');
      return;
    }

    setLoading(true);
    
    setTimeout(() => {
      const days = calculateDays(formData.startDate, formData.endDate);
      
      const request = {
        userId: currentUser.id,
        userName: currentUser.name,
        type: formData.type,
        startDate: formData.startDate,
        endDate: formData.endDate,
        days: days,
        reason: formData.reason
      };
      
      dataService.addLeaveRequest(request);
      showSuccess(`Leave request submitted successfully! (${days} days)`);
      
      setShowApplyForm(false);
      setFormData({ type: 'Sick Leave', startDate: '', endDate: '', reason: '' });
      setErrors({});
      setLoading(false);
      loadData();
    }, 500);
  };

  const handleApprove = (requestId) => {
    dataService.updateLeaveRequest(requestId, { status: 'Approved' });
    showSuccess('Leave request approved');
    loadData();
  };

  const handleReject = (requestId) => {
    dataService.updateLeaveRequest(requestId, { status: 'Rejected' });
    showWarning('Leave request rejected');
    loadData();
  };

  if (!leaveBalance) {
    return <div className="leave-page"><p>Loading...</p></div>;
  }

  return (
    <div className="leave-page">
      <div className="page-header">
        <div>
          <h1><FiClock /> Leave Tracker</h1>
          <p>{isHROrAdmin ? 'Manage team leave requests' : 'Manage your time off and leave requests'}</p>
        </div>
        {!isHROrAdmin && (
          <button className="apply-leave-btn" onClick={() => setShowApplyForm(!showApplyForm)}>
            <FiCalendar /> Apply for Leave
          </button>
        )}
      </div>

      {/* Leave Balance Cards - Only for employees */}
      {!isHROrAdmin && (
        <div className="balance-grid">
          <div className="balance-card annual">
            <div className="balance-icon">📅</div>
            <div className="balance-info">
              <h3>Annual Leave</h3>
              <div className="balance-numbers">
                <span className="remaining">{leaveBalance.annual.remaining}</span>
                <span className="total">/ {leaveBalance.annual.total}</span>
              </div>
              <p>{leaveBalance.annual.used} days used</p>
            </div>
            <div className="balance-progress">
              <div 
                className="progress-bar annual-bar"
                style={{ width: `${(leaveBalance.annual.remaining / leaveBalance.annual.total) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="balance-card sick">
            <div className="balance-icon">🏥</div>
            <div className="balance-info">
              <h3>Sick Leave</h3>
              <div className="balance-numbers">
                <span className="remaining">{leaveBalance.sick.remaining}</span>
                <span className="total">/ {leaveBalance.sick.total}</span>
              </div>
              <p>{leaveBalance.sick.used} days used</p>
            </div>
            <div className="balance-progress">
              <div 
                className="progress-bar sick-bar"
                style={{ width: `${(leaveBalance.sick.remaining / leaveBalance.sick.total) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="balance-card personal">
            <div className="balance-icon">⭐</div>
            <div className="balance-info">
              <h3>Personal Leave</h3>
              <div className="balance-numbers">
                <span className="remaining">{leaveBalance.personal.remaining}</span>
                <span className="total">/ {leaveBalance.personal.total}</span>
              </div>
              <p>{leaveBalance.personal.used} days used</p>
            </div>
            <div className="balance-progress">
              <div 
                className="progress-bar personal-bar"
                style={{ width: `${(leaveBalance.personal.remaining / leaveBalance.personal.total) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Apply Leave Form */}
      {showApplyForm && !isHROrAdmin && (
        <div className="apply-form-container">
          <form className="apply-leave-form" onSubmit={handleSubmit}>
            <h2>Apply for Leave</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Leave Type *</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  required
                  disabled={loading}
                >
                  <option value="Sick Leave">Sick Leave</option>
                  <option value="Casual Leave">Casual Leave</option>
                  <option value="Earned Leave">Earned Leave</option>
                  <option value="Work From Home">Work From Home</option>
                </select>
              </div>

              <div className="form-group">
                <label>Start Date *</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => {
                    setFormData({...formData, startDate: e.target.value});
                    if (errors.startDate) setErrors({...errors, startDate: ''});
                  }}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  disabled={loading}
                  className={errors.startDate ? 'error' : ''}
                />
                {errors.startDate && <span className="error-text">{errors.startDate}</span>}
              </div>

              <div className="form-group">
                <label>End Date *</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => {
                    setFormData({...formData, endDate: e.target.value});
                    if (errors.endDate) setErrors({...errors, endDate: ''});
                  }}
                  min={formData.startDate || new Date().toISOString().split('T')[0]}
                  required
                  disabled={loading}
                  className={errors.endDate ? 'error' : ''}
                />
                {errors.endDate && <span className="error-text">{errors.endDate}</span>}
              </div>
            </div>

            {formData.startDate && formData.endDate && (
              <div className="days-info">
                Total Days: <strong>{calculateDays(formData.startDate, formData.endDate)}</strong>
              </div>
            )}

            <div className="form-group">
              <label>Reason *</label>
              <textarea
                value={formData.reason}
                onChange={(e) => {
                  setFormData({...formData, reason: e.target.value});
                  if (errors.reason) setErrors({...errors, reason: ''});
                }}
                placeholder="Please provide a detailed reason for your leave request..."
                rows="4"
                required
                disabled={loading}
                className={errors.reason ? 'error' : ''}
              />
              {errors.reason && <span className="error-text">{errors.reason}</span>}
              <span className="char-count">{formData.reason.length} characters</span>
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="cancel-btn" 
                onClick={() => {
                  setShowApplyForm(false);
                  setFormData({ type: 'Sick Leave', startDate: '', endDate: '', reason: '' });
                  setErrors({});
                }}
                disabled={loading}
              >
                Cancel
              </button>
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Request'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Leave Requests */}
      <div className="history-section">
        <h2>{isHROrAdmin ? 'All Leave Requests' : 'My Leave Requests'}</h2>
        {leaveRequests.length === 0 ? (
          <div className="empty-state">
            <p>📋 No leave requests found</p>
            {!isHROrAdmin && <p className="empty-subtitle">Click "Apply for Leave" to submit your first request</p>}
          </div>
        ) : (
          <div className="history-list">
            {leaveRequests.map(leave => (
              <div key={leave.id} className="history-item">
                <div className="history-icon">
                  {leave.status === 'Approved' ? (
                    <FiCheckCircle className="icon-approved" />
                  ) : leave.status === 'Rejected' ? (
                    <FiXCircle className="icon-rejected" />
                  ) : (
                    <FiClock className="icon-pending" />
                  )}
                </div>

                <div className="history-details">
                  {isHROrAdmin && (
                    <p className="employee-name">
                      <strong>{leave.userName}</strong>
                    </p>
                  )}
                  <h4>{leave.type}</h4>
                  <p className="history-dates">
                    {leave.startDate} to {leave.endDate} ({leave.days} {leave.days === 1 ? 'day' : 'days'})
                  </p>
                  <p className="history-reason">{leave.reason}</p>
                  {leave.submittedDate && (
                    <p className="submitted-date">Submitted: {leave.submittedDate}</p>
                  )}
                </div>

                <div className="history-actions">
                  <div className={`history-status status-${leave.status.toLowerCase()}`}>
                    {leave.status}
                  </div>
                  
                  {isHROrAdmin && leave.status === 'Pending' && (
                    <div className="action-buttons">
                      <button 
                        className="approve-btn"
                        onClick={() => handleApprove(leave.id)}
                        title="Approve"
                      >
                        <FiCheck /> Approve
                      </button>
                      <button 
                        className="reject-btn"
                        onClick={() => handleReject(leave.id)}
                        title="Reject"
                      >
                        <FiX /> Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LeaveTracker;
