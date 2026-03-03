// Data Service - Manages all app data with localStorage persistence

class DataService {
  constructor() {
    this.initializeData();
  }

  // Initialize data from localStorage or set defaults
  initializeData() {
    if (!localStorage.getItem('dataInitialized')) {
      this.resetToDefaults();
      localStorage.setItem('dataInitialized', 'true');
    }
  }

  // Reset all data to defaults
  resetToDefaults() {
    const { employees, leaveBalance, leaveHistory, announcements, achievements, recognitions, policies, upcomingEvents } = require('../data/mockData');
    
    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('leaveBalance', JSON.stringify(leaveBalance));
    localStorage.setItem('leaveHistory', JSON.stringify(leaveHistory));
    localStorage.setItem('announcementsList', JSON.stringify(announcements));
    localStorage.setItem('achievements', JSON.stringify(achievements));
    localStorage.setItem('recognitions', JSON.stringify(recognitions));
    localStorage.setItem('policies', JSON.stringify(policies));
    localStorage.setItem('upcomingEvents', JSON.stringify(upcomingEvents));
    localStorage.setItem('leaveRequests', JSON.stringify([]));
    localStorage.setItem('feedbackList', JSON.stringify([]));
    localStorage.setItem('spotlightEntries', JSON.stringify([]));
  }

  // Generic get/set methods
  getData(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }

  setData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  // LEAVE MANAGEMENT
  getLeaveBalance(userId) {
    const balances = this.getData('userLeaveBalances') || {};
    return balances[userId] || this.getData('leaveBalance');
  }

  setLeaveBalance(userId, balance) {
    const balances = this.getData('userLeaveBalances') || {};
    balances[userId] = balance;
    this.setData('userLeaveBalances', balances);
  }

  getLeaveHistory(userId) {
    const allHistory = this.getData('leaveHistory') || [];
    return userId ? allHistory.filter(l => l.userId === userId) : allHistory;
  }

  getLeaveRequests() {
    return this.getData('leaveRequests') || [];
  }

  addLeaveRequest(request) {
    const requests = this.getLeaveRequests();
    const newRequest = {
      ...request,
      id: Date.now(),
      status: 'Pending',
      submittedDate: new Date().toISOString().split('T')[0]
    };
    requests.push(newRequest);
    this.setData('leaveRequests', requests);
    return newRequest;
  }

  updateLeaveRequest(id, updates) {
    const requests = this.getLeaveRequests();
    const index = requests.findIndex(r => r.id === id);
    if (index !== -1) {
      requests[index] = { ...requests[index], ...updates };
      this.setData('leaveRequests', requests);
      
      // If approved, update leave balance
      if (updates.status === 'Approved') {
        this.updateLeaveBalanceAfterApproval(requests[index]);
      }
      
      return requests[index];
    }
    return null;
  }

  updateLeaveBalanceAfterApproval(leaveRequest) {
    const balance = this.getLeaveBalance(leaveRequest.userId);
    const days = leaveRequest.days || this.calculateDays(leaveRequest.startDate, leaveRequest.endDate);
    
    const typeMap = {
      'Sick Leave': 'sick',
      'Casual Leave': 'annual',
      'Earned Leave': 'annual',
      'Work From Home': 'annual'
    };
    
    const balanceKey = typeMap[leaveRequest.type] || 'annual';
    
    if (balance[balanceKey]) {
      balance[balanceKey].used += days;
      balance[balanceKey].remaining -= days;
      this.setLeaveBalance(leaveRequest.userId, balance);
    }
  }

  calculateDays(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  }

  // ANNOUNCEMENTS
  getAnnouncements() {
    return this.getData('announcementsList') || [];
  }

  addAnnouncement(announcement) {
    const announcements = this.getAnnouncements();
    const newAnnouncement = {
      ...announcement,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      isPinned: false
    };
    announcements.unshift(newAnnouncement);
    this.setData('announcementsList', announcements);
    return newAnnouncement;
  }

  deleteAnnouncement(id) {
    const announcements = this.getAnnouncements();
    const filtered = announcements.filter(a => a.id !== id);
    this.setData('announcementsList', filtered);
  }

  // SPOTLIGHT
  getSpotlightEntries() {
    const entries = this.getData('spotlightEntries') || [];
    const achievements = this.getData('achievements') || [];
    return [...entries, ...achievements];
  }

  addSpotlightEntry(entry) {
    const entries = this.getData('spotlightEntries') || [];
    const newEntry = {
      ...entry,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0]
    };
    entries.unshift(newEntry);
    this.setData('spotlightEntries', entries);
    return newEntry;
  }

  // FEEDBACK
  getFeedbackList() {
    return this.getData('feedbackList') || [];
  }

  addFeedback(feedback) {
    const list = this.getFeedbackList();
    const newFeedback = {
      ...feedback,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: 'New'
    };
    list.unshift(newFeedback);
    this.setData('feedbackList', list);
    return newFeedback;
  }

  updateFeedbackStatus(id, status) {
    const list = this.getFeedbackList();
    const index = list.findIndex(f => f.id === id);
    if (index !== -1) {
      list[index].status = status;
      this.setData('feedbackList', list);
      return list[index];
    }
    return null;
  }

  // EMPLOYEES
  getEmployees() {
    return this.getData('employees') || [];
  }

  // RECOGNITIONS
  getRecognitions() {
    return this.getData('recognitions') || [];
  }

  addRecognition(recognition) {
    const recognitions = this.getRecognitions();
    const newRecognition = {
      ...recognition,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      likes: 0
    };
    recognitions.unshift(newRecognition);
    this.setData('recognitions', recognitions);
    return newRecognition;
  }

  // POLICIES
  getPolicies() {
    return this.getData('policies') || [];
  }

  // EVENTS
  getUpcomingEvents() {
    return this.getData('upcomingEvents') || [];
  }
}

// Export singleton instance
const dataService = new DataService();
export default dataService;
