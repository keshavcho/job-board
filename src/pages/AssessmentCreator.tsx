import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useJobs } from '../contexts/JobContext';
import { Plus, Trash2, Save, Clock, Target } from 'lucide-react';
import { Assessment, AssessmentQuestion } from '../types';

const AssessmentCreator: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const { user } = useAuth();
  const { getJobById, createAssessment, getAssessmentForJob } = useJobs();
  const navigate = useNavigate();

  const job = jobId ? getJobById(jobId) : null;
  const existingAssessment = jobId ? getAssessmentForJob(jobId) : null;

  const [assessmentData, setAssessmentData] = useState<Omit<Assessment, 'id'>>({
    jobId: jobId || '',
    title: existingAssessment?.title || `${job?.title} Assessment`,
    description: existingAssessment?.description || 'Complete this assessment to demonstrate your skills for this position.',
    questions: existingAssessment?.questions || [
      {
        id: '1',
        question: 'What interests you most about this role?',
        type: 'text',
        points: 10
      }
    ],
    timeLimit: existingAssessment?.timeLimit || 30,
    passingScore: existingAssessment?.passingScore || 70,
    isActive: existingAssessment?.isActive ?? true
  });

  if (!user || user.role !== 'employer') {
    return <div>Access denied. Employer account required.</div>;
  }

  if (!job) {
    return <div>Job not found</div>;
  }

  const addQuestion = () => {
    const newQuestion: AssessmentQuestion = {
      id: Math.random().toString(36).substr(2, 9),
      question: '',
      type: 'multiple-choice',
      options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
      points: 10
    };

    setAssessmentData(prev => ({
      ...prev,
      questions: [...prev.questions, newQuestion]
    }));
  };

  const updateQuestion = (questionId: string, updates: Partial<AssessmentQuestion>) => {
    setAssessmentData(prev => ({
      ...prev,
      questions: prev.questions.map(q => 
        q.id === questionId ? { ...q, ...updates } : q
      )
    }));
  };

  const removeQuestion = (questionId: string) => {
    setAssessmentData(prev => ({
      ...prev,
      questions: prev.questions.filter(q => q.id !== questionId)
    }));
  };

  const addOption = (questionId: string) => {
    const question = assessmentData.questions.find(q => q.id === questionId);
    if (question && question.options) {
      updateQuestion(questionId, {
        options: [...question.options, `Option ${question.options.length + 1}`]
      });
    }
  };

  const updateOption = (questionId: string, optionIndex: number, value: string) => {
    const question = assessmentData.questions.find(q => q.id === questionId);
    if (question && question.options) {
      const newOptions = [...question.options];
      newOptions[optionIndex] = value;
      updateQuestion(questionId, { options: newOptions });
    }
  };

  const removeOption = (questionId: string, optionIndex: number) => {
    const question = assessmentData.questions.find(q => q.id === questionId);
    if (question && question.options && question.options.length > 2) {
      const newOptions = question.options.filter((_, index) => index !== optionIndex);
      updateQuestion(questionId, { options: newOptions });
    }
  };

  const handleSave = () => {
    createAssessment(assessmentData);
    navigate('/job-management');
  };

  return (
    <div className="assessment-creator-page">
      <div className="section-container">
        <div className="creator-header">
          <div>
            <h1>Create Assessment</h1>
            <p>Design a custom assessment for {job.title} position</p>
          </div>
          <button onClick={handleSave} className="btn btn-primary">
            <Save size={20} />
            Save Assessment
          </button>
        </div>

        <div className="assessment-form">
          <div className="form-section">
            <h3>Assessment Details</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label>Assessment Title</label>
                <input
                  type="text"
                  value={assessmentData.title}
                  onChange={(e) => setAssessmentData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter assessment title"
                />
              </div>
              
              <div className="form-group">
                <label>
                  <Clock size={16} />
                  Time Limit (minutes)
                </label>
                <input
                  type="number"
                  value={assessmentData.timeLimit}
                  onChange={(e) => setAssessmentData(prev => ({ ...prev, timeLimit: parseInt(e.target.value) }))}
                  min="5"
                  max="180"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Description</label>
                <textarea
                  rows={3}
                  value={assessmentData.description}
                  onChange={(e) => setAssessmentData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe what this assessment evaluates"
                />
              </div>
              
              <div className="form-group">
                <label>
                  <Target size={16} />
                  Passing Score (%)
                </label>
                <input
                  type="number"
                  value={assessmentData.passingScore}
                  onChange={(e) => setAssessmentData(prev => ({ ...prev, passingScore: parseInt(e.target.value) }))}
                  min="0"
                  max="100"
                />
              </div>
            </div>
          </div>

          <div className="questions-section">
            <div className="questions-header">
              <h3>Assessment Questions</h3>
              <button onClick={addQuestion} className="btn btn-outline">
                <Plus size={16} />
                Add Question
              </button>
            </div>

            <div className="questions-list">
              {assessmentData.questions.map((question, index) => (
                <div key={question.id} className="question-card">
                  <div className="question-header">
                    <span className="question-number">Question {index + 1}</span>
                    <div className="question-actions">
                      <select
                        value={question.type}
                        onChange={(e) => updateQuestion(question.id, { 
                          type: e.target.value as AssessmentQuestion['type'],
                          options: e.target.value === 'multiple-choice' ? ['Option 1', 'Option 2'] : undefined
                        })}
                      >
                        <option value="multiple-choice">Multiple Choice</option>
                        <option value="text">Text Answer</option>
                        <option value="rating">Rating Scale</option>
                        <option value="coding">Coding Challenge</option>
                      </select>
                      <button 
                        onClick={() => removeQuestion(question.id)}
                        className="remove-question-btn"
                        disabled={assessmentData.questions.length === 1}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="question-content">
                    <div className="form-group">
                      <label>Question</label>
                      <textarea
                        rows={2}
                        value={question.question}
                        onChange={(e) => updateQuestion(question.id, { question: e.target.value })}
                        placeholder="Enter your question here"
                      />
                    </div>

                    {question.type === 'multiple-choice' && (
                      <div className="options-section">
                        <label>Answer Options</label>
                        {question.options?.map((option, optionIndex) => (
                          <div key={optionIndex} className="option-input">
                            <input
                              type="text"
                              value={option}
                              onChange={(e) => updateOption(question.id, optionIndex, e.target.value)}
                              placeholder={`Option ${optionIndex + 1}`}
                            />
                            <button
                              type="button"
                              onClick={() => removeOption(question.id, optionIndex)}
                              className="remove-option-btn"
                              disabled={question.options!.length <= 2}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => addOption(question.id)}
                          className="add-option-btn"
                        >
                          + Add Option
                        </button>
                      </div>
                    )}

                    {question.type === 'rating' && (
                      <div className="rating-config">
                        <p>Rating scale: 1 to 5 stars</p>
                      </div>
                    )}

                    {question.type === 'coding' && (
                      <div className="coding-config">
                        <p>Candidates will have a code editor to write their solution</p>
                      </div>
                    )}

                    <div className="question-settings">
                      <div className="form-group">
                        <label>Points</label>
                        <input
                          type="number"
                          value={question.points}
                          onChange={(e) => updateQuestion(question.id, { points: parseInt(e.target.value) })}
                          min="1"
                          max="100"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="assessment-preview">
            <h3>Assessment Summary</h3>
            <div className="preview-stats">
              <div className="preview-stat">
                <span className="stat-number">{assessmentData.questions.length}</span>
                <span className="stat-label">Questions</span>
              </div>
              <div className="preview-stat">
                <span className="stat-number">{assessmentData.timeLimit}</span>
                <span className="stat-label">Minutes</span>
              </div>
              <div className="preview-stat">
                <span className="stat-number">{assessmentData.questions.reduce((sum, q) => sum + q.points, 0)}</span>
                <span className="stat-label">Total Points</span>
              </div>
              <div className="preview-stat">
                <span className="stat-number">{assessmentData.passingScore}%</span>
                <span className="stat-label">Passing Score</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentCreator;