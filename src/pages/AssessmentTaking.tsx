import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useJobs } from '../contexts/JobContext';
import { Clock, AlertCircle, CheckCircle, Star } from 'lucide-react';
import { AssessmentAnswer } from '../types';

const AssessmentTaking: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const { user } = useAuth();
  const { getJobById, getAssessmentForJob } = useJobs();
  const navigate = useNavigate();

  const job = jobId ? getJobById(jobId) : null;
  const assessment = jobId ? getAssessmentForJob(jobId) : null;

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswer[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (assessment) {
      setTimeLeft(assessment.timeLimit * 60); // Convert to seconds
    }
  }, [assessment]);

  useEffect(() => {
    if (timeLeft > 0 && !isSubmitted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isSubmitted) {
      handleSubmit();
    }
  }, [timeLeft, isSubmitted]);

  if (!user || user.role !== 'jobseeker') {
    return <div>Access denied. Job seeker account required.</div>;
  }

  if (!job || !assessment) {
    return <div>Assessment not found</div>;
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId: string, answer: string | number) => {
    setAnswers(prev => {
      const existing = prev.find(a => a.questionId === questionId);
      if (existing) {
        return prev.map(a => a.questionId === questionId ? { ...a, answer } : a);
      }
      return [...prev, { questionId, answer }];
    });
  };

  const calculateScore = () => {
    let totalPoints = 0;
    let earnedPoints = 0;

    assessment.questions.forEach(question => {
      totalPoints += question.points;
      const userAnswer = answers.find(a => a.questionId === question.id);
      
      if (userAnswer && question.correctAnswer !== undefined) {
        if (userAnswer.answer === question.correctAnswer) {
          earnedPoints += question.points;
        }
      } else if (userAnswer && question.type === 'text') {
        // For text questions, give partial credit based on length and keywords
        const answerLength = userAnswer.answer.toString().length;
        if (answerLength > 50) {
          earnedPoints += Math.floor(question.points * 0.8);
        } else if (answerLength > 20) {
          earnedPoints += Math.floor(question.points * 0.6);
        }
      }
    });

    return Math.round((earnedPoints / totalPoints) * 100);
  };

  const handleSubmit = () => {
    const finalScore = calculateScore();
    setScore(finalScore);
    setIsSubmitted(true);
    
    // In a real app, this would save to backend
    console.log('Assessment submitted:', {
      assessmentId: assessment.id,
      candidateId: user.id,
      answers,
      score: finalScore,
      timeSpent: assessment.timeLimit * 60 - timeLeft
    });
  };

  const nextQuestion = () => {
    if (currentQuestion < assessment.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  if (isSubmitted) {
    return (
      <div className="assessment-result-page">
        <div className="section-container">
          <div className="result-card">
            <div className="result-icon">
              {score >= assessment.passingScore ? (
                <CheckCircle size={64} color="#10b981" />
              ) : (
                <AlertCircle size={64} color="#ef4444" />
              )}
            </div>
            
            <h1>Assessment Complete!</h1>
            <div className="score-display">
              <span className="score-number">{score}%</span>
              <span className="score-label">Your Score</span>
            </div>
            
            <div className="result-details">
              <p>
                {score >= assessment.passingScore 
                  ? `Congratulations! You've passed the assessment for ${job.title}.`
                  : `You scored ${score}%. The passing score is ${assessment.passingScore}%.`
                }
              </p>
              
              <div className="result-stats">
                <div className="result-stat">
                  <span>{assessment.questions.length}</span>
                  <span>Questions</span>
                </div>
                <div className="result-stat">
                  <span>{Math.floor((assessment.timeLimit * 60 - timeLeft) / 60)}</span>
                  <span>Minutes Used</span>
                </div>
                <div className="result-stat">
                  <span>{assessment.passingScore}%</span>
                  <span>Passing Score</span>
                </div>
              </div>
            </div>

            <div className="result-actions">
              <button onClick={() => navigate(`/jobs/${jobId}`)} className="btn btn-primary">
                Back to Job Details
              </button>
              <button onClick={() => navigate('/dashboard')} className="btn btn-outline">
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = assessment.questions[currentQuestion];
  const currentAnswer = answers.find(a => a.questionId === currentQ.id);

  return (
    <div className="assessment-taking-page">
      <div className="section-container">
        <div className="assessment-header">
          <div className="assessment-info">
            <h1>{assessment.title}</h1>
            <p>{job.title} at {job.company}</p>
          </div>
          
          <div className="assessment-timer">
            <Clock size={20} />
            <span className={timeLeft < 300 ? 'time-warning' : ''}>{formatTime(timeLeft)}</span>
          </div>
        </div>

        <div className="assessment-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${((currentQuestion + 1) / assessment.questions.length) * 100}%` }}
            ></div>
          </div>
          <span className="progress-text">
            Question {currentQuestion + 1} of {assessment.questions.length}
          </span>
        </div>

        <div className="question-card">
          <div className="question-header">
            <h3>Question {currentQuestion + 1}</h3>
            <span className="question-points">{currentQ.points} points</span>
          </div>

          <div className="question-content">
            <p className="question-text">{currentQ.question}</p>

            <div className="answer-section">
              {currentQ.type === 'multiple-choice' && (
                <div className="multiple-choice">
                  {currentQ.options?.map((option, index) => (
                    <label key={index} className="option-label">
                      <input
                        type="radio"
                        name={`question-${currentQ.id}`}
                        value={index}
                        checked={currentAnswer?.answer === index}
                        onChange={(e) => handleAnswerChange(currentQ.id, parseInt(e.target.value))}
                      />
                      <span className="option-text">{option}</span>
                    </label>
                  ))}
                </div>
              )}

              {currentQ.type === 'text' && (
                <textarea
                  rows={4}
                  value={currentAnswer?.answer || ''}
                  onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
                  placeholder="Type your answer here..."
                  className="text-answer"
                />
              )}

              {currentQ.type === 'rating' && (
                <div className="rating-answer">
                  <p>Rate from 1 to 5 stars:</p>
                  <div className="star-rating">
                    {[1, 2, 3, 4, 5].map(rating => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => handleAnswerChange(currentQ.id, rating)}
                        className={`star-btn ${(currentAnswer?.answer as number) >= rating ? 'active' : ''}`}
                      >
                        <Star size={24} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentQ.type === 'coding' && (
                <div className="coding-answer">
                  <textarea
                    rows={8}
                    value={currentAnswer?.answer || ''}
                    onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
                    placeholder="Write your code here..."
                    className="code-editor"
                    style={{ fontFamily: 'monospace' }}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="question-navigation">
            <button 
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className="btn btn-outline"
            >
              Previous
            </button>
            
            <div className="question-indicators">
              {assessment.questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`question-indicator ${index === currentQuestion ? 'active' : ''} ${
                    answers.find(a => a.questionId === assessment.questions[index].id) ? 'answered' : ''
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            {currentQuestion === assessment.questions.length - 1 ? (
              <button onClick={handleSubmit} className="btn btn-primary">
                Submit Assessment
              </button>
            ) : (
              <button onClick={nextQuestion} className="btn btn-primary">
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentTaking;