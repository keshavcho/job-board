export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full Time' | 'Part Time' | 'Remote' | 'Contract';
  salary: string;
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: Date;
  expiryDate: Date;
  category: string;
  positions: number;
  logo: string;
  featured: boolean;
  ctc: string;
  eligibility: string[];
  experience: string;
  skills: string[];
  archived: boolean;
  order: number;
}

export interface Assessment {
  id: string;
  jobId: string;
  title: string;
  description: string;
  questions: AssessmentQuestion[];
  timeLimit: number; // in minutes
  passingScore: number; // percentage
  isActive: boolean;
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'text' | 'coding' | 'rating';
  options?: string[];
  correctAnswer?: string | number;
  points: number;
}

export interface AssessmentSubmission {
  id: string;
  assessmentId: string;
  candidateId: string;
  answers: AssessmentAnswer[];
  score: number;
  completedAt: Date;
  timeSpent: number; // in minutes
}

export interface AssessmentAnswer {
  questionId: string;
  answer: string | number;
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  resume: string;
  coverLetter: string;
  appliedDate: Date;
  stage: ApplicationStage;
  assessmentScore?: number;
  notes: string[];
}

export type ApplicationStage = 
  | 'applied' 
  | 'screening' 
  | 'assessment' 
  | 'interview' 
  | 'final-review' 
  | 'hired' 
  | 'rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'jobseeker' | 'employer';
  avatar?: string;
  company?: string;
  skills?: string[];
  experience?: string;
  location?: string;
  phone?: string;
  resume?: string;
}

export interface JobCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  jobCount: number;
  averageSalary: string;
  topSkills: string[];
}