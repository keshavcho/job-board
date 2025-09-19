import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Users, Calendar, ArrowLeft, Bookmark, Share2, Award, FileText } from 'lucide-react';
import { useJobs } from '../contexts/JobContext';
import { useAuth } from '../contexts/AuthContext';

const JobDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getJobById, applyToJob, appliedJobs, getAssessmentForJob } = useJobs();
  const { user } = useAuth();
  
  if (!id) return <div>Job not found</div>;
  
  const job = getJobById(id);
  const assessment = getAssessmentForJob(id);
  const hasApplied = appliedJobs.includes(id);
  
  if (!job) return <div>Job not found</div>;

  const handleApply = () => {
    if (!hasApplied && user) {
      applyToJob(id, {
        jobId: id,
        candidateId: user.id,
        candidateName: user.name,
        candidateEmail: user.email,
        resume: user.resume || '',
        coverLetter: '',
        stage: 'applied',
        notes: []
      });
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="job-details-page">
      <div className="section-container">
        <div className="job-details-header">
          <Link to="/jobs" className="back-link">
            <ArrowLeft size={20} />
            Back to Jobs
          </Link>
          
          <div className="job-actions">
            <button className="btn btn-outline">
              <Bookmark size={18} />
              Save Job
            </button>
            <button className="btn btn-outline">
              <Share2 size={18} />
              Share
            </button>
          </div>
        </div>

        <div className="job-details-content">
          <div className="job-main-info">
            <div className="job-header">
              <div className="company-info">
                <img src={job.logo} alt={`${job.company} logo`} className="company-logo-large" />
                <div>
                  <h1 className="job-title">{job.title}</h1>
                  <h2 className="company-name">{job.company}</h2>
                  <div className="job-meta">
                    <span className="meta-item">
                      <MapPin size={16} />
                      {job.location}
                    </span>
                    <span className="meta-item">
                      <Clock size={16} />
                      {job.type}
                    </span>
                    <span className="meta-item">
                      <DollarSign size={16} />
                      {job.salary}
                    </span>
                    <span className="meta-item">
                      <Users size={16} />
                      {job.positions} positions available
                    </span>
                  </div>
                </div>
              </div>
              
              {job.featured && <div className="featured-badge-large">Featured Job</div>}
            </div>

            <div className="job-dates">
              <div className="date-item">
                <Calendar size={16} />
                <span>Posted: {formatDate(job.postedDate)}</span>
              </div>
              <div className="date-item">
                <Calendar size={16} />
                <span>Expires: {formatDate(job.expiryDate)}</span>
              </div>
            </div>

            <div className="job-summary-detailed">
              <h3>Job Summary</h3>
              <div className="summary-grid-detailed">
                <div className="summary-item-detailed">
                  <span className="summary-label">CTC Range:</span>
                  <span className="summary-value">{job.ctc}</span>
                </div>
                <div className="summary-item-detailed">
                  <span className="summary-label">Experience Required:</span>
                  <span className="summary-value">{job.experience}</span>
                </div>
                <div className="summary-item-detailed">
                  <span className="summary-label">Skills:</span>
                  <div className="skills-list-detailed">
                    {job.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="eligibility-section">
              <h3>Eligibility Criteria</h3>
              <ul className="eligibility-list">
                {job.eligibility.map((criteria, index) => (
                  <li key={index}>{criteria}</li>
                ))}
              </ul>
            </div>

            <div className="job-description-section">
              <h3>Job Description</h3>
              <p>{job.description}</p>
            </div>

            <div className="job-requirements-section">
              <h3>Requirements</h3>
              <ul className="requirements-list">
                {job.requirements.map((requirement, index) => (
                  <li key={index}>{requirement}</li>
                ))}
              </ul>
            </div>

            <div className="job-benefits-section">
              <h3>Benefits</h3>
              <ul className="benefits-list">
                {job.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </div>

            {assessment && (
              <div className="assessment-section">
                <h3>Assessment Required</h3>
                <div className="assessment-info">
                  <div className="assessment-details">
                    <h4>{assessment.title}</h4>
                    <p>{assessment.description}</p>
                    <div className="assessment-meta">
                      <span>
                        <Clock size={16} />
                        {assessment.timeLimit} minutes
                      </span>
                      <span>
                        <Award size={16} />
                        {assessment.questions.length} questions
                      </span>
                      <span>
                        <FileText size={16} />
                        {assessment.passingScore}% to pass
                      </span>
                    </div>
                  </div>
                  {user && user.role === 'jobseeker' && (
                    <Link 
                      to={`/assessment/${id}`}
                      className="btn btn-outline"
                    >
                      Take Assessment
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="job-sidebar">
            <div className="apply-section">
              {user ? (
                user.role === 'jobseeker' ? (
                  <button 
                    className={`btn ${hasApplied ? 'btn-success' : 'btn-primary'} btn-large`}
                    onClick={handleApply}
                    disabled={hasApplied}
                  >
                    {hasApplied ? 'Applied Successfully' : 'Apply Now'}
                  </button>
                ) : (
                  <div className="employer-notice">
                    <p>You're logged in as an employer. Switch to a job seeker account to apply for jobs.</p>
                  </div>
                )
              ) : (
                <div className="login-prompt">
                  <p>Please log in to apply for this job</p>
                  <Link to="/" className="btn btn-primary">Sign In</Link>
                </div>
              )}
            </div>

            <div className="job-summary">
              <h4>Job Summary</h4>
              <div className="summary-grid">
                <div className="summary-item">
                  <strong>Category:</strong>
                  <span>{job.category}</span>
                </div>
                <div className="summary-item">
                  <strong>Type:</strong>
                  <span>{job.type}</span>
                </div>
                <div className="summary-item">
                  <strong>Location:</strong>
                  <span>{job.location}</span>
                </div>
                <div className="summary-item">
                  <strong>Salary:</strong>
                  <span>{job.salary}</span>
                </div>
                <div className="summary-item">
                  <strong>CTC:</strong>
                  <span>{job.ctc}</span>
                </div>
                <div className="summary-item">
                  <strong>Experience:</strong>
                  <span>{job.experience}</span>
                </div>
                <div className="summary-item">
                  <strong>Positions:</strong>
                  <span>{job.positions}</span>
                </div>
                <div className="summary-item">
                  <strong>Posted:</strong>
                  <span>{formatDate(job.postedDate)}</span>
                </div>
              </div>
            </div>

            <div className="similar-jobs">
              <h4>Similar Jobs</h4>
              <div className="similar-jobs-list">
                <div className="similar-job-item">
                  <h5>Frontend Developer</h5>
                  <p>TechCorp • Remote • $80k/year</p>
                </div>
                <div className="similar-job-item">
                  <h5>UI/UX Designer</h5>
                  <p>DesignCo • New York • $70k/year</p>
                </div>
                <div className="similar-job-item">
                  <h5>Full Stack Developer</h5>
                  <p>StartupXYZ • California • $90k/year</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;