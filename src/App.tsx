import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { JobProvider } from './contexts/JobContext';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobCategories from './pages/JobCategories';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import JobDetails from './pages/JobDetails';
import PostJob from './pages/PostJob';
import JobManagement from './pages/JobManagement';
import CandidateTracking from './pages/CandidateTracking';
import AssessmentCreator from './pages/AssessmentCreator';
import AssessmentTaking from './pages/AssessmentTaking';
import Footer from './components/layout/Footer';
import './App.css';
import ScrollToTop from './components/layout/ScrollToTop';
import AssessmentPage from './pages/Assessment';
import AuthModal from './components/auth/AuthModal';

function AuthRoutes() {
  const navigate = useNavigate();

  return (
    <>
      <Routes>
        <Route
        path="/login"
        element={
          <AuthModal
            isOpen={true}
            mode="login"
            onClose={() => navigate('/')}
            onModeChange={(newMode) =>
              navigate(newMode === 'login' ? '/login' : '/register')
            }
          />
        }
      />

      <Route
        path="/register"
        element={
          <AuthModal
            isOpen={true}
            mode="register"
            onClose={() => navigate('/')}
            onModeChange={(newMode) =>
              navigate(newMode === 'login' ? '/login' : '/register')
            }
          />
        }
      />
      </Routes>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <JobProvider>
        <Router>
          <ScrollToTop />
          <div className="App">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/jobs" element={<Jobs />} />
                <Route path="/categories/:category" element={<JobCategories />} />
                <Route path="/jobs/:id" element={<JobDetails />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/post-job" element={<PostJob />} />
                <Route path="/job-management" element={<JobManagement />} />
                <Route path="/candidate-tracking" element={<CandidateTracking />} />
                <Route path="/assessment-creator/:jobId" element={<AssessmentCreator />} />
                <Route path="/assessment/:jobId" element={<AssessmentTaking />} />
                <Route path="/assessment" element={<AssessmentPage />} />

                <Route path="/*" element={<AuthRoutes />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </JobProvider>
    </AuthProvider>
  );
}

export default App;
