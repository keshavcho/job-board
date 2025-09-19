import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, DollarSign, Users, TrendingUp } from 'lucide-react';
import { useJobs } from '../contexts/JobContext';
import JobCard from '../components/jobs/JobCard';

const JobCategories: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const { categories, getJobsByCategory } = useJobs();
  
  const categoryData = categories.find(cat => cat.id === category);
  const categoryJobs = category ? getJobsByCategory(category) : [];

  if (!categoryData) {
    return (
      <div className="section-container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h2>Category not found</h2>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="job-categories-page">
      <div className="category-hero">
        <div className="section-container">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          
          <div className="category-header">
            <div className="category-icon-large">
              {categoryData.icon}
            </div>
            <div className="category-info">
              <h1>{categoryData.name} Jobs</h1>
              <p>{categoryData.description}</p>
              
              <div className="category-stats">
                <div className="stat-item">
                  <TrendingUp size={20} />
                  <span>{categoryData.jobCount} Open Positions</span>
                </div>
                <div className="stat-item">
                  <DollarSign size={20} />
                  <span>Avg. Salary: {categoryData.averageSalary}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-container">
        <div className="category-content">
          <div className="category-sidebar">
            <div className="category-summary">
              <h3>Category Overview</h3>
              <div className="summary-stats">
                <div className="summary-stat">
                  <span className="stat-number">{categoryData.jobCount}</span>
                  <span className="stat-label">Total Jobs</span>
                </div>
                <div className="summary-stat">
                  <span className="stat-number">{categoryJobs.length}</span>
                  <span className="stat-label">Available Now</span>
                </div>
                <div className="summary-stat">
                  <span className="stat-number">{categoryData.averageSalary}</span>
                  <span className="stat-label">Average Salary</span>
                </div>
              </div>
            </div>

            <div className="top-skills">
              <h4>Top Skills in {categoryData.name}</h4>
              <div className="skills-list">
                {categoryData.topSkills.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>

            <div className="category-insights">
              <h4>Market Insights</h4>
              <div className="insight-item">
                <span className="insight-label">Growth Rate:</span>
                <span className="insight-value">+15% YoY</span>
              </div>
              <div className="insight-item">
                <span className="insight-label">Remote Options:</span>
                <span className="insight-value">65% of jobs</span>
              </div>
              <div className="insight-item">
                <span className="insight-label">Entry Level:</span>
                <span className="insight-value">25% of positions</span>
              </div>
            </div>
          </div>

          <div className="category-jobs">
            <div className="jobs-header">
              <h2>{categoryJobs.length} {categoryData.name} Jobs Available</h2>
              <p>Discover opportunities that match your skills and career goals</p>
            </div>

            {categoryJobs.length > 0 ? (
              <div className="jobs-grid">
                {categoryJobs.map(job => (
                  <div key={job.id} className="job-card-wrapper">
                    <JobCard job={job} showFullDetails />
                    <div className="job-summary">
                      <div className="summary-row">
                        <span className="summary-label">CTC:</span>
                        <span className="summary-value">{job.ctc}</span>
                      </div>
                      <div className="summary-row">
                        <span className="summary-label">Experience:</span>
                        <span className="summary-value">{job.experience}</span>
                      </div>
                      <div className="summary-row">
                        <span className="summary-label">Location:</span>
                        <span className="summary-value">
                          <MapPin size={14} />
                          {job.location}
                        </span>
                      </div>
                      <div className="summary-row">
                        <span className="summary-label">Type:</span>
                        <span className="summary-value">
                          <Clock size={14} />
                          {job.type}
                        </span>
                      </div>
                    </div>
                    
                    <div className="eligibility-section">
                      <h5>Eligibility Criteria:</h5>
                      <ul className="eligibility-list">
                        {job.eligibility.map((criteria, index) => (
                          <li key={index}>{criteria}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="skills-section">
                      <h5>Required Skills:</h5>
                      <div className="job-skills">
                        {job.skills.map((skill, index) => (
                          <span key={index} className="skill-badge">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-jobs">
                <div className="no-jobs-content">
                  <div className="no-jobs-icon">{categoryData.icon}</div>
                  <h3>No jobs available in {categoryData.name}</h3>
                  <p>Check back later for new opportunities or explore other categories</p>
                  <Link to="/" className="btn btn-primary">Explore Other Categories</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCategories;