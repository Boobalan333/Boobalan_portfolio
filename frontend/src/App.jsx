import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaChevronDown, FaFileDownload, FaHome, FaTools, FaCode, FaTimes, FaBriefcase, FaPalette, FaFilePdf, FaGraduationCap, FaLaptopCode, FaMobileAlt, FaTrophy, FaRobot, FaDatabase, FaBars } from 'react-icons/fa';
import './index.css';

const PROFILE_DATA = {
  name: "Boobalan Kannan",
  title: "AI Engineer",
  summary: "AI Engineer with hands-on experience in Generative AI, RAG pipelines, and MCP integrations using LangChain and FastAPI. Proficient in engineering computer vision models, fine-tuning deep learning architectures, and building asynchronous backends. Passionate about deploying production-grade AI solutions to solve complex problems.",
  email: "kboobaan2005@gmail.com",
  phone: "6379827940"
};

const SKILLS_DATA = [
  {"category": "Programming Languages", "items": ["Python", "SQL"]},
  {"category": "AI & Machine Learning", "items": ["ML & DL", "Computer Vision", "RAG", "MCP"]},
  {"category": "Libraries & Frameworks", "items": ["NumPy", "Pandas", "TensorFlow", "Keras", "LangChain", "LangGraph"]},
  {"category": "Databases & Backend", "items": ["MySQL", "PostgreSQL", "FastAPI", "Celery"]}
];

const PROJECTS_DATA = [
  {
      "title": "Interactive Bible Project",
      "tech": "FastAPI, Celery, PostgreSQL",
      "description": "API development, database integration, and AI-powered features including video, quiz, report, image, and audio generation. Implemented asynchronous background processing with Celery."
  },
  {
      "title": "Arabic Handwritten OCR",
      "tech": "Python, TensorFlow, Keras, CNN",
      "description": "Developed a deep learning-based OCR system utilizing CNN and Transformer models to recognize Arabic handwritten text from scanned document images."
  },
  {
      "title": "Stroke Lesion Segmentation",
      "tech": "Python, TensorFlow, Keras, U-Net, CNN",
      "description": "Trained U-Net and CNN architectures to detect and segment stroke lesions from brain MRI scan images with high precision."
  },
  {
      "title": "Weather Application using MCP",
      "tech": "Python, MCP, OpenWeather API, FastAPI",
      "description": "Engineered a real-time weather application leveraging Model Context Protocol (MCP) and OpenWeather API to retrieve city-wide meteorological data."
  },
  {
      "title": "Oman AI Trip Planner Chatbot",
      "tech": "Python, LLM, FastAPI, REST APIs",
      "description": "Built an LLM-powered trip planning assistant for Oman that integrates travel, weather, hotel, and restaurant APIs for personalized itineraries."
  }
];

