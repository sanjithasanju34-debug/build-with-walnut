import React, { useState } from 'react';
import { FiFileText, FiSearch, FiDownload, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { policies } from '../data/mockData';
import './PolicyHub.css';

const PolicyHub = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedPolicy, setExpandedPolicy] = useState(null);

  const categories = ['All', ...new Set(policies.map(p => p.category))];

  const filteredPolicies = policies.filter(policy => {
    const matchesSearch = policy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         policy.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || policy.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="policy-page">
      <div className="page-header">
        <h1><FiFileText /> Policy & Resource Hub</h1>
        <p>Access all company policies and resources in one place</p>
      </div>

      <div className="policy-controls">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search policies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="policies-grid">
        {filteredPolicies.map(policy => (
          <div key={policy.id} className="policy-card">
            <div className="policy-header">
              <div>
                <h3>{policy.title}</h3>
                <span className="policy-category">{policy.category}</span>
              </div>
              <button className="download-btn">
                <FiDownload />
              </button>
            </div>

            <p className="policy-description">{policy.description}</p>

            <button
              className="expand-btn"
              onClick={() => setExpandedPolicy(expandedPolicy === policy.id ? null : policy.id)}
            >
              {expandedPolicy === policy.id ? (
                <>
                  <FiChevronUp /> Hide Details
                </>
              ) : (
                <>
                  <FiChevronDown /> View Details
                </>
              )}
            </button>

            {expandedPolicy === policy.id && (
              <div className="policy-details">
                <h4>Sections Covered:</h4>
                <ul>
                  {policy.sections.map((section, index) => (
                    <li key={index}>{section}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="policy-footer">
              <span className="last-updated">Last updated: {policy.lastUpdated}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PolicyHub;
