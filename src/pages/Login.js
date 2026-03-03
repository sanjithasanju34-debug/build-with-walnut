import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showSuccess, showError } = useToast();
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showError('Please fix the errors in the form');
      return;
    }

    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const result = login(formData.email, formData.password);
      
      if (result.success) {
        showSuccess(`Welcome back, ${result.user.name}!`);
        navigate('/');
      } else {
        showError(result.error);
        setErrors({ ...errors, general: result.error });
      }
      
      setLoading(false);
    }, 800);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const quickLogin = (email, password) => {
    setFormData({ email, password });
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <div className="login-brand">
            <div className="brand-logo">S3X</div>
            <h1>Simplify3x HR Portal</h1>
            <p>Welcome to your culture-driven workplace platform</p>
          </div>
          
          <div className="login-features">
            <div className="feature-item">
              <div className="feature-icon">🎯</div>
              <div>
                <h3>Streamlined HR Management</h3>
                <p>Manage leaves, view policies, and track your time off</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🎉</div>
              <div>
                <h3>Celebrate Together</h3>
                <p>Never miss a birthday or work anniversary</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🏆</div>
              <div>
                <h3>Recognition Culture</h3>
                <p>Appreciate and recognize great work</p>
              </div>
            </div>
          </div>
        </div>

        <div className="login-right">
          <div className="login-form-container">
            <h2>Sign In</h2>
            <p className="login-subtitle">Access your HR portal account</p>

            {errors.general && (
              <div className="error-banner">
                <span>⚠️ {errors.general}</span>
              </div>
            )}

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-wrapper">
                  {/* <FiMail className="input-icon" /> */}
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@simplify3x.com"
                    className={errors.email ? 'error' : ''}
                    disabled={loading}
                  />
                </div>
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="input-wrapper">
                  {/* <FiLock className="input-icon" /> */}
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className={errors.password ? 'error' : ''}
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {errors.password && <span className="error-text">{errors.password}</span>}
              </div>

              <button 
                type="submit" 
                className="login-btn" 
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <div className="demo-accounts">
              <p className="demo-title">Demo Accounts (Click to auto-fill)</p>
              <div className="demo-buttons">
                <button 
                  className="demo-btn admin"
                  onClick={() => quickLogin('admin@simplify3x.com', 'admin123')}
                  type="button"
                >
                  👨‍💼 Admin
                </button>
                <button 
                  className="demo-btn hr"
                  onClick={() => quickLogin('hr@simplify3x.com', 'hr12345')}
                  type="button"
                >
                  👥 HR Manager
                </button>
                <button 
                  className="demo-btn employee"
                  onClick={() => quickLogin('employee@simplify3x.com', 'emp123')}
                  type="button"
                >
                  👤 Employee
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