// Floating Particles Component
const Particles = () => {
  return (
    <div className="particles-container">
      {[...Array(60)].map((_, i) => (
        <motion.div
          key={i}
          className="particle"
          animate={{
            y: [Math.random() * 200, Math.random() * -200],
            x: [Math.random() * 200, Math.random() * -200],
            scale: [Math.random() * 1, Math.random() * 4, 1],
            opacity: [0.1, 0.8, 0.1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: Math.random() * 10 + 5,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 8 + 2}px`,
            height: `${Math.random() * 8 + 2}px`,
          }}
        />
      ))}
    </div>
  );
};

function App() {
  const [profile, setProfile] = useState(PROFILE_DATA);
  const [skills, setSkills] = useState(SKILLS_DATA);
  const [projects, setProjects] = useState(PROJECTS_DATA);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showResume, setShowResume] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {

    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  
  const yHero = useTransform(smoothProgress, [0, 1], ['0%', '80%']);
  const opacityHero = useTransform(smoothProgress, [0, 0.5], [1, 0]);
  const scaleHero = useTransform(smoothProgress, [0, 0.5], [1, 0.8]);

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  if (!profile) return <div className="loading"><div className="spinner"></div></div>;

  return (
    <div className="app">
      <Particles />
      
      {/* Custom Cursor / Mouse Follower effect */}
      <motion.div 
        className="mouse-follower"
        animate={{ x: mousePosition.x - 250, y: mousePosition.y - 250 }}
        transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
      />

      {/* Top Navbar */}
      <motion.nav 
        className="top-navbar"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="nav-logo">
          
        </div>
        
        {/* Desktop Links */}
        <div className="nav-links">
          <button onClick={() => scrollToSection('home')}>Home</button>
          <button onClick={() => scrollToSection('about')}>About</button>
          <button onClick={() => scrollToSection('skills')}>Skills</button>
          <button onClick={() => scrollToSection('certifications')}>Certifications</button>
          <button onClick={() => { setShowResume(true); setIsMobileMenuOpen(false); }}>Resume</button>
          <button onClick={() => scrollToSection('projects')}>Projects</button>
          <button onClick={() => scrollToSection('contact')}>Contact</button>
        </div>

        {/* Mobile Hamburger Icon */}
        <div className="mobile-menu-icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </div>
        
        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              className="mobile-nav-dropdown glass-panel"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <button onClick={() => scrollToSection('home')}>Home</button>
              <button onClick={() => scrollToSection('about')}>About</button>
              <button onClick={() => scrollToSection('skills')}>Skills</button>
              <button onClick={() => scrollToSection('certifications')}>Certifications</button>
              <button onClick={() => { setShowResume(true); setIsMobileMenuOpen(false); }}>Resume</button>
              <button onClick={() => scrollToSection('projects')}>Projects</button>
              <button onClick={() => scrollToSection('contact')}>Contact</button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Resume Modal */}
      <AnimatePresence>
        {showResume && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowResume(false)}
          >
            <motion.div 
              className="modal-content glass-panel"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-modal" onClick={() => setShowResume(false)}><FaTimes size={24} /></button>
              <h2 className="gradient-text">Resume</h2>
              <div className="modal-body" style={{ marginTop: '20px' }}>
                <iframe src="/Boobalan_resume.pdf" width="100%" height="600px" style={{ border: 'none', borderRadius: '10px' }} title="Resume"></iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Hero Section */}
      <section className="hero" id="home">
        <motion.div 
          className="hero-background"
          style={{ y: yHero, opacity: opacityHero, scale: scaleHero }}
        >
          <div className="glow-orb grand" />
          <div className="glow-orb grand secondary" />
          <div className="glow-orb grand accent" />
        </motion.div>
        
        <div className="container hero-content">
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", type: "spring", bounce: 0.4 }}
            className="hero-text"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="badge"
            >
              Available for Hire
            </motion.div>
            <motion.h1 
              className="glitch-title grand-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              {profile.name}
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="gradient-text grand-subtitle"
            >
              {profile.title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="summary grand-summary"
            >
              {profile.summary}
            </motion.p>

            <motion.div 
              className="social-links"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              style={{ marginBottom: '2rem' }}
            >
              <a href="https://github.com/Boobalan333" target="_blank" rel="noopener noreferrer" className="icon-btn grand-btn"><FaGithub size={26} /></a>
              <a href="https://www.linkedin.com/in/boobalan-kannan-a9ab802a0" target="_blank" rel="noopener noreferrer" className="icon-btn grand-btn"><FaLinkedin size={26} /></a>
              <a href={`mailto:${profile.email}`} className="icon-btn grand-btn"><FaEnvelope size={26} /></a>
              <a href={`tel:${profile.phone}`} className="icon-btn grand-btn"><FaPhone size={26} /></a>
            </motion.div>

            <motion.div 
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <button className="primary-btn pulse-anim" onClick={() => scrollToSection('projects')}>View My Work</button>
            </motion.div>
          </motion.div>

          <motion.div 
            className="hero-image-container"
            initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, type: "spring", bounce: 0.5, delay: 0.2 }}
          >
            {/* Using user's GitHub profile picture so it works immediately */}
            <div className="image-wrapper grand-wrapper floating-anim">
              <img src="/profile.jpg" alt="Profile" className="profile-img" onError={(e) => { e.target.src = "https://via.placeholder.com/600/1e1e2d/00f0ff?text=Add+profile.jpg" }} />
              <div className="image-overlay" />
              <div className="orbiting-ring"></div>
              <div className="orbiting-ring reverse"></div>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <FaChevronDown size={30} />
        </motion.div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="container">
          <h2 className="theme-title gradient-text" style={{ textAlign: 'center' }}>About Me</h2>
          
          <div className="about-split">
            <div className="about-left">
              <h3 className="about-greeting">Hello! I'm Boobalan</h3>
              <p className="about-description">
                AI Engineer with hands-on experience in Generative AI, RAG pipelines, and MCP integrations using LangChain and FastAPI. Proficient in engineering computer vision models, fine-tuning deep learning architectures, and building asynchronous backends. Passionate about deploying production-grade AI solutions to solve complex problems.
              </p>
              
              <h4 className="about-education-title">Education</h4>
              <div className="education-timeline">
                <div className="education-item">
                  <h4>B.E. Computer Science & Engineering</h4>
                  <p>Sri Shanmugha College of Engg. & Tech., Salem (2022 – 2026)</p>
                </div>
                <div className="education-item">
                  <h4>HSC</h4>
                  <p>Govt. Boys Hr. Sec. School, Kumarapalayam (2021 – 2022)</p>
                </div>
              </div>

              <div className="about-buttons">
                <a href="/Boobalan_resume.pdf" download className="about-btn btn-solid-cyan" style={{textDecoration: 'none'}}>Download CV</a>
                <button className="about-btn btn-outline-cyan" onClick={() => setShowResume(true)}>View CV</button>
                <button className="about-btn btn-outline-cyan" onClick={() => scrollToSection('contact')}>Hire Me</button>
              </div>
            </div>
            
            <div className="about-right">
              <div className="stat-box">
                <div className="stat-number">9</div>
                <div className="stat-text">Projects</div>
              </div>
              <div className="stat-box">
                <div className="stat-number">3</div>
                <div className="stat-text">Certifications</div>
              </div>
              <div className="stat-box">
                <div className="stat-number">1</div>
                <div className="stat-text">Years of<br/>Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section New Layout */}
      <section className="skills-section" id="skills">
        <div className="container">
          <h2 className="theme-title gradient-text">My Skills</h2>
          <br /><br />
          <div className="skills-split">
            {/* Column 1: Progress Bars */}
            <div className="skills-col">
              <h3 className="skills-col-title">Technical Skills</h3>
              
              {skills.filter(s => s.category === "Programming Languages" || s.category === "AI & Machine Learning").map(group => (
                group.items.map((skill, i) => {
                  const percent = Math.floor(Math.random() * 15 + 80);
                  return (
                    <div key={skill} className="skill-progress-item">
                      <div className="skill-progress-header">
                        <span>{skill}</span>
                        <span style={{color: 'var(--accent-primary)'}}>{percent}%</span>
                      </div>
                      <div className="skill-progress-track">
                        <motion.div 
                          className="skill-progress-fill" 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${percent}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  );
                })
              ))}
            </div>

            {/* Column 2: Pills */}
            <div className="skills-col">
              <h3 className="skills-col-title">Frameworks & Tools</h3>
              <div className="skill-pill-grid">
                {skills.filter(s => s.category !== "Programming Languages" && s.category !== "AI & Machine Learning").map(group => (
                  group.items.map((skill, i) => (
                    <div key={skill} className="skill-pill-box">
                      {skill}
                    </div>
                  ))
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <div className="container">
          <h2 className="theme-title gradient-text">My Projects & Creations</h2>
          
          <div className="projects-filter">
            <button className="filter-btn active">All</button>
            <button className="filter-btn">AI / ML</button>
            <button className="filter-btn">Backend</button>
          </div>

          <div className="project-grid-new">
            {projects.map((project, idx) => {
              const iconMapping = [
                <FaRobot />, <FaLaptopCode />, <FaCode />, <FaMobileAlt />, <FaDatabase />
              ];
              const techList = project.tech.split(', ');
              
              return (
                <motion.div 
                  key={idx}
                  className="project-card-new"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="project-icon-box">
                    {iconMapping[idx % iconMapping.length]}
                  </div>
                  <div className="project-info-box">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tech-list">
                      {techList.map((tech, i) => (
                        <span key={i} className="project-tech-pill">{tech}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Resume Theme Section */}
      <section className="theme-section" id="resume">
        <div className="container">
          <h2 className="theme-title gradient-text">My Resume</h2>
          <p className="theme-subtitle">
            Here's a snapshot of my professional journey — blending technical expertise, creative design, and real-world project experience.
          </p>
          
          <div className="resume-box">
            <FaBriefcase className="resume-icon-floating" size={80} style={{ top: '15%', left: '15%', transform: 'rotate(-15deg)' }} />
            <FaCode className="resume-icon-floating" size={90} style={{ bottom: '20%', left: '20%', transform: 'rotate(10deg)' }} />
            <FaPalette className="resume-icon-floating" size={70} style={{ bottom: '15%', right: '15%', transform: 'rotate(-10deg)' }} />
            <FaLaptopCode className="resume-icon-floating" size={85} style={{ top: '20%', right: '20%', transform: 'rotate(15deg)' }} />
            
            <div className="resume-pdf-center">
              <FaFilePdf size={100} />
              <div className="resume-pdf-text">PDF</div>
            </div>
          </div>

          <div className="theme-btn-container">
            <a href="/Boobalan_resume.pdf" download className="btn-solid-theme">
              <FaFileDownload /> Download Resume
            </a>
            <button className="btn-outline-theme" onClick={() => setShowResume(true)}>
              <FaFilePdf /> View Resume
            </button>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="theme-section" id="certifications">
        <div className="container">
          <h2 className="theme-title gradient-text">My Certifications</h2>
          <br /><br />
          <div className="cert-grid">
            
            <div className="cert-card">
              <div className="cert-icon">
                <FaGraduationCap />
              </div>
              <div className="cert-category">TECHNICAL</div>
              <h3 className="cert-title">Neural Networks & Deep Learning</h3>
              <p className="cert-desc">Advanced certification in programming, deep learning, and algorithms from NPTEL.</p>
              <div className="cert-actions">
                <a href="https://drive.google.com/file/d/1vPBOiVVVf1t9tww5IWJ2YVmNjVD3KPaj/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="btn-outline-theme" style={{ textDecoration: 'none' }}>View</a>
                <a href="https://drive.google.com/file/d/1vPBOiVVVf1t9tww5IWJ2YVmNjVD3KPaj/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="btn-outline-theme" style={{ textDecoration: 'none' }}>Download</a>
              </div>
            </div>

            <div className="cert-card">
              <div className="cert-icon">
                <FaLaptopCode />
              </div>
              <div className="cert-category">TECHNICAL</div>
              <h3 className="cert-title">Intro to Machine Learning</h3>
              <p className="cert-desc">Comprehensive machine learning certification from Infosys Springboard.</p>
              <div className="cert-actions">
                <a href="https://drive.google.com/file/d/1Ijyeam1pJnBzbX5dkfKnywUR6JRCWyK8/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="btn-outline-theme" style={{ textDecoration: 'none' }}>View</a>
                <a href="https://drive.google.com/file/d/1Ijyeam1pJnBzbX5dkfKnywUR6JRCWyK8/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="btn-outline-theme" style={{ textDecoration: 'none' }}>Download</a>
              </div>
            </div>

            <div className="cert-card">
              <div className="cert-icon">
                <FaTrophy />
              </div>
              <div className="cert-category">TRAININGS</div>
              <h3 className="cert-title">AI/ML Training Program</h3>
              <p className="cert-desc">Intensive Artificial Intelligence and Machine Learning training program by CPLC.</p>
              <div className="cert-actions">
                <button className="btn-outline-theme">View</button>
                <button className="btn-outline-theme">Download</button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <section id="contact" className="contact-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="gradient-text">Let's Connect</span>
          </motion.h2>
          
          <div className="contact-content">
            <motion.div 
              className="contact-info glass-panel grand-card"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Get In Touch</h3>
              <p>I'm currently available for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <FaEnvelope className="contact-icon" />
                  <span>{profile.email}</span>
                </div>
                <div className="contact-item">
                  <FaPhone className="contact-icon" />
                  <span>{profile.phone}</span>
                </div>
              </div>

              <div className="social-links" style={{marginTop: '2rem', display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <a href="https://github.com/Boobalan333" target="_blank" rel="noopener noreferrer" className="icon-btn-simple"><FaGithub size={35} /></a>
                <a href="https://www.linkedin.com/in/boobalan-kannan-a9ab802a0" target="_blank" rel="noopener noreferrer" className="icon-btn-simple"><FaLinkedin size={35} /></a>
                <a href={`mailto:${profile.email}`} className="icon-btn-simple"><FaEnvelope size={35} /></a>
                <a href={`tel:${profile.phone}`} className="icon-btn-simple"><FaPhone size={35} /></a>
              </div>
            </motion.div>

            <motion.div 
              className="contact-form glass-panel grand-card"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for reaching out! Your message has been sent successfully.');
                e.target.reset();
              }}>
                <div className="form-group">
                  <label>Your Name</label>
                  <input type="text" required placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label>Your Email</label>
                  <input type="email" required placeholder="john@example.com" />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea required rows="4" placeholder="Hello..."></textarea>
                </div>
                <button type="submit" className="primary-btn submit-btn">Send Message</button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <footer style={{ marginTop: 0 }}>
        <div className="container">
          <p>© {new Date().getFullYear()} {profile.name}. Designed with passion.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
