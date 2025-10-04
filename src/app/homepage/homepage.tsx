'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import './homepage.css';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { value: "25+", label: "Learning Modules" },
    { value: "50+", label: "Hours of Content" },
    { value: "5", label: "Real Projects" },
    { value: "1000+", label: "Students Enrolled" }
  ];

  const features = [
    {
      icon: "fas fa-code",
      title: "From Basics to Advanced",
      description: "Start with fundamentals and progress to complex AI implementations with clear, structured learning paths"
    },
    {
      icon: "fas fa-laptop-code",
      title: "Hands-On Projects",
      description: "Build real-world applications with guided projects and code reviews from experienced developers"
    },
    {
      icon: "fas fa-users",
      title: "Community Support",
      description: "Join a community of aspiring AI developers, participate in discussions, and get your questions answered"
    },
    {
      icon: "fas fa-certificate",
      title: "Industry Recognition",
      description: "Earn a certificate valued by employers and add projects to your portfolio that demonstrate your skills"
    }
  ];

  const courseModules = [
    {
      number: "01",
      icon: "fas fa-comment-dots",
      title: "Prompt Engineering",
      description: "Master the art of crafting effective AI prompts for various applications and use cases",
      lessons: "12 lessons",
      duration: "4h 20m",
      progress: 75
    },
    {
      number: "02",
      icon: "fas fa-palette",
      title: "UI/UX Design for AI",
      description: "Design intuitive interfaces for AI applications that users love and trust",
      lessons: "15 lessons",
      duration: "6h 10m",
      progress: 40
    },
    {
      number: "03",
      icon: "fas fa-desktop",
      title: "Frontend Development",
      description: "Build responsive frontends for your AI projects using modern frameworks and tools",
      lessons: "18 lessons",
      duration: "8h 45m",
      progress: 25
    }
  ];

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setIsSubscribed(true);
        setEmail('');
      } else {
        alert('Failed to subscribe. Please try again.');
      }
    } catch (error) {
      console.error('Error subscribing:', error);
      alert('Failed to subscribe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">

      <nav className={`navbar ${scrollPosition > 50 ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">
            <i className="fas fa-brain"></i>
            <span>AI Mastery</span>
          </div>
          
          <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <div className="nav-main-links">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                <span className="nav-link-item">
                  <i className="fas fa-home"></i>
                  Home
                </span>
              </Link>
              <Link href="/courses" onClick={() => setMobileMenuOpen(false)}>
                {/* <span className="nav-link-item">
                  <i className="fas fa-book"></i>
                  Courses
                </span> */}
              </Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
                {/* <span className="nav-link-item">
                  <i className="fas fa-info-circle"></i>
                  About
                </span> */}
              </Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                {/* <span className="nav-link-item">
                  <i className="fas fa-envelope"></i>
                  Contact
                </span> */}
              </Link>
            </div>
            
            <div className="nav-auth-section">
              {/* <div className="auth-buttons">
                <button className="btn-login">
                  <i className="fas fa-sign-in-alt"></i>
                  <span>Login</span>
                </button>
                <button className="btn-signup">
                  <i className="fas fa-user-plus"></i>
                  <span>Sign Up</span>
                </button>
              </div> */}
              
              <div className="nav-cta-mobile">
                <button className="btn-cta-small">
                  <span>Start Learning</span>
                  <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
          
          <div className="nav-actions">
            <div className="nav-search">
              <i className="fas fa-search"></i>
            </div>
            <div className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <div className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="nav-progress">
          <div 
            className="nav-progress-bar" 
            style={{ width: `${Math.min(100, (scrollPosition / 500) * 100)}%` }}
          ></div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="badge">
            <span>New Cohort Starting Soon</span>
          </div>
          <h1>Master AI Development <span className="gradient-text">From Scratch</span></h1>
          <p>Learn prompt engineering, UI/UX design, frontend and backend development through our comprehensive 25+ module course designed by industry experts</p>
          <div className="hero-buttons">
            {/* <button className="btn-primary">
              <span>Explore Courses</span>
              <i className="fas fa-arrow-right"></i>
            </button> */}
            {/* <button className="btn-secondary">
              <i className="fas fa-play-circle"></i>
              <span>Watch Free Intro</span>
            </button> */}
          </div>
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-image">
          <div className="ai-visual">
            <div className="floating-card card-1">
              <i className="fas fa-code"></i>
              <span>Prompt Engineering</span>
            </div>
            <div className="floating-card card-2">
              <i className="fas fa-paint-brush"></i>
              <span>UI/UX Design</span>
            </div>
            <div className="floating-card card-3">
              <i className="fas fa-server"></i>
              <span>Backend</span>
            </div>
            <div className="main-visual">
              <i className="fas fa-robot"></i>
              <div className="pulsating-circle"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="partners">
        <p>Trusted by developers at</p>
        <div className="partners-grid">
          <div className="partner-logo">Google</div>
          <div className="partner-logo">Microsoft</div>
          <div className="partner-logo">Amazon</div>
          <div className="partner-logo">Meta</div>
          <div className="partner-logo">Netflix</div>
        </div>
      </section>

      <section className="features">
        <div className="section-header">
          <h2>Why Learn <span className="gradient-text">With Us</span></h2>
          <p>Comprehensive curriculum designed by industry experts with real-world applications</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <div className="feature-link">
                <span>Explore</span>
                <i className="fas fa-arrow-right"></i>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="courses-preview">
        <div className="section-header">
          <h2>Course <span className="gradient-text">Modules</span></h2>
          <p>25+ comprehensive modules covering all aspects of AI development</p>
        </div>
        <div className="courses-grid">
          {courseModules.map((module, index) => (
            <div key={index} className="course-card">
              <div className="course-number">{module.number}</div>
              <div className="course-icon">
                <i className={module.icon}></i>
              </div>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <div className="progress-bar">
                <div className="progress-fill" style={{width: `${module.progress}%`}}></div>
              </div>
              <div className="course-meta">
                <span><i className="fas fa-video"></i> {module.lessons}</span>
                <span><i className="fas fa-clock"></i> {module.duration}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="view-all">
          {/* <button className="btn-outline">
            <span>View All Modules</span>
            <i className="fas fa-arrow-right"></i>
          </button> */}
        </div>
      </section>

      <section className="email-section">
        <div className="section-header">
          <h2>Stay Updated with AI Trends</h2>
          <p>Get weekly insights, course updates, and exclusive AI development tips</p>
        </div>
        <div className="email-container">
          {isSubscribed ? (
            <div className="success-message">
              <i className="fas fa-check-circle"></i>
              <h3>Thank You for Subscribing!</h3>
              <p>We have sent a confirmation email. Check your inbox for our welcome package.</p>
            </div>
          ) : (
            <form className="email-form" onSubmit={handleEmailSubmit}>
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="email-input"
                  required
                />
                <button type="submit" className="subscribe-btn" disabled={isLoading}>
                  {isLoading ? (
                    <i className="fas fa-spinner fa-spin"></i>
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <i className="fas fa-paper-plane"></i>
                    </>
                  )}
                </button>
              </div>
              <p className="email-note">No spam ever. Unsubscribe at any time.</p>
            </form>
          )}
          <div className="email-stats">
            <div className="email-stat">
              <i className="fas fa-users"></i>
              <div>
                <div className="number">5,000+</div>
                <div className="label">Subscribers</div>
              </div>
            </div>
            <div className="email-stat">
              <i className="fas fa-envelope-open"></i>
              <div>
                <div className="number">98%</div>
                <div className="label">Open Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Start Your AI Journey <span className="gradient-text">Today</span></h2>
          <p>Join thousands of students learning AI development with our comprehensive curriculum</p>
          <button className="btn-cta">
            <span>Enroll Now</span>
            <i className="fas fa-arrow-right"></i>
          </button>
          <div className="cta-stats">
            <div className="cta-stat">
              <i className="fas fa-user-graduate"></i>
              <div>
                <div className="number">1,240+</div>
                <div className="label">Active Students</div>
              </div>
            </div>
            <div className="cta-stat">
              <i className="fas fa-star"></i>
              <div>
                <div className="number">4.9/5</div>
                <div className="label">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-wave">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
          </svg>
        </div>
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <div className="logo">
                <div className="logo-icon">
                  <i className="fas fa-brain"></i>
                </div>
                <span>AI Mastery</span>
              </div>
              <p className="footer-description">
                Empowering developers with comprehensive AI education through hands-on projects and industry-relevant curriculum.
              </p>
              <div className="social-icons">
                <a href="#" className="social-link">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="social-link">
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="#" className="social-link">
                  <i className="fab fa-github"></i>
                </a>
                <a href="#" className="social-link">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
            <div className="footer-links-grid">
              <div className="footer-links-column">
                <h4>Courses</h4>
                <ul>
                  <li><a href="#"><i className="fas fa-arrow-right"></i>AI Fundamentals</a></li>
                  <li><a href="#"><i className="fas fa-arrow-right"></i>Prompt Engineering</a></li>
                  <li><a href="#"><i className="fas fa-arrow-right"></i>Frontend Development</a></li>
                  <li><a href="#"><i className="fas fa-arrow-right"></i>Backend Integration</a></li>
                </ul>
              </div>
              <div className="footer-links-column">
                <h4>Resources</h4>
                <ul>
                  <li><a href="#"><i className="fas fa-arrow-right"></i>Documentation</a></li>
                  <li><a href="#"><i className="fas fa-arrow-right"></i>Tutorials</a></li>
                  <li><a href="#"><i className="fas fa-arrow-right"></i>Blog</a></li>
                  <li><a href="#"><i className="fas fa-arrow-right"></i>Community</a></li>
                </ul>
              </div>
              <div className="footer-links-column">
                <h4>Company</h4>
                <ul>
                  <li><a href="#"><i className="fas fa-arrow-right"></i>About Us</a></li>
                  <li><a href="#"><i className="fas fa-arrow-right"></i>Careers</a></li>
                  <li><a href="#"><i className="fas fa-arrow-right"></i>Contact</a></li>
                  <li><a href="#"><i className="fas fa-arrow-right"></i>Privacy Policy</a></li>
                </ul>
              </div>
              <div className="footer-newsletter">
                <h4>Newsletter</h4>
                <p>Get the latest AI insights and course updates delivered to your inbox.</p>
                <div className="input-group">
                  <input type="email" placeholder="Your email address" className="newsletter-input" />
                  <button type="submit" className="newsletter-btn">
                    <i className="fas fa-paper-plane"></i>
                  </button>
                </div>
                <div className="download-app">
                  <p>Download Our App</p>
                  <div className="app-badges">
                    <a href="#" className="app-badge">
                      <i className="fab fa-apple"></i>
                      <span>App Store</span>
                    </a>
                    <a href="#" className="app-badge">
                      <i className="fab fa-google-play"></i>
                      <span>Play Store</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <div className="copyright">
                <p>&copy; 2024 AI Mastery. All rights reserved.</p>
              </div>
              <div className="footer-legal">
                <div className="legal-links">
                  <a href="#">Privacy Policy</a>
                  <a href="#">Terms of Service</a>
                  <a href="#">Cookie Policy</a>
                </div>
                <div className="language-selector">
                  <span>Language:</span>
                  <select className="language-dropdown">
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}