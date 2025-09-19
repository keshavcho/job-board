import React, { createContext, useContext, useState, useEffect } from 'react';
import { Job, Assessment, Application, ApplicationStage, JobCategory } from '../types';

export interface JobFilters {
  category?: string;
  type?: string;
  location?: string;
  salaryRange?: [number, number];
  experience?: string;
}

interface JobContextType {
  jobs: Job[];
  categories: JobCategory[];
  applications: Application[];
  assessments: Assessment[];
  searchJobs: (query: string, filters: JobFilters) => Job[];
  getJobById: (id: string) => Job | undefined;
  getJobsByCategory: (category: string) => Job[];
  addJob: (job: Omit<Job, 'id' | 'postedDate' | 'order'>) => void;
  updateJob: (id: string, updates: Partial<Job>) => void;
  archiveJob: (id: string) => void;
  reorderJobs: (jobIds: string[]) => void;
  applyToJob: (jobId: string, applicationData: Omit<Application, 'id' | 'appliedDate'>) => void;
  updateApplicationStage: (applicationId: string, stage: ApplicationStage) => void;
  getApplicationsForJob: (jobId: string) => Application[];
  getUserApplications: (userId: string) => Application[];
  appliedJobs: string[];
  createAssessment: (assessment: Omit<Assessment, 'id'>) => void;
  getAssessmentForJob: (jobId: string) => Assessment | undefined;
}

const JobContext = createContext<JobContextType | undefined>(undefined);

export const useJobs = () => {
  const context = useContext(JobContext);
  if (context === undefined) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
};

