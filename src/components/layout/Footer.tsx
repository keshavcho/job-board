import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="section-container footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <Link to="/" className="footer-logo">
              Talent<span>Flow</span>
            </Link>
            <p>
              Our platform is designed to help you find the perfect job and
              achieve your professional dreams. Connect with top employers and
              take your career to the next level.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/jobs">Browse Jobs</Link></li>
              <li><Link to="/">About Us</Link></li>
              <li><Link to="/">How it Works</Link></li>
              <li><Link to="/">Testimonials</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>For Employers</h4>
            <ul className="footer-links">
              <li><Link to="/post-job">Post a Job</Link></li>
              <li><Link to="/">Browse Candidates</Link></li>
              <li><Link to="/">Pricing Plans</Link></li>
              <li><Link to="/">Company Registration</Link></li>
              <li><Link to="/">Employer Resources</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Resources</h4>
            <ul className="footer-links">
              <li><Link to="/">Career Advice</Link></li>
              <li><Link to="/">Resume Tips</Link></li>
              <li><Link to="/">Interview Guide</Link></li>
              <li><Link to="/">Salary Guide</Link></li>
              <li><Link to="/">Industry Reports</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <div className="contact-item">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <Mail size={16} />
                <span>info@talentflow.com</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>123 Business Ave, Suite 100<br />New York, NY 10001</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="section-container">
          <div className="footer-bottom-content">
            <p>&copy; 2024 TalentFlow. All rights reserved.</p>
            <div className="footer-bottom-links">
              <Link to="/">Privacy Policy</Link>
              <Link to="/">Terms of Service</Link>
              <Link to="/">Cookie Policy</Link>
              <Link to="/">GDPR</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;