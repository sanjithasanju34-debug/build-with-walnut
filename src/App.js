import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EmployeeSpotlight from './pages/EmployeeSpotlight';
import Celebrations from './pages/Celebrations';
import Announcements from './pages/Announcements';
import PolicyHub from './pages/PolicyHub';
import EmployeeDirectory from './pages/EmployeeDirectory';
import RecognitionWall from './pages/RecognitionWall';
import Feedback from './pages/Feedback';
import LeaveTracker from './pages/LeaveTracker';
import './styles/global.css';
import './App.css';

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { currentUser, isAuthenticated } = useAuth();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // If not authenticated, show only login route
  if (!isAuthenticated()) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="app">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} currentUser={currentUser} />
      <div className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <Header currentUser={currentUser} toggleSidebar={toggleSidebar} />
        <div className="content-wrapper">
          <Routes>
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <Dashboard currentUser={currentUser} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/spotlight" 
              element={
                <ProtectedRoute>
                  <EmployeeSpotlight currentUser={currentUser} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/celebrations" 
              element={
                <ProtectedRoute>
                  <Celebrations />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/announcements" 
              element={
                <ProtectedRoute>
                  <Announcements currentUser={currentUser} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/policies" 
              element={
                <ProtectedRoute>
                  <PolicyHub />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/directory" 
              element={
                <ProtectedRoute>
                  <EmployeeDirectory />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/recognition" 
              element={
                <ProtectedRoute>
                  <RecognitionWall currentUser={currentUser} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/feedback" 
              element={
                <ProtectedRoute>
                  <Feedback currentUser={currentUser} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/leave" 
              element={
                <ProtectedRoute>
                  <LeaveTracker currentUser={currentUser} />
                </ProtectedRoute>
              } 
            />
            <Route path="/login" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <footer className="app-footer">
          <p>&copy; 2026 Simplify3x. Built with ❤️ for our amazing team.</p>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
