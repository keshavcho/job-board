import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useJobs } from '../contexts/JobContext';
import { Plus, Edit3, Archive, MoreVertical, CircleDot as DragHandleDots2, Eye, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const JobManagement: React.FC = () => {
  const { user } = useAuth();
  const { jobs, updateJob, archiveJob, reorderJobs, getApplicationsForJob } = useJobs();
  const [draggedJob, setDraggedJob] = useState<string | null>(null);
  const [editingJob, setEditingJob] = useState<string | null>(null);

  if (!user || user.role !== 'employer') {
    return <div>Access denied. Employer account required.</div>;
  }

  const employerJobs = jobs.filter(job => job.company === user.company).sort((a, b) => a.order - b.order);

  const handleDragStart = (e: React.DragEvent, jobId: string) => {
    setDraggedJob(jobId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetJobId: string) => {
    e.preventDefault();
    if (!draggedJob || draggedJob === targetJobId) return;

    const draggedIndex = employerJobs.findIndex(job => job.id === draggedJob);
    const targetIndex = employerJobs.findIndex(job => job.id === targetJobId);

    const newOrder = [...employerJobs];
    const [draggedItem] = newOrder.splice(draggedIndex, 1);
    newOrder.splice(targetIndex, 0, draggedItem);

    const reorderedIds = newOrder.map(job => job.id);
    reorderJobs(reorderedIds);
    setDraggedJob(null);
  };

  const handleQuickEdit = (jobId: string, field: string, value: string) => {
    updateJob(jobId, { [field]: value });
    setEditingJob(null);
  };

  const getStageColor = (stage: string) => {
    const colors = {
      applied: '#3b82f6',
      screening: '#f59e0b',
      assessment: '#8b5cf6',
      interview: '#06b6d4',
      'final-review': '#f97316',
      hired: '#10b981',
      rejected: '#ef4444'
    };
    return colors[stage as keyof typeof colors] || '#6b7280';
  };

  return (
    <div className="job-management-page">
      <div className="section-container">
        <div className="management-header">
          <div>
            <h1>Job Management</h1>
            <p>Manage your job postings, track applications, and hire top talent</p>
          </div>
          <Link to="/post-job" className="btn btn-primary">
            <Plus size={20} />
            Post New Job
          </Link>
        </div>

        <div className="management-stats">
          <div className="stat-card">
            <div className="stat-icon active">
              <Eye size={24} />
            </div>
            <div className="stat-info">
              <h3>{employerJobs.filter(job => !job.archived).length}</h3>
              <p>Active Jobs</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon applications">
              <Users size={24} />
            </div>
            <div className="stat-info">
              <h3>{employerJobs.reduce((acc, job) => acc + getApplicationsForJob(job.id).length, 0)}</h3>
              <p>Total Applications</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon archived">
              <Archive size={24} />
            </div>
            <div className="stat-info">
              <h3>{employerJobs.filter(job => job.archived).length}</h3>
              <p>Archived Jobs</p>
            </div>
          </div>
        </div>

        <div className="jobs-management-table">
          <div className="table-header">
            <h3>Your Job Postings</h3>
            <p>Drag and drop to reorder jobs</p>
          </div>

          <div className="jobs-list">
            {employerJobs.map(job => {
              const applications = getApplicationsForJob(job.id);
              const applicationsByStage = applications.reduce((acc, app) => {
                acc[app.stage] = (acc[app.stage] || 0) + 1;
                return acc;
              }, {} as Record<string, number>);

              return (
                <div
                  key={job.id}
                  className={`job-management-item ${job.archived ? 'archived' : ''}`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, job.id)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, job.id)}
                >
                  <div className="job-drag-handle">
                    <DragHandleDots2 size={20} />
                  </div>

                  <div className="job-basic-info">
                    <div className="job-title-section">
                      {editingJob === job.id ? (
                        <input
                          type="text"
                          defaultValue={job.title}
                          onBlur={(e) => handleQuickEdit(job.id, 'title', e.target.value)}
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              handleQuickEdit(job.id, 'title', (e.target as HTMLInputElement).value);
                            }
                          }}
                          autoFocus
                        />
                      ) : (
                        <h4 onClick={() => setEditingJob(job.id)}>{job.title}</h4>
                      )}
                      <div className="job-meta">
                        <span>{job.location}</span>
                        <span>{job.type}</span>
                        <span>{job.salary}</span>
                      </div>
                    </div>
                    
                    <div className="job-status">
                      {job.featured && <span className="featured-badge">Featured</span>}
                      {job.archived && <span className="archived-badge">Archived</span>}
                    </div>
                  </div>

                  <div className="job-applications">
                    <div className="applications-summary">
                      <span className="total-applications">{applications.length} Applications</span>
                      <div className="stage-indicators">
                        {Object.entries(applicationsByStage).map(([stage, count]) => (
                          <div
                            key={stage}
                            className="stage-indicator"
                            style={{ backgroundColor: getStageColor(stage) }}
                            title={`${count} in ${stage}`}
                          >
                            {count}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="job-actions">
                    <Link to={`/jobs/${job.id}`} className="action-btn view">
                      <Eye size={16} />
                    </Link>
                    <Link to={`/edit-job/${job.id}`} className="action-btn edit">
                      <Edit3 size={16} />
                    </Link>
                    <button 
                      onClick={() => archiveJob(job.id)}
                      className="action-btn archive"
                      disabled={job.archived}
                    >
                      <Archive size={16} />
                    </button>
                    <button className="action-btn more">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {employerJobs.length === 0 && (
            <div className="empty-jobs">
              <div className="empty-content">
                <Plus size={48} />
                <h3>No jobs posted yet</h3>
                <p>Start by posting your first job to attract top talent</p>
                <Link to="/post-job" className="btn btn-primary">Post Your First Job</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobManagement;