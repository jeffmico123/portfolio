import { useState, useEffect } from 'react'
import {
  Briefcase,
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Menu,
  X,
  ArrowRight,
  Code,
  Layout,
  Monitor,
  Smartphone,
  Award
} from 'lucide-react'


function App() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [typedRole, setTypedRole] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)

  const roles = ['UI/UX Designer', 'BSIT Student', 'Visual Designer', 'Figma Prototyper']
  const typingSpeed = 100
  const deletingSpeed = 50
  const delayBetweenRoles = 2000

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      
      // Active section highlighting
      const sections = ['home', 'about', 'qualifications', 'portfolio', 'skills', 'contact']
      const scrollPos = window.scrollY + 100
      
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Typing effect for the hero subtitle
  useEffect(() => {
    let timer
    const currentRole = roles[roleIndex]

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedRole(currentRole.substring(0, charIndex - 1))
        setCharIndex((prev) => prev - 1)
      }, deletingSpeed)
    } else {
      timer = setTimeout(() => {
        setTypedRole(currentRole.substring(0, charIndex + 1))
        setCharIndex((prev) => prev + 1)
      }, typingSpeed)
    }

    if (!isDeleting && charIndex === currentRole.length) {
      timer = setTimeout(() => setIsDeleting(true), delayBetweenRoles)
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }

    return () => clearTimeout(timer)
  }, [charIndex, isDeleting, roleIndex])

  const handleContactSubmit = (e) => {
    e.preventDefault()
    setFormSubmitted(true)
    setTimeout(() => {
      setFormSubmitted(false)
      e.target.reset()
    }, 4000)
  }

  const handleNavLinkClick = (sectionId) => {
    setMobileMenuOpen(false)
    const el = document.getElementById(sectionId)
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 70,
        behavior: 'smooth'
      })
    }
  }

  return (
    <div className="app-container">
      {/* Sticky Navigation Bar */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="nav-logo" onClick={(e) => { e.preventDefault(); handleNavLinkClick('home'); }}>
          <Code size={24} />
          <span>Jeff Mico.</span>
        </a>
        
        {/* Mobile menu trigger */}
        <button className="menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav>
          <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <li className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}>
              <a href="#home" onClick={(e) => { e.preventDefault(); handleNavLinkClick('home'); }}>Home</a>
            </li>
            <li className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}>
              <a href="#about" onClick={(e) => { e.preventDefault(); handleNavLinkClick('about'); }}>About</a>
            </li>
            <li className={`nav-link ${activeSection === 'qualifications' ? 'active' : ''}`}>
              <a href="#qualifications" onClick={(e) => { e.preventDefault(); handleNavLinkClick('qualifications'); }}>Qualifications</a>
            </li>
            <li className={`nav-link ${activeSection === 'portfolio' ? 'active' : ''}`}>
              <a href="#portfolio" onClick={(e) => { e.preventDefault(); handleNavLinkClick('portfolio'); }}>Works</a>
            </li>
            <li className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}>
              <a href="#skills" onClick={(e) => { e.preventDefault(); handleNavLinkClick('skills'); }}>Skills</a>
            </li>
            <li className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>
              <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavLinkClick('contact'); }}>Contact</a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="section hero-wrapper">
        <div className="hero-content">
          <span className="hero-welcome">Welcome to my universe</span>
          <h1 className="hero-name">Jeff Mico Guerra</h1>
          <div className="hero-role-wrapper">
            <span className="hero-role-prefix">I am a</span>
            <span className="hero-role">{typedRole}</span>
          </div>
          <p className="hero-desc">
            BSIT graduate of Davao del Norte State College (2023-2027) specialising in modern interface designs, UX strategy, and front-end development. I design clean interfaces that combine functionality with visual hierarchy.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary" onClick={(e) => { e.preventDefault(); handleNavLinkClick('contact'); }}>
              <span>Hire Now</span>
              <ArrowRight size={18} />
            </a>
            <a href="#portfolio" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); handleNavLinkClick('portfolio'); }}>
              <span>Recent Works</span>
            </a>
          </div>
        </div>
        
        <div style={{ position: 'relative', width: '100%', maxWidth: '440px', margin: '0 auto' }}>
          {/* Floating Badges */}
          <div className="floating-badge floating-badge-1 glass-panel">
            <Award size={18} className="svg-glow" style={{ color: 'var(--accent)' }} />
            <span>UI/UX Designer</span>
          </div>
          <div className="floating-badge floating-badge-2 glass-panel">
            <Code size={18} style={{ color: '#06b6d4' }} />
            <span>BSIT Graduate</span>
          </div>
          
          <div className="image-box">
            <img src="/hero.png" alt="Jeff Mico Guerra Persona Portrait" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <span className="section-subtitle">Discover my path</span>
        <h2 className="section-title">About Me</h2>
        <div className="about-wrapper">
          <div className="image-box" style={{ maxWidth: '440px', margin: '0 auto', width: '100%' }}>
            <img src="/about.png" alt="Jeff Mico Workspace Creative Lab" />
          </div>
          
          <div className="about-content">
            <h3 style={{ fontSize: '1.75rem', marginBottom: '16px', color: 'var(--text-primary)' }}>
              Hi, I am Jeff! An Aspiring UI/UX Specialist
            </h3>
            <p>
              I design systems that connect users with technology. Graduating with a Bachelor of Science in Information Technology (BSIT) from Davao del Norte State College, my educational journey has given me a deep understanding of software systems, combined with a passion for human-computer interaction, visual balance, and modern design tools.
            </p>
            <div className="about-info-grid">
              <div className="about-info-item">
                <span className="about-info-label">Name</span>
                <span className="about-info-value">Jeff Mico Guerra</span>
              </div>
              <div className="about-info-item">
                <span className="about-info-label">Email</span>
                <a href="mailto:jeffmico.guerra@dnsc.edu.ph" className="about-info-value" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
                  jeffmico.guerra@dnsc.edu.ph
                </a>
              </div>
              <div className="about-info-item">
                <span className="about-info-label">Education</span>
                <span className="about-info-value">BS in Information Technology</span>
              </div>
              <div className="about-info-item">
                <span className="about-info-label">College</span>
                <span className="about-info-value">Davao del Norte State College</span>
              </div>
              <div className="about-info-item">
                <span className="about-info-label">Timeline</span>
                <span className="about-info-value">2023 - 2027</span>
              </div>
              <div className="about-info-item">
                <span className="about-info-label">From</span>
                <span className="about-info-value">Panabo City, Philippines</span>
              </div>
            </div>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary" onClick={(e) => { e.preventDefault(); handleNavLinkClick('contact'); }}>
                <span>Download CV</span>
              </a>
              <a href="#portfolio" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); handleNavLinkClick('portfolio'); }}>
                <span>View My Work</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications Section */}
      <section id="qualifications" className="section">
        <span className="section-subtitle">My Journey</span>
        <h2 className="section-title">Qualifications</h2>
        <div className="qualification-wrapper">
          {/* Education Column */}
          <div>
            <h3 className="qualification-column-title">
              <GraduationCap size={24} />
              <span>Education Journey</span>
            </h3>
            <div className="timeline">
              <div className="timeline-item">
                <span className="timeline-dot"></span>
                <div className="timeline-card glass-panel">
                  <div className="timeline-header">
                    <span className="timeline-title">Bachelor of Science in Information Technology</span>
                    <span className="timeline-period">2023 - 2027</span>
                  </div>
                  <span className="timeline-org">Davao del Norte State College (DNSC)</span>
                  <p className="timeline-desc" style={{ marginTop: '12px' }}>
                    Major in Software Systems. Developed strong foundations in database management, system design, human-computer interaction, and software development methodologies. Active lead in design and frontend prototyping projects.
                  </p>
                </div>
              </div>
              <div className="timeline-item">
                <span className="timeline-dot"></span>
                <div className="timeline-card glass-panel">
                  <div className="timeline-header">
                    <span className="timeline-title">Senior High School - TVL ICT Strand</span>
                    <span className="timeline-period">2021 - 2023</span>
                  </div>
                  <span className="timeline-org">Panabo National High School</span>
                  <p className="timeline-desc" style={{ marginTop: '12px' }}>
                    Focused on computer programming and visual layout. Built introductory projects using HTML/CSS, basic Javascript, and visual design editors.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Experience Column */}
          <div>
            <h3 className="qualification-column-title">
              <Briefcase size={24} />
              <span>Professional Experience</span>
            </h3>
            <div className="timeline">
              <div className="timeline-item">
                <span className="timeline-dot"></span>
                <div className="timeline-card glass-panel">
                  <div className="timeline-header">
                    <span className="timeline-title">Freelance UI/UX Designer & Prototyper</span>
                    <span className="timeline-period">2025 - Present</span>
                  </div>
                  <span className="timeline-org">Self-employed</span>
                  <p className="timeline-desc" style={{ marginTop: '12px' }}>
                    Collaborated with regional clients and startup teams to craft high-fidelity wireframes, user flows, and interactive mockups. Built e-commerce concepts and corporate admin control panels.
                  </p>
                </div>
              </div>
              <div className="timeline-item">
                <span className="timeline-dot"></span>
                <div className="timeline-card glass-panel">
                  <div className="timeline-header">
                    <span className="timeline-title">UI/UX Design Lead (Capstone Project)</span>
                    <span className="timeline-period">2026</span>
                  </div>
                  <span className="timeline-org">DNSC Capstone Development Group</span>
                  <p className="timeline-desc" style={{ marginTop: '12px' }}>
                    Headed the user research, design system construction, and frontend prototype design for a collaborative legal document extraction platform. Conducted usability evaluations and visual audits.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Works Section */}
      <section id="portfolio" className="section">
        <span className="section-subtitle">My Creative Lab</span>
        <h2 className="section-title">Recent Works</h2>
        <div className="portfolio-grid">
          {/* Work 1 */}
          <div className="portfolio-card glass-panel">
            <div className="portfolio-img-box">
              <img src="/image.png" alt="E-Commerce Mobile App Interface Showcase" />
              <div className="portfolio-overlay">
                <a href="#contact" className="portfolio-view-btn" onClick={(e) => { e.preventDefault(); handleNavLinkClick('contact'); }}>
                  <span>View Details</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
            <div className="portfolio-info">
              <div className="portfolio-tags">
                <span className="portfolio-tag">Figma</span>
                <span className="portfolio-tag">UX Strategy</span>
                <span className="portfolio-tag">Mobile App</span>
              </div>
              <h3 className="portfolio-title">E-Commerce Mobile App</h3>
              <p className="portfolio-desc">
                A custom mobile e-commerce interface design focusing on card-based product layouts, a dark-themed UI system, and simple 3-step checkout flows optimized for mobile speed and micro-interactions.
              </p>
            </div>
          </div>

          {/* Work 2 */}
          <div className="portfolio-card glass-panel">
            <div className="portfolio-img-box">
              <img src="/image-copy.png" alt="Dashboard UI Portal Interface Showcase" />
              <div className="portfolio-overlay">
                <a href="#contact" className="portfolio-view-btn" onClick={(e) => { e.preventDefault(); handleNavLinkClick('contact'); }}>
                  <span>View Details</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
            <div className="portfolio-info">
              <div className="portfolio-tags">
                <span className="portfolio-tag">Web Dashboard</span>
                <span className="portfolio-tag">UI/UX Audit</span>
                <span className="portfolio-tag">Analytics</span>
              </div>
              <h3 className="portfolio-title">Dashboard UI Portal</h3>
              <p className="portfolio-desc">
                A premium, data-dense analytics panel layout created for enterprise administrators, featuring customizable data grids, graphical charts, and responsive side navigation structures in a sleek dark theme.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <span className="section-subtitle">Expertise & Tools</span>
        <h2 className="section-title">My Skills</h2>
        <div className="skills-grid">
          <div className="skill-card glass-panel">
            <div className="skill-header">
              <div className="skill-icon-wrapper">
                <Layout size={20} />
              </div>
              <span className="skill-name">Figma Prototyping</span>
            </div>
            <div className="skill-bar-bg">
              <div className="skill-bar-fill" style={{ width: '92%' }}></div>
            </div>
            <span className="skill-percentage">92%</span>
          </div>

          <div className="skill-card glass-panel">
            <div className="skill-header">
              <div className="skill-icon-wrapper">
                <Monitor size={20} />
              </div>
              <span className="skill-name">Responsive Web Design</span>
            </div>
            <div className="skill-bar-bg">
              <div className="skill-bar-fill" style={{ width: '88%' }}></div>
            </div>
            <span className="skill-percentage">88%</span>
          </div>

          <div className="skill-card glass-panel">
            <div className="skill-header">
              <div className="skill-icon-wrapper">
                <Code size={20} />
              </div>
              <span className="skill-name">HTML5 / Vanilla CSS</span>
            </div>
            <div className="skill-bar-bg">
              <div className="skill-bar-fill" style={{ width: '90%' }}></div>
            </div>
            <span className="skill-percentage">90%</span>
          </div>

          <div className="skill-card glass-panel">
            <div className="skill-header">
              <div className="skill-icon-wrapper">
                <Layout size={20} style={{ color: '#06b6d4' }} />
              </div>
              <span className="skill-name">UI Design Systems</span>
            </div>
            <div className="skill-bar-bg">
              <div className="skill-bar-fill" style={{ width: '85%' }}></div>
            </div>
            <span className="skill-percentage">85%</span>
          </div>

          <div className="skill-card glass-panel">
            <div className="skill-header">
              <div className="skill-icon-wrapper">
                <Smartphone size={20} />
              </div>
              <span className="skill-name">User Flow & Research</span>
            </div>
            <div className="skill-bar-bg">
              <div className="skill-bar-fill" style={{ width: '80%' }}></div>
            </div>
            <span className="skill-percentage">80%</span>
          </div>

          <div className="skill-card glass-panel">
            <div className="skill-header">
              <div className="skill-icon-wrapper">
                <Award size={20} />
              </div>
              <span className="skill-name">Adobe Creative Suite</span>
            </div>
            <div className="skill-bar-bg">
              <div className="skill-bar-fill" style={{ width: '75%' }}></div>
            </div>
            <span className="skill-percentage">75%</span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <span className="section-subtitle">Get in Touch</span>
        <h2 className="section-title">Contact Me</h2>
        <div className="contact-wrapper">
          <div className="contact-info">
            <h3 className="contact-info-title">Let's build something amazing together!</h3>
            <p>
              Have a project idea, want to talk about design systems, or interested in collaborating? Drop me a line or send me a message through the contact form!
            </p>
            
            <div className="contact-card glass-panel">
              <div className="contact-icon-wrapper">
                <Mail size={20} />
              </div>
              <div className="contact-detail">
                <span className="contact-label">Email Me</span>
                <a href="mailto:jeffmico.guerra@dnsc.edu.ph" className="contact-value">
                  jeffmico.guerra@dnsc.edu.ph
                </a>
              </div>
            </div>

            <div className="contact-card glass-panel">
              <div className="contact-icon-wrapper">
                <Phone size={20} />
              </div>
              <div className="contact-detail">
                <span className="contact-label">Call/Text</span>
                <span className="contact-value">+63 912 345 6789</span>
              </div>
            </div>

            <div className="contact-card glass-panel">
              <div className="contact-icon-wrapper">
                <MapPin size={20} />
              </div>
              <div className="contact-detail">
                <span className="contact-label">Location</span>
                <span className="contact-value">Panabo City, Davao del Norte, PH</span>
              </div>
            </div>
          </div>

          {/* Glassmorphism Contact Form */}
          <form className="contact-form glass-panel" onSubmit={handleContactSubmit}>
            <div className="form-group-row">
              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name</label>
                <input className="form-input" type="text" id="name" required placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input className="form-input" type="email" id="email" required placeholder="johndoe@example.com" />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="subject">Subject</label>
              <input className="form-input" type="text" id="subject" required placeholder="Project Collaboration" />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="message">Message</label>
              <textarea className="form-input" id="message" required placeholder="Hi Jeff, I would love to work with you on..."></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
              <span>Send Message</span>
              <ArrowRight size={18} />
            </button>

            {formSubmitted && (
              <div className="glass-panel" style={{ padding: '16px', borderColor: 'var(--accent)', background: 'var(--accent-glow)', borderRadius: '8px', color: 'var(--accent)', fontWeight: '600', textAlign: 'center', fontSize: '0.95rem' }}>
                Thank you! Your message has been sent successfully. Jeff will get back to you soon.
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-content">
          <div>
            <a href="#home" className="footer-logo" onClick={(e) => { e.preventDefault(); handleNavLinkClick('home'); }}>
              Jeff Mico.
            </a>
            <span className="footer-copyright" style={{ display: 'block', marginTop: '10px' }}>
              &copy; {new Date().getFullYear()} Jeff Mico Guerra. All rights reserved.
            </span>
          </div>
          
          <div className="footer-socials">
            <a href="https://linkedin.com/in/jeff-mico-guerra" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://github.com/jeffmico" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="GitHub">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
            <a href="https://facebook.com/jeffmico.guerra" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
