import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useJobs } from '../contexts/JobContext';
import { MapPin, DollarSign, Users, Calendar, FileText, Building } from 'lucide-react';

const PostJob: React.FC = () => {
  const { user } = useAuth();
  const { addJob } = useJobs();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    category: 'Technology',
    type: 'Full Time' as 'Full Time' | 'Part Time' | 'Remote' | 'Contract',
    location: '',
    salary: '',
    positions: 1,
    description: '',
    requirements: [''],
    benefits: [''],
    expiryDate: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!user || user.role !== 'employer') {
    return <div>Access denied. Employer account required.</div>;
  }

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayChange = (field: 'requirements' | 'benefits', index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayItem = (field: 'requirements' | 'benefits') => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeArrayItem = (field: 'requirements' | 'benefits', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const jobData = {
        ...formData,
        company: user.company || 'Your Company',
        logo: user.avatar || '/amazon.png',
        featured: false,
        expiryDate: new Date(formData.expiryDate),
        requirements: formData.requirements.filter(req => req.trim() !== ''),
        benefits: formData.benefits.filter(benefit => benefit.trim() !== '')
      };

      addJob(jobData);
      navigate('/dashboard');
    } catch (error) {
      console.error('Error posting job:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="post-job-page">
      <div className="section-container">
        <div className="post-job-header">
          <h1>Post a New Job</h1>
          <p>Find the perfect candidate for your company</p>
        </div>

        <form onSubmit={handleSubmit} className="job-form">
          <div className="form-section">
            <h3>
              <Building size={20} />
              Job Information
            </h3>
            
            <div className="form-row">
              <div className="form-group">
                <label>Job Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="e.g. Senior Software Engineer"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                >
                  <option value="Technology">Technology</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                  <option value="Finance">Finance</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Education">Education</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Job Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => handleInputChange('type', e.target.value as any)}
                >
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Remote">Remote</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>
                  <MapPin size={16} />
                  Location
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="e.g. New York, NY"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  <DollarSign size={16} />
                  Salary
                </label>
                <input
                  type="text"
                  value={formData.salary}
                  onChange={(e) => handleInputChange('salary', e.target.value)}
                  placeholder="e.g. $80,000/Year"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>
                  <Users size={16} />
                  Number of Positions
                </label>
                <input
                  type="number"
                  value={formData.positions}
                  onChange={(e) => handleInputChange('positions', parseInt(e.target.value))}
                  min="1"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>
                <Calendar size={16} />
                Application Deadline
              </label>
              <input
                type="date"
                value={formData.expiryDate}
                onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>

          <div className="form-section">
            <h3>
              <FileText size={20} />
              Job Details
            </h3>
            
            <div className="form-group">
              <label>Job Description</label>
              <textarea
                rows={6}
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe the role, responsibilities, and what the candidate will be doing..."
                required
              />
            </div>

            <div className="form-group">
              <label>Requirements</label>
              {formData.requirements.map((req, index) => (
                <div key={index} className="array-input">
                  <input
                    type="text"
                    value={req}
                    onChange={(e) => handleArrayChange('requirements', index, e.target.value)}
                    placeholder="e.g. 3+ years of React experience"
                  />
                  {formData.requirements.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem('requirements', index)}
                      className="remove-btn"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('requirements')}
                className="add-btn"
              >
                + Add Requirement
              </button>
            </div>

            <div className="form-group">
              <label>Benefits</label>
              {formData.benefits.map((benefit, index) => (
                <div key={index} className="array-input">
                  <input
                    type="text"
                    value={benefit}
                    onChange={(e) => handleArrayChange('benefits', index, e.target.value)}
                    placeholder="e.g. Health insurance"
                  />
                  {formData.benefits.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem('benefits', index)}
                      className="remove-btn"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('benefits')}
                className="add-btn"
              >
                + Add Benefit
              </button>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="btn btn-outline"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Posting...' : 'Post Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob;