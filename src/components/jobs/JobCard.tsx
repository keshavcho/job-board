import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Users, Star, Award } from 'lucide-react';
import { Job } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useJobs } from '../../contexts/JobContext';

interface JobCardProps {
  job: Job;
  showFullDetails?: boolean;
  showJobSummary?: boolean;
}

const JobCard: React.FC<JobCardProps> = ({ job, showFullDetails = false, showJobSummary = false }) => {
  const { user } = useAuth();
  const { getAssessmentForJob } = useJobs();
  
  const hasAssessment = getAssessmentForJob(job.id);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Full Time': return 'type-full-time';
      case 'Part Time': return 'type-part-time';
      case 'Remote': return 'type-remote';
      case 'Contract': return 'type-contract';
      default: return 'type-default';
    }
  };

  return (
    <div className="job-card">
      {job.featured && <div className="featured-badge">Featured</div>}
      
      <div className="job-card-header">
        <img src={job.logo} alt={`${job.company} logo`} className="company-logo" />
        <div className="job-info">
          <h3 className="company-name">{job.company}</h3>
          <div className="job-location">
            <MapPin size={14} />
            <span>{job.location}</span>
          </div>
        </div>
      </div>

      <h4 className="job-title">
        <Link to={`/jobs/${job.id}`}>{job.title}</Link>
      </h4>

      <p className="job-description">{job.description}</p>

      {showFullDetails && (
        <>
          {showJobSummary && (
            <div className="job-summary-section">
              <h5>Job Summary:</h5>
              <div className="summary-grid">
                <div className="summary-item">
                  <span className="summary-label">CTC:</span>
                  <span className="summary-value">{job.ctc}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Experience:</span>
                  <span className="summary-value">{job.experience}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Location:</span>
                  <span className="summary-value">{job.location}</span>
                </div>
              </div>
              
              <div className="eligibility-preview">
                <h6>Eligibility:</h6>
                <ul>
                  {job.eligibility.slice(0, 2).map((criteria, index) => (
                    <li key={index}>{criteria}</li>
                  ))}
                  {job.eligibility.length > 2 && <li>+{job.eligibility.length - 2} more</li>}
                </ul>
              </div>
            </div>
          )}
          
        <div className="job-requirements">
          <h5>Key Requirements:</h5>
          <ul>
            {job.requirements.slice(0, 3).map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
        </div>
        </>
      )}

      <div className="job-tags">
        <span className={`job-type ${getTypeColor(job.type)}`}>
          <Clock size={14} />
          {job.type}
        </span>
        <span className="job-positions">
          <Users size={14} />
          {job.positions} Position{job.positions > 1 ? 's' : ''}
        </span>
        <span className="job-salary">
          <DollarSign size={14} />
          {job.salary}
        </span>
        {hasAssessment && (
          <span className="job-assessment">
            <Award size={14} />
            Assessment Required
          </span>
        )}
      </div>

      {showJobSummary && (
        <div className="skills-preview">
          <h6>Required Skills:</h6>
          <div className="skills-tags">
            {job.skills.slice(0, 3).map((skill, index) => (
              <span key={index} className="skill-tag-small">{skill}</span>
            ))}
            {job.skills.length > 3 && (
              <span className="skill-tag-small more">+{job.skills.length - 3}</span>
            )}
          </div>
        </div>
      )}

      <div className="job-card-footer">
        <div className="job-posted">
          Posted {Math.floor((Date.now() - job.postedDate.getTime()) / (1000 * 60 * 60 * 24))} days ago
        </div>
        <Link to={`/jobs/${job.id}`} className="btn btn-primary btn-sm">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default JobCard;