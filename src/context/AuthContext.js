import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Mock user database
export const MOCK_USERS = [
  {
    id: 1,
    email: 'admin@simplify3x.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
    department: 'Administration',
    profileImage: 'https://i.pravatar.cc/150?img=33',
    birthday: '1990-01-15',
    joinDate: '2018-01-10'
  },
  {
    id: 2,
    email: 'hr@simplify3x.com',
    password: 'hr12345',
    name: 'Priya Sharma',
    role: 'hr',
    department: 'Human Resources',
    profileImage: 'https://i.pravatar.cc/150?img=9',
    birthday: '1992-03-08',
    joinDate: '2020-09-01'
  },
  {
    id: 3,
    email: 'employee@simplify3x.com',
    password: 'emp123',
    name: 'Alex Morgan',
    role: 'employee',
    department: 'Engineering',
    profileImage: 'https://i.pravatar.cc/150?img=8',
    birthday: '1995-06-20',
    joinDate: '2022-03-15'
  },
  {
    id: 4,
    email: 'michael.chen@simplify3x.com',
    password: 'pass123',
    name: 'Michael Chen',
    role: 'employee',
    department: 'Engineering',
    profileImage: 'https://i.pravatar.cc/150?img=13',
    birthday: '2026-03-15',
    joinDate: '2020-06-10'
  }
];

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setCurrentUser(user);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('currentUser');
      }
    }
    setLoading(false);
  }, []);

  // Login function
  const login = (email, password) => {
    const user = MOCK_USERS.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (user) {
      // Don't store password in session
      const { password: _, ...userWithoutPassword } = user;
      setCurrentUser(userWithoutPassword);
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      return { success: true, user: userWithoutPassword };
    }

    return { success: false, error: 'Invalid email or password' };
  };

  // Logout function
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    // Clear any other session data
    localStorage.removeItem('leaveRequests');
    localStorage.removeItem('announcementsList');
    localStorage.removeItem('spotlightEntries');
    localStorage.removeItem('feedbackList');
  };

  // Check if user has specific role
  const hasRole = (roles) => {
    if (!currentUser) return false;
    if (Array.isArray(roles)) {
      return roles.includes(currentUser.role);
    }
    return currentUser.role === roles;
  };

  // Check if user is authenticated
  const isAuthenticated = () => {
    return currentUser !== null;
  };

  const value = {
    currentUser,
    login,
    logout,
    hasRole,
    isAuthenticated,
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
