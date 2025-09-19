import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Clock } from 'lucide-react';
import { useJobs, JobFilters } from '../contexts/JobContext';
import JobCard from '../components/jobs/JobCard';

const Jobs: React.FC = () => {
  const { jobs, searchJobs } = useJobs();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<JobFilters>({});
  const [filteredJobs, setFilteredJobs] = useState(jobs);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const results = searchJobs(query, filters);
    setFilteredJobs(results);
  }, [query, filters, jobs, searchJobs]);

  const categories = [...new Set(jobs.map(job => job.category))];
  const jobTypes = [...new Set(jobs.map(job => job.type))];
  const locations = [...new Set(jobs.map(job => job.location))];

  const handleFilterChange = (key: keyof JobFilters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value === 'all' ? undefined : value
    }));
  };

  return (
    <div className="jobs-page">
      <div className="jobs-hero">
        <div className="section-container">
          <h1>Find Your Dream Job</h1>
          <p>Discover thousands of opportunities from top companies</p>
          
          <div className="search-bar">
            <div className="search-input-group">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Job title, company, or keywords"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button 
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter />
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="section-container jobs-container">
        <div className="jobs-content">
          {showFilters && (
            <div className="filters-panel">
              <h3>Filter Jobs</h3>
              
              <div className="filter-group">
                <label>Category</label>
                <select 
                  value={filters.category || 'all'}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div className="filter-group">
                <label>Job Type</label>
                <select 
                  value={filters.type || 'all'}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                >
                  <option value="all">All Types</option>
                  {jobTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              
              <div className="filter-group">
                <label>Location</label>
                <select 
                  value={filters.location || 'all'}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                >
                  <option value="all">All Locations</option>
                  {locations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
          
          <div className="jobs-results">
            <div className="results-header">
              <h2>
                {filteredJobs.length} Job{filteredJobs.length !== 1 ? 's' : ''} Found
              </h2>
              <div className="results-info">
                <MapPin size={16} />
                <span>Worldwide</span>
                <Clock size={16} />
                <span>Updated daily</span>
              </div>
            </div>
            
            <div className="jobs-grid">
              {filteredJobs.map(job => (
                <JobCard key={job.id} job={job} showFullDetails />
              ))}
            </div>
            
            {filteredJobs.length === 0 && (
              <div className="no-results">
                <div className="no-results-content">
                  <Search size={48} />
                  <h3>No jobs found</h3>
                  <p>Try adjusting your search criteria or filters</p>
                  <button 
                    className="btn btn-primary"
                    onClick={() => {
                      setQuery('');
                      setFilters({});
                    }}
                  >
                    Clear Search
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;