const mockCategories: JobCategory[] = [
  {
    id: 'technology',
    name: 'Technology',
    icon: '💻',
    description: 'Software development, IT, and tech innovation roles',
    jobCount: 1250,
    averageSalary: '$85,000',
    topSkills: ['React', 'Python', 'JavaScript', 'AWS', 'Node.js']
  },
  {
    id: 'design',
    name: 'Design',
    icon: '🎨',
    description: 'UI/UX, graphic design, and creative positions',
    jobCount: 420,
    averageSalary: '$65,000',
    topSkills: ['Figma', 'Adobe Creative Suite', 'UI/UX', 'Prototyping']
  },
  {
    id: 'marketing',
    name: 'Marketing',
    icon: '📢',
    description: 'Digital marketing, content, and brand management',
    jobCount: 680,
    averageSalary: '$58,000',
    topSkills: ['SEO', 'Google Analytics', 'Content Marketing', 'Social Media']
  },
  {
    id: 'sales',
    name: 'Sales',
    icon: '📊',
    description: 'Sales representatives, account management, and business development',
    jobCount: 890,
    averageSalary: '$62,000',
    topSkills: ['CRM', 'Lead Generation', 'Negotiation', 'Customer Relations']
  },
  {
    id: 'finance',
    name: 'Finance',
    icon: '💰',
    description: 'Financial analysis, accounting, and investment roles',
    jobCount: 340,
    averageSalary: '$72,000',
    topSkills: ['Excel', 'Financial Modeling', 'QuickBooks', 'Risk Analysis']
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    icon: '🏥',
    description: 'Medical professionals, nursing, and healthcare administration',
    jobCount: 560,
    averageSalary: '$68,000',
    topSkills: ['Patient Care', 'Medical Records', 'Healthcare Software']
  }
];

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: 'ENTNT',
    location: 'Greece',
    type: 'Full Time',
    salary: '$750/Year',
    ctc: '$75,000 - $95,000',
    eligibility: ['Bachelor\'s in Computer Science', '5+ years experience', 'Strong problem-solving skills'],
    experience: '5-8 years',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'Docker'],
    description: 'Lead the development of innovative product solutions, leveraging your expertise in engineering and product management to drive success.',
    requirements: ['5+ years of experience', 'React, Node.js', 'Team leadership', 'Problem solving'],
    benefits: ['Health insurance', 'Remote work', 'Stock options', 'Learning budget'],
    postedDate: new Date('2024-01-15'),
    expiryDate: new Date('2024-02-15'),
    category: 'technology',
    positions: 12,
    logo: '/amazon.png',
    featured: true,
    archived: false,
    order: 1
  },
  {
    id: '2',
    title: 'Project Manager',
    company: 'Google',
    location: 'USA',
    type: 'Full Time',
    salary: '$95,000/Year',
    ctc: '$90,000 - $120,000',
    eligibility: ['PMP Certification preferred', '3+ years project management', 'Agile methodology experience'],
    experience: '3-6 years',
    skills: ['Project Management', 'Agile', 'Scrum', 'Leadership', 'Communication'],
    description: 'Manage project timelines and budgets to ensure successful delivery of projects on schedule, while maintaining clear communication with stakeholders.',
    requirements: ['PMP certification', 'Agile methodology', '3+ years experience', 'Communication skills'],
    benefits: ['Comprehensive health coverage', 'Retirement plans', 'Flexible hours', 'Career development'],
    postedDate: new Date('2024-01-20'),
    expiryDate: new Date('2024-02-20'),
    category: 'technology',
    positions: 2,
    logo: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100',
    featured: false,
    archived: false,
    order: 2
  },
  {
    id: '3',
    title: 'UI/UX Designer',
    company: 'Adobe',
    location: 'Remote',
    type: 'Remote',
    salary: '$70,000/Year',
    ctc: '$65,000 - $85,000',
    eligibility: ['Bachelor\'s in Design or related field', '3+ years UI/UX experience', 'Portfolio required'],
    experience: '3-5 years',
    skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research', 'Design Systems'],
    description: 'Create intuitive and engaging user experiences for digital products, working closely with product teams.',
    requirements: ['3+ years UI/UX experience', 'Figma proficiency', 'Portfolio showcase', 'User research skills'],
    benefits: ['Remote work', 'Creative freedom', 'Adobe software license', 'Design conferences'],
    postedDate: new Date('2024-01-18'),
    expiryDate: new Date('2024-02-18'),
    category: 'design',
    positions: 5,
    logo: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=100',
    featured: true,
    archived: false,
    order: 3
  },
  {
    id: '4',
    title: 'Digital Marketing Specialist',
    company: 'HubSpot',
    location: 'Boston, MA',
    type: 'Full Time',
    salary: '$55,000/Year',
    ctc: '$50,000 - $65,000',
    eligibility: ['Bachelor\'s in Marketing', '2+ years digital marketing', 'Google Ads certification'],
    experience: '2-4 years',
    skills: ['SEO', 'Google Analytics', 'Content Marketing', 'Social Media', 'PPC'],
    description: 'Drive digital marketing campaigns and strategies to increase brand awareness and lead generation.',
    requirements: ['Digital marketing experience', 'SEO knowledge', 'Analytics tools', 'Content creation'],
    benefits: ['Marketing tools access', 'Professional development', 'Flexible schedule', 'Team events'],
    postedDate: new Date('2024-01-22'),
    expiryDate: new Date('2024-02-22'),
    category: 'marketing',
    positions: 8,
    logo: '/amazon.png',
    featured: false,
    archived: false,
    order: 4
  },
  {
    id: '5',
    title: 'Sales Representative',
    company: 'Salesforce',
    location: 'San Francisco, CA',
    type: 'Full Time',
    salary: '$60,000/Year',
    ctc: '$55,000 - $75,000 + Commission',
    eligibility: ['Bachelor\'s degree preferred', '1+ years sales experience', 'CRM software knowledge'],
    experience: '1-3 years',
    skills: ['CRM', 'Lead Generation', 'Negotiation', 'Customer Relations', 'Sales Analytics'],
    description: 'Drive revenue growth through prospecting, qualifying leads, and closing deals with enterprise clients.',
    requirements: ['Sales experience', 'CRM proficiency', 'Communication skills', 'Target achievement'],
    benefits: ['Commission structure', 'Sales training', 'Career advancement', 'Company car'],
    postedDate: new Date('2024-01-16'),
    expiryDate: new Date('2024-02-16'),
    category: 'sales',
    positions: 15,
    logo: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=100',
    featured: true,
    archived: false,
    order: 5
  },
  {
    id: '6',
    title: 'Financial Analyst',
    company: 'Goldman Sachs',
    location: 'New York, NY',
    type: 'Full Time',
    salary: '$80,000/Year',
    ctc: '$75,000 - $95,000',
    eligibility: ['Bachelor\'s in Finance/Economics', 'CFA preferred', 'Strong analytical skills'],
    experience: '2-5 years',
    skills: ['Financial Modeling', 'Excel', 'Bloomberg Terminal', 'Risk Analysis', 'Valuation'],
    description: 'Analyze financial data and market trends to provide investment recommendations and risk assessments.',
    requirements: ['Finance degree', 'Excel expertise', 'Analytical thinking', 'Attention to detail'],
    benefits: ['Competitive salary', 'Bonus structure', 'Professional training', 'Health benefits'],
    postedDate: new Date('2024-01-19'),
    expiryDate: new Date('2024-02-19'),
    category: 'finance',
    positions: 6,
    logo: 'https://images.pexels.com/photos/5077047/pexels-photo-5077047.jpeg?auto=compress&cs=tinysrgb&w=100',
    featured: false,
    archived: false,
    order: 6
  }
];

