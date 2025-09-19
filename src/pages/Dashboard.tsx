import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useJobs } from "../contexts/JobContext";
import {
  Briefcase,
  Users,
  TrendingUp,
  Calendar,
  Eye,
  MapPin,
} from "lucide-react";
import JobCard from "../components/jobs/JobCard";
import { Link } from "react-router-dom";

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { jobs, appliedJobs } = useJobs();
  const [activeTab, setActiveTab] = useState("overview");

  if (!user) return <div>Please log in to access the dashboard</div>;

  const userAppliedJobs = jobs.filter((job) => appliedJobs.includes(job.id));
  const employerJobs =
    user.role === "employer"
      ? jobs.filter((job) => job.company === user.company)
      : [];

  const stats =
    user.role === "jobseeker"
      ? {
          applied: appliedJobs.length,
          viewed: userAppliedJobs.length * 2,
          interviews: Math.floor(appliedJobs.length * 0.3),
          offers: Math.floor(appliedJobs.length * 0.1),
        }
      : {
          posted: employerJobs.length,
          applications: employerJobs.reduce(
            (acc, job) => acc + job.positions,
            0
          ),
          views: employerJobs.length * 15,
          hired: Math.floor(employerJobs.length * 2),
        };

  return (
    <div className="dashboard-page">
      <div className="section-container">
        <div className="dashboard-header">
          <div className="user-welcome">
            <img
              src={
                user.avatar ||
                `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`
              }
              alt={user.name}
              className="user-avatar-large"
            />
            <div>
              <h1>Welcome back, {user.name}!</h1>
              <p>
                {user.role === "jobseeker"
                  ? "Job Seeker"
                  : `Employer at ${user.company}`}
              </p>
            </div>
          </div>

          <div className="dashboard-date">
            <Calendar size={20} />
            <span>
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon briefcase">
              <Briefcase size={24} />
            </div>
            <div className="stat-info">
              <h3>{stats.applied || stats.posted}</h3>
              <p>
                {user.role === "jobseeker"
                  ? "Applications Sent"
                  : "Jobs Posted"}
              </p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon users">
              <Users size={24} />
            </div>
            <div className="stat-info">
              <h3>{stats.interviews || stats.applications}</h3>
              <p>
                {user.role === "jobseeker"
                  ? "Interviews"
                  : "Applications Received"}
              </p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon eye">
              <Eye size={24} />
            </div>
            <div className="stat-info">
              <h3>{stats.viewed || stats.views}</h3>
              <p>{user.role === "jobseeker" ? "Profile Views" : "Job Views"}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon trending">
              <TrendingUp size={24} />
            </div>
            <div className="stat-info">
              <h3>{stats.offers || stats.hired}</h3>
              <p>
                {user.role === "jobseeker" ? "Job Offers" : "Successful Hires"}
              </p>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="dashboard-tabs">
            <button
              className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
              onClick={() => setActiveTab("overview")}
            >
              Overview
            </button>
            <button
              className={`tab-btn ${activeTab === "jobs" ? "active" : ""}`}
              onClick={() => setActiveTab("jobs")}
            >
              {user.role === "jobseeker" ? "Applied Jobs" : "Posted Jobs"}
            </button>
            <button
              className={`tab-btn ${activeTab === "activity" ? "active" : ""}`}
              onClick={() => setActiveTab("activity")}
            >
              Recent Activity
            </button>
          </div>

          <div className="tab-content">
            {activeTab === "overview" && (
              <div className="overview-tab">
                <div className="overview-grid">
                  <div className="overview-section">
                    <h3>Quick Actions</h3>
                    <div className="quick-actions">
                      {user.role === "jobseeker" ? (
                        <>
                          <Link to="/profile" className="action-btn">
                            Update Profile
                          </Link>
                          <Link to="/profile" className="action-btn">
                            Upload Resume
                          </Link>
                          <Link to="/jobs" className="action-btn">
                            Browse Jobs
                          </Link>
                          <Link to="/assessment" className="action-btn">
                            Skill Assessment
                          </Link>
                        </>
                      ) : (
                        <>
                          <Link to="/post-job" className="action-btn">
                            Post New Job
                          </Link>
                          <Link to="/job-management" className="action-btn">
                            View Applications
                          </Link>
                          <Link to="/profile" className="action-btn">
                            Company Profile
                          </Link>
                          <Link to="/job-management" className="action-btn">
                            Manage Jobs
                          </Link>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="overview-section">
                    <h3>Recent Activity</h3>
                    <div className="activity-list">
                      <div className="activity-item">
                        <div className="activity-icon">
                          <Briefcase size={16} />
                        </div>
                        <div className="activity-content">
                          <p>Applied to Software Engineer position</p>
                          <span>2 hours ago</span>
                        </div>
                      </div>
                      <div className="activity-item">
                        <div className="activity-icon">
                          <Eye size={16} />
                        </div>
                        <div className="activity-content">
                          <p>Profile viewed by Google recruiter</p>
                          <span>1 day ago</span>
                        </div>
                      </div>
                      <div className="activity-item">
                        <div className="activity-icon">
                          <Users size={16} />
                        </div>
                        <div className="activity-content">
                          <p>Interview scheduled with Microsoft</p>
                          <span>3 days ago</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "jobs" && (
              <div className="jobs-tab">
                <div className="jobs-header">
                  <h3>
                    {user.role === "jobseeker"
                      ? `Applied Jobs (${userAppliedJobs.length})`
                      : `Posted Jobs (${employerJobs.length})`}
                  </h3>
                </div>

                <div className="jobs-list">
                  {user.role === "jobseeker"
                    ? userAppliedJobs.map((job) => (
                        <div key={job.id} className="applied-job-item">
                          <JobCard job={job} />
                          <div className="application-status">
                            <span className="status-badge status-pending">
                              Under Review
                            </span>
                            <span className="applied-date">
                              Applied {Math.floor(Math.random() * 7) + 1} days
                              ago
                            </span>
                          </div>
                        </div>
                      ))
                    : employerJobs.map((job) => (
                        <div key={job.id} className="posted-job-item">
                          <JobCard job={job} />
                          <div className="job-stats">
                            <div className="job-stat">
                              <span className="stat-number">
                                {Math.floor(Math.random() * 50) + 10}
                              </span>
                              <span className="stat-label">Applications</span>
                            </div>
                            <div className="job-stat">
                              <span className="stat-number">
                                {Math.floor(Math.random() * 200) + 50}
                              </span>
                              <span className="stat-label">Views</span>
                            </div>
                          </div>
                        </div>
                      ))}
                </div>

                {((user.role === "jobseeker" && userAppliedJobs.length === 0) ||
                  (user.role === "employer" && employerJobs.length === 0)) && (
                  <div className="empty-state">
                    <Briefcase size={48} />
                    <h4>
                      {user.role === "jobseeker"
                        ? "No applications yet"
                        : "No jobs posted yet"}
                    </h4>
                    <p>
                      {user.role === "jobseeker"
                        ? "Start exploring and applying to jobs that match your skills!"
                        : "Post your first job to start finding great candidates!"}
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "activity" && (
              <div className="activity-tab">
                <h3>Recent Activity</h3>
                <div className="activity-timeline">
                  <div className="activity-event">
                    <div className="activity-date">Today</div>
                    <div className="activity-details">
                      <div className="activity-item">
                        <MapPin size={16} />
                        <span>Profile viewed by recruiter from Amazon</span>
                        <span className="activity-time">2:30 PM</span>
                      </div>
                      <div className="activity-item">
                        <Briefcase size={16} />
                        <span>
                          Applied to Senior Developer position at Google
                        </span>
                        <span className="activity-time">10:15 AM</span>
                      </div>
                    </div>
                  </div>

                  <div className="activity-event">
                    <div className="activity-date">Yesterday</div>
                    <div className="activity-details">
                      <div className="activity-item">
                        <Users size={16} />
                        <span>Interview scheduled with Microsoft</span>
                        <span className="activity-time">3:45 PM</span>
                      </div>
                      <div className="activity-item">
                        <Eye size={16} />
                        <span>Resume downloaded by 3 companies</span>
                        <span className="activity-time">11:20 AM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
