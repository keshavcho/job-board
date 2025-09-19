import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useJobs } from '../contexts/JobContext';
import { User, Mail, Phone, Calendar, FileText, ChevronRight, Star } from 'lucide-react';
import { Application, ApplicationStage } from '../types';

const CandidateTracking: React.FC = () => {
  const { user } = useAuth();
  const { jobs, applications, updateApplicationStage, getApplicationsForJob } = useJobs();
  const [selectedJob, setSelectedJob] = useState<string>('');
  const [selectedStage, setSelectedStage] = useState<ApplicationStage | 'all'>('all');

  if (!user || user.role !== 'employer') {
    return <div>Access denied. Employer account required.</div>;
  }

  const employerJobs = jobs.filter(job => job.company === user.company);
  const allApplications = employerJobs.flatMap(job => 
    getApplicationsForJob(job.id).map(app => ({
      ...app,
      jobTitle: job.title
    }))
  );

  const filteredApplications = allApplications.filter(app => {
    const matchesJob = !selectedJob || app.jobId === selectedJob;
    const matchesStage = selectedStage === 'all' || app.stage === selectedStage;
    return matchesJob && matchesStage;
  });

  const stages: { value: ApplicationStage; label: string; color: string }[] = [
    { value: 'applied', label: 'Applied', color: '#3b82f6' },
    { value: 'screening', label: 'Screening', color: '#f59e0b' },
    { value: 'assessment', label: 'Assessment', color: '#8b5cf6' },
    { value: 'interview', label: 'Interview', color: '#06b6d4' },
    { value: 'final-review', label: 'Final Review', color: '#f97316' },
    { value: 'hired', label: 'Hired', color: '#10b981' },
    { value: 'rejected', label: 'Rejected', color: '#ef4444' }
  ];

  const getStageInfo = (stage: ApplicationStage) => {
    return stages.find(s => s.value === stage) || stages[0];
  };

  const handleStageChange = (applicationId: string, newStage: ApplicationStage) => {
    updateApplicationStage(applicationId, newStage);
  };

  const getApplicationStats = () => {
    const stats = stages.map(stage => ({
      ...stage,
      count: allApplications.filter(app => app.stage === stage.value).length
    }));
    return stats;
  };

  return (
    <div className="candidate-tracking-page">
      <div className="section-container">
        <div className="tracking-header">
          <h1>Candidate Tracking</h1>
          <p>Manage applications and track candidate progress through your hiring pipeline</p>
        </div>

        <div className="tracking-stats">
          {getApplicationStats().map(stat => (
            <div key={stat.value} className="tracking-stat-card">
              <div className="stat-indicator" style={{ backgroundColor: stat.color }}></div>
              <div className="stat-content">
                <h3>{stat.count}</h3>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="tracking-filters">
          <div className="filter-group">
            <label>Filter by Job:</label>
            <select 
              value={selectedJob}
              onChange={(e) => setSelectedJob(e.target.value)}
            >
              <option value="">All Jobs</option>
              {employerJobs.map(job => (
                <option key={job.id} value={job.id}>{job.title}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Filter by Stage:</label>
            <select 
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value as ApplicationStage | 'all')}
            >
              <option value="all">All Stages</option>
              {stages.map(stage => (
                <option key={stage.value} value={stage.value}>{stage.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="applications-pipeline">
          <h3>Applications Pipeline ({filteredApplications.length})</h3>
          
          <div className="pipeline-board">
            {stages.map(stage => {
              const stageApplications = filteredApplications.filter(app => app.stage === stage.value);
              
              return (
                <div key={stage.value} className="pipeline-column">
                  <div className="column-header" style={{ borderTopColor: stage.color }}>
                    <h4>{stage.label}</h4>
                    <span className="count">{stageApplications.length}</span>
                  </div>
                  
                  <div className="column-content">
                    {stageApplications.map(application => (
                      <div key={application.id} className="application-card">
                        <div className="candidate-info">
                          <div className="candidate-avatar">
                            <User size={20} />
                          </div>
                          <div className="candidate-details">
                            <h5>{application.candidateName}</h5>
                            <p>{application.jobTitle}</p>
                            <div className="candidate-meta">
                              <span>
                                <Calendar size={12} />
                                {application.appliedDate.toLocaleDateString()}
                              </span>
                              {application.assessmentScore && (
                                <span className="assessment-score">
                                  <Star size={12} />
                                  {application.assessmentScore}%
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="application-actions">
                          <button className="contact-btn" title="Contact">
                            <Mail size={14} />
                          </button>
                          <button className="view-btn" title="View Details">
                            <FileText size={14} />
                          </button>
                        </div>

                        <div className="stage-progression">
                          <select
                            value={application.stage}
                            onChange={(e) => handleStageChange(application.id, e.target.value as ApplicationStage)}
                            className="stage-select"
                          >
                            {stages.map(s => (
                              <option key={s.value} value={s.value}>{s.label}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
                    
                    {stageApplications.length === 0 && (
                      <div className="empty-stage">
                        <p>No candidates in this stage</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="detailed-applications">
          <h3>Detailed Application List</h3>
          
          <div className="applications-table">
            <div className="table-header">
              <div>Candidate</div>
              <div>Job Position</div>
              <div>Applied Date</div>
              <div>Current Stage</div>
              <div>Score</div>
              <div>Actions</div>
            </div>
            
            {filteredApplications.map(application => {
              const stageInfo = getStageInfo(application.stage);
              
              return (
                <div key={application.id} className="table-row">
                  <div className="candidate-cell">
                    <div className="candidate-avatar">
                      <User size={16} />
                    </div>
                    <div>
                      <h5>{application.candidateName}</h5>
                      <p>{application.candidateEmail}</p>
                    </div>
                  </div>
                  
                  <div className="job-cell">
                    <h5>{application.jobTitle}</h5>
                  </div>
                  
                  <div className="date-cell">
                    {application.appliedDate.toLocaleDateString()}
                  </div>
                  
                  <div className="stage-cell">
                    <span 
                      className="stage-badge"
                      style={{ backgroundColor: stageInfo.color }}
                    >
                      {stageInfo.label}
                    </span>
                  </div>
                  
                  <div className="score-cell">
                    {application.assessmentScore ? (
                      <span className="score">{application.assessmentScore}%</span>
                    ) : (
                      <span className="no-score">-</span>
                    )}
                  </div>
                  
                  <div className="actions-cell">
                    <button className="action-btn">
                      <Mail size={14} />
                    </button>
                    <button className="action-btn">
                      <Phone size={14} />
                    </button>
                    <button className="action-btn">
                      <FileText size={14} />
                    </button>
                    <button className="action-btn">
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredApplications.length === 0 && (
            <div className="no-applications">
              <Users size={48} />
              <h3>No applications found</h3>
              <p>No candidates have applied for the selected criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateTracking;