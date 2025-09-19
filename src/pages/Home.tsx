import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Users,
  FileText,
  Briefcase,
  Play,
  ArrowRight,
  Star,
} from "lucide-react";
import { useJobs } from "../contexts/JobContext";
import JobCard from "../components/jobs/JobCard";

const Home: React.FC = () => {
  const { jobs, categories } = useJobs();
  const featuredJobs = jobs.filter((job) => job.featured).slice(0, 6);

  useEffect(() => {
    // Animate elements on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(".animate-on-scroll");
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="floating-logos">
            <img
              src="https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=80"
              alt="Google"
              className="floating-logo"
            />
            <img
              src="https://images.pexels.com/photos/5077047/pexels-photo-5077047.jpeg?auto=compress&cs=tinysrgb&w=80"
              alt="Microsoft"
              className="floating-logo"
            />
            <img src="/amazon.png" alt="Amazon" className="floating-logo" />
            <img
              src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=80"
              alt="LinkedIn"
              className="floating-logo"
            />
          </div>
        </div>

        <div className="section-container hero-container">
          <div className="hero-content">
            <div className="hero-badge animate-on-scroll">
              <Briefcase size={20} />
              <span>No.1 HIRING PLATFORM</span>
            </div>

            <h1 className="hero-title animate-on-scroll">
              Search, Apply &<br />
              Get Your <span>Dream Job</span>
            </h1>

            <p className="hero-description animate-on-scroll">
              Your future starts here. Discover countless opportunities, take
              action by applying to jobs that match your skills and aspirations,
              and transform your career with TalentFlow.
            </p>

            <div className="hero-buttons animate-on-scroll">
              <Link to="/jobs" className="btn btn-primary">
                Browse Jobs
                <ArrowRight size={20} />
              </Link>
              <button className="play-button">
                <span className="play-icon">
                  <Play size={16} />
                </span>
                How It Works?
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="steps-section">
        <div className="section-container">
          <div className="section-header animate-on-scroll">
            <h2>
              Get Hired in 4 <span>Quick Easy Steps</span>
            </h2>
            <p>
              Follow Our Simple, Step-by-Step Guide to Quickly Land Your Dream
              Job and Start Your New Career Journey.
            </p>
          </div>

          <div className="steps-grid">
            <Link 
            to="/register"
              className="step-card animate-on-scroll"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="step-icon user">
                <Users size={24} />
              </div>
              <h4>Create an Account</h4>
              <p>
                Sign up with just a few clicks to unlock exclusive access to a
                world of job opportunities and landing your dream job. It's
                quick, easy, and completely free.
              </p>
            </Link>

            <Link
              to="/jobs"
              className="step-card animate-on-scroll"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="step-icon search">
                <Search size={24} />
              </div>
              <h4>Search Job</h4>
              <p>
                Dive into our job database tailored to match your skills and
                preferences. With our advanced search filters, finding the
                perfect job has never been easier.
              </p>
            </Link>

            <Link
              to="/profile"
              className="step-card animate-on-scroll"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="step-icon file">
                <FileText size={24} />
              </div>
              <h4>Upload CV/Resume</h4>
              <p>
                Showcase your experience by uploading your CV or resume. Let
                employers know why you're the perfect candidate for their job
                openings.
              </p>
            </Link>

            <Link
              to="/jobs"
              className="step-card animate-on-scroll"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="step-icon briefcase">
                <Briefcase size={24} />
              </div>
              <h4>Get Job</h4>
              <p>
                Take the final step towards your new career. Get ready to embark
                on your professional journey and secure the job you've been
                dreaming of.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Job Categories Section */}
      <section className="categories-section">
        <div className="section-container">
          <div className="section-header animate-on-scroll">
            <h2>
              <span>Countless Career Options</span> Are Waiting For You To
              Explore
            </h2>
            <p>
              Discover a World of Exciting Opportunities and Endless
              Possibilities, and Find the Perfect Career Path to Shape Your
              Future.
            </p>
          </div>

          <div className="categories-grid">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={`/categories/${category.id}`}
                className="category-card animate-on-scroll"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="category-icon">{category.icon}</div>
                <h4>{category.name}</h4>
                <p>{category.jobCount}+ jobs openings</p>
                <div className="category-hover-info">
                  <p>{category.description}</p>
                  <span>Avg. Salary: {category.averageSalary}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="categories-cta animate-on-scroll">
            <Link to="/jobs" className="btn btn-outline">
              View All Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="featured-jobs-section">
        <div className="section-container">
          <div className="section-header animate-on-scroll">
            <h2>
              <span>Latest & Top</span> Job Openings
            </h2>
            <p>
              Discover Exciting New Opportunities and High-Demand Positions
              Available Now in Top Industries and Companies
            </p>
          </div>

          <div className="jobs-grid">
            {featuredJobs.map((job, index) => (
              <div
                key={job.id}
                className="animate-on-scroll"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <JobCard job={job} />
              </div>
            ))}
          </div>

          <div className="jobs-cta animate-on-scroll">
            <Link to="/jobs" className="btn btn-primary">
              View All Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="section-container">
          <div className="section-header animate-on-scroll">
            <h2>
              What We <span>Offer</span>
            </h2>
            <p>
              Explore the Benefits and Services We Provide to Enhance Your Job
              Search and Career Success
            </p>
          </div>

          <div className="services-grid">
            <div className="service-card animate-on-scroll">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Job Recommendation"
              />
              <div className="service-content">
                <div className="service-number">01</div>
                <div className="service-details">
                  <h4>Job Recommendation</h4>
                  <p>
                    Personalized job matches tailored to your skills and
                    preferences
                  </p>
                </div>
              </div>
            </div>

            <div
              className="service-card animate-on-scroll"
              style={{ animationDelay: "0.2s" }}
            >
              <img
                src="https://images.pexels.com/photos/3184297/pexels-photo-3184297.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Portfolio Building"
              />
              <div className="service-content">
                <div className="service-number">02</div>
                <div className="service-details">
                  <h4>Create & Build Portfolio</h4>
                  <p>
                    Showcase your expertise with professional portfolio design
                  </p>
                </div>
              </div>
            </div>

            <div
              className="service-card animate-on-scroll"
              style={{ animationDelay: "0.4s" }}
            >
              <img
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Career Consultation"
              />
              <div className="service-content">
                <div className="service-number">03</div>
                <div className="service-details">
                  <h4>Career Consultation</h4>
                  <p>Receive expert advice to navigate your career path</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="section-container">
          <div className="section-header animate-on-scroll">
            <h2>
              What Our <span>Clients Say</span>
            </h2>
            <p>
              Read Testimonials and Success Stories from Our Satisfied Job
              Seekers and Employers
            </p>
          </div>

          <div className="testimonials-grid">
            {[
              {
                name: "Sarah Patel",
                role: "Graphic Designer",
                avatar:
                  "https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150",
                rating: 5,
                text: "Searching for a job can be overwhelming, but this platform made it simple and efficient. I uploaded my resume, applied to a few positions, and soon enough, I was hired!",
              },
              {
                name: "Michael Brown",
                role: "Recent Graduate",
                avatar:
                  "https://images.pexels.com/photos/3777946/pexels-photo-3777946.jpeg?auto=compress&cs=tinysrgb&w=150",
                rating: 4,
                text: "As a recent graduate, I was unsure where to start my job search. This website guided me through the process step by step. Everything was seamless!",
              },
              {
                name: "David Smith",
                role: "Software Engineer",
                avatar:
                  "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150",
                rating: 5,
                text: "Creating an account was a breeze, and I was amazed by the number of job opportunities available. I found the perfect position that aligned with my career goals.",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-card animate-on-scroll"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <img src={testimonial.avatar} alt={testimonial.name} />
                <p>"{testimonial.text}"</p>
                <div className="testimonial-rating">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < testimonial.rating ? "#FFD700" : "transparent"}
                      color="#FFD700"
                    />
                  ))}
                </div>
                <h5>{testimonial.name}</h5>
                <span>{testimonial.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
