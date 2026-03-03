import React, { useState } from 'react';
import { FiUsers, FiSearch, FiMail, FiGrid, FiList } from 'react-icons/fi';
import { employees } from '../data/mockData';
import './EmployeeDirectory.css';

const EmployeeDirectory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="directory-page">
      <div className="page-header">
        <h1><FiUsers /> Employee Directory</h1>
        <p>Connect with your colleagues</p>
      </div>

      <div className="directory-controls">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, role, department, or skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="view-toggle">
          <button
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <FiGrid />
          </button>
          <button
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <FiList />
          </button>
        </div>
      </div>

      <div className={`employees-${viewMode}`}>
        {filteredEmployees.map(employee => (
          <div key={employee.id} className={`employee-card ${viewMode}`}>
            <img src={employee.profileImage} alt={employee.name} className="employee-avatar" />
            <div className="employee-info">
              <h3>{employee.name}</h3>
              <p className="employee-role">{employee.role}</p>
              <p className="employee-dept">{employee.department}</p>
              
              <div className="employee-skills">
                {employee.skills.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
              
              <button className="contact-btn">
                <FiMail /> Contact
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeDirectory;
