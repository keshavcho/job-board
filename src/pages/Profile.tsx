import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Camera, Save, MapPin, Phone, Mail, Globe, Edit3 } from "lucide-react";

const Profile: React.FC = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "+1 (555) 123-4567",
    location: "New York, NY",
    website: "www.johndoe.dev",
    bio: "Experienced software developer with a passion for creating innovative solutions...",
    skills: ["React", "TypeScript", "Node.js", "Python", "AWS"],
    experience: [
      {
        title: "Senior Software Engineer",
        company: "TechCorp Inc.",
        duration: "2022 - Present",
        description: "Lead development of customer-facing web applications",
      },
      {
        title: "Software Engineer",
        company: "StartupXYZ",
        duration: "2020 - 2022",
        description: "Developed and maintained multiple React applications",
      },
    ],
    education: [
      {
        degree: "Bachelor of Science in Computer Science",
        school: "University of Technology",
        year: "2020",
      },
    ],
  });

  if (!user) return <div>Please log in to view your profile</div>;

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    // In a real app, this would save to a backend
    setIsEditing(false);
  };

  return (
    <div className="profile-page">
      <div className="section-container">
        <div className="profile-header">
          <div className="profile-avatar-section">
            <div className="profile-avatar-container">
              <img
                src={
                  formData.avatar ||
                  user.avatar ||
                  `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`
                }
                alt={user.name}
                className="profile-avatar"
              />
              <label htmlFor="avatar-upload" className="avatar-upload-btn">
                <Camera size={16} />
              </label>
              <input
                type="file"
                id="avatar-upload"
                accept="image/*"
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setFormData((prev) => ({
                        ...prev,
                        avatar: reader.result as string,
                      }));
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </div>
          </div>

          <div className="profile-info">
            <div className="profile-title">
              <h1>{user.name}</h1>
              <p className="user-role">
                {user.role === "jobseeker"
                  ? "Job Seeker"
                  : `Employer at ${user.company}`}
              </p>
            </div>

            <div className="profile-actions">
              {isEditing ? (
                <>
                  <button className="btn btn-primary" onClick={handleSave}>
                    <Save size={18} />
                    Save Changes
                  </button>
                  <button
                    className="btn btn-outline"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  className="btn btn-primary"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit3 size={18} />
                  Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="profile-content">
          <div className="profile-main">
            <div className="profile-section">
              <h3>Personal Information</h3>
              <div className="profile-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          handleInputChange("name", e.target.value)
                        }
                      />
                    ) : (
                      <p>{formData.name}</p>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Email</label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                      />
                    ) : (
                      <p>{formData.email}</p>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone</label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                      />
                    ) : (
                      <p>{formData.phone}</p>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Location</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) =>
                          handleInputChange("location", e.target.value)
                        }
                      />
                    ) : (
                      <p>{formData.location}</p>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label>Website</label>
                  {isEditing ? (
                    <input
                      type="url"
                      value={formData.website}
                      onChange={(e) =>
                        handleInputChange("website", e.target.value)
                      }
                    />
                  ) : (
                    <p>{formData.website}</p>
                  )}
                </div>

                <div className="form-group">
                  <label>Bio</label>
                  {isEditing ? (
                    <textarea
                      rows={4}
                      value={formData.bio}
                      onChange={(e) => handleInputChange("bio", e.target.value)}
                    />
                  ) : (
                    <p>{formData.bio}</p>
                  )}
                </div>
              </div>
            </div>

            {user.role === "jobseeker" && (
              <>
                <div className="profile-section">
                  <h3>Skills</h3>
                  <div className="skills-list">
                    {formData.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="profile-section">
                  <h3>Experience</h3>
                  <div className="experience-list">
                    {formData.experience.map((exp, index) => (
                      <div key={index} className="experience-item">
                        <div className="experience-header">
                          <h4>{exp.title}</h4>
                          <span className="experience-duration">
                            {exp.duration}
                          </span>
                        </div>
                        <h5>{exp.company}</h5>
                        <p>{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="profile-section">
                  <h3>Education</h3>
                  <div className="education-list">
                    {formData.education.map((edu, index) => (
                      <div key={index} className="education-item">
                        <h4>{edu.degree}</h4>
                        <div className="education-details">
                          <span>{edu.school}</span>
                          <span>{edu.year}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="profile-sidebar text-[#1F2937]">
            <div className="contact-info">
              <h4>Contact Information</h4>
              <div className="contact-list">
                <div className="contact-item">
                  <Mail size={16} />
                  <span>{formData.email}</span>
                </div>
                <div className="contact-item">
                  <Phone size={16} />
                  <span>{formData.phone}</span>
                </div>
                <div className="contact-item">
                  <MapPin size={16} />
                  <span>{formData.location}</span>
                </div>
                <div className="contact-item">
                  <Globe size={16} />
                  <span>{formData.website}</span>
                </div>
              </div>
            </div>

            <div className="profile-stats">
              <h4>Profile Statistics</h4>
              <div className="stats-list">
                <div className="stat-item">
                  <span className="stat-number">127</span>
                  <span className="stat-label">Profile Views</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">23</span>
                  <span className="stat-label">Applications</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">8</span>
                  <span className="stat-label">Interviews</span>
                </div>
              </div>
            </div>

            <div className="resume-section">
              <h4>Resume</h4>
              <div className="resume-actions">
                <label className="btn btn-outline cursor-pointer">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      console.log("selected file:", file);
                    }}
                    className="hidden"
                  />
                  Upload Resume
                </label>

                <button className="btn btn-primary">Download PDF</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
