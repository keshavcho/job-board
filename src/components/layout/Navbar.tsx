import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, Briefcase, PlusCircle, Users, Settings } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import AuthModal from '../auth/AuthModal';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleAuthClick = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-header">
            <Link to="/" className="logo">
              Talent<span>Flow</span>
            </Link>
            <button 
              className="menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          <div className={`nav-links ${isMenuOpen ? 'nav-links-open' : ''}`}>
            <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/jobs" onClick={() => setIsMenuOpen(false)}>Jobs</Link>
            
            {user ? (
              <>
                {user.role === 'employer' && (
                  <>
                    <Link to="/post-job" onClick={() => setIsMenuOpen(false)}>
                      <PlusCircle size={18} />
                      Post Job
                    </Link>
                    <Link to="/job-management" onClick={() => setIsMenuOpen(false)}>
                      <Settings size={18} />
                      Manage Jobs
                    </Link>
                    <Link to="/candidate-tracking" onClick={() => setIsMenuOpen(false)}>
                      <Users size={18} />
                      Candidates
                    </Link>
                  </>
                )}
                <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                  <Briefcase size={18} />
                  Dashboard
                </Link>
                <Link to="/profile" onClick={() => setIsMenuOpen(false)}>
                  <User size={18} />
                  Profile
                </Link>
                <button onClick={handleLogout} className="nav-logout-btn">
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <>
  <Link 
    to="/login"
    onClick={() => handleAuthClick('login')}
    className="nav-auth-btn nav-login-btn"
  >
    Login
  </Link>
  <Link 
    to="/register"
    onClick={() => handleAuthClick('register')}
    className="btn nav-register-btn"
  >
    Register
  </Link>
</>

            )}
          </div>
        </div>
      </nav>

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </>
  );
};

export default Navbar;