export const JobProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [applications, setApplications] = useState<Application[]>([]);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('talentflow_applied_jobs');
    if (stored) {
      setAppliedJobs(JSON.parse(stored));
    }

    const storedApplications = localStorage.getItem('talentflow_applications');
    if (storedApplications) {
      setApplications(JSON.parse(storedApplications));
    }

    const storedAssessments = localStorage.getItem('talentflow_assessments');
    if (storedAssessments) {
      setAssessments(JSON.parse(storedAssessments));
    }
  }, []);

  const searchJobs = (query: string, filters: JobFilters) => {
    return jobs.filter(job => {
      if (job.archived) return false;
      
      const matchesQuery = query === '' || 
        job.title.toLowerCase().includes(query.toLowerCase()) ||
        job.company.toLowerCase().includes(query.toLowerCase()) ||
        job.location.toLowerCase().includes(query.toLowerCase()) ||
        job.skills.some(skill => skill.toLowerCase().includes(query.toLowerCase()));

      const matchesCategory = !filters.category || job.category === filters.category;
      const matchesType = !filters.type || job.type === filters.type;
      const matchesLocation = !filters.location || job.location.toLowerCase().includes(filters.location.toLowerCase());
      const matchesExperience = !filters.experience || job.experience.includes(filters.experience);

      return matchesQuery && matchesCategory && matchesType && matchesLocation && matchesExperience;
    }).sort((a, b) => a.order - b.order);
  };

  const getJobById = (id: string) => {
    return jobs.find(job => job.id === id);
  };

  const getJobsByCategory = (category: string) => {
    return jobs.filter(job => job.category === category && !job.archived)
               .sort((a, b) => a.order - b.order);
  };

  const addJob = (jobData: Omit<Job, 'id' | 'postedDate' | 'order'>) => {
    const newJob: Job = {
      ...jobData,
      id: Math.random().toString(36).substr(2, 9),
      postedDate: new Date(),
      order: jobs.length + 1
    };
    setJobs(prev => [newJob, ...prev]);
  };

  const updateJob = (id: string, updates: Partial<Job>) => {
    setJobs(prev => prev.map(job => 
      job.id === id ? { ...job, ...updates } : job
    ));
  };

  const archiveJob = (id: string) => {
    setJobs(prev => prev.map(job => 
      job.id === id ? { ...job, archived: true } : job
    ));
  };

  const reorderJobs = (jobIds: string[]) => {
    setJobs(prev => {
      const reordered = [...prev];
      jobIds.forEach((id, index) => {
        const jobIndex = reordered.findIndex(job => job.id === id);
        if (jobIndex !== -1) {
          reordered[jobIndex].order = index + 1;
        }
      });
      return reordered.sort((a, b) => a.order - b.order);
    });
  };

  const applyToJob = (jobId: string, applicationData: Omit<Application, 'id' | 'appliedDate'>) => {
    const newApplication: Application = {
      ...applicationData,
      id: Math.random().toString(36).substr(2, 9),
      appliedDate: new Date(),
      stage: 'applied',
      notes: []
    };

    const updatedApplications = [...applications, newApplication];
    setApplications(updatedApplications);
    localStorage.setItem('talentflow_applications', JSON.stringify(updatedApplications));

    const updatedApplied = [...appliedJobs, jobId];
    setAppliedJobs(updatedApplied);
    localStorage.setItem('talentflow_applied_jobs', JSON.stringify(updatedApplied));
  };

  const updateApplicationStage = (applicationId: string, stage: ApplicationStage) => {
    const updatedApplications = applications.map(app =>
      app.id === applicationId ? { ...app, stage } : app
    );
    setApplications(updatedApplications);
    localStorage.setItem('talentflow_applications', JSON.stringify(updatedApplications));
  };

  const getApplicationsForJob = (jobId: string) => {
    return applications.filter(app => app.jobId === jobId);
  };

  const getUserApplications = (userId: string) => {
    return applications.filter(app => app.candidateId === userId);
  };

  const createAssessment = (assessmentData: Omit<Assessment, 'id'>) => {
    const newAssessment: Assessment = {
      ...assessmentData,
      id: Math.random().toString(36).substr(2, 9)
    };
    const updatedAssessments = [...assessments, newAssessment];
    setAssessments(updatedAssessments);
    localStorage.setItem('talentflow_assessments', JSON.stringify(updatedAssessments));
  };

  const getAssessmentForJob = (jobId: string) => {
    return assessments.find(assessment => assessment.jobId === jobId && assessment.isActive);
  };

  const value = {
    jobs,
    categories: mockCategories,
    applications,
    assessments,
    searchJobs,
    getJobById,
    getJobsByCategory,
    addJob,
    updateJob,
    archiveJob,
    reorderJobs,
    applyToJob,
    updateApplicationStage,
    getApplicationsForJob,
    getUserApplications,
    appliedJobs,
    createAssessment,
    getAssessmentForJob
  };

  return (
    <JobContext.Provider value={value}>
      {children}
    </JobContext.Provider>
  );
};