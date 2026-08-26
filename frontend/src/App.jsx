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
  {
    "category": "Technical Skills",
    "items": ["Python", "ML & DL", "CNN", "LangChain", "LangGraph", "RAG", "MCP", "PostgreSQL", "FastAPI"]
  },
  {
    "category": "Soft Skills", 
    "items": ["Communication", "Teamwork", "Creativity", "Problem Solving", "Leadership", "Adaptability"]
  }
];

const PROJECTS_DATA = [
  {
      "title": "Weather Checker",
      "tech": "Python, MCP, OpenWeather API, FastAPI",
      "description": "Engineered a real-time weather application leveraging Model Context Protocol (MCP) and APIs to retrieve and analyze meteorological data."
  },
  {
      "title": "Stroke Lesion Augmentation",
      "tech": "Python, TensorFlow, Keras, U-Net, CNN",
      "description": "Trained deep learning architectures like U-Net and CNN to augment, detect, and segment stroke lesions from brain MRI scan images with high precision."
  },
  {
      "title": "YouTube RAG",
      "tech": "Python, LangChain, LLMs, VectorDB",
      "description": "Developed a Retrieval-Augmented Generation (RAG) pipeline to extract, index, and query insights directly from YouTube video transcripts using LLMs."
  },
  {
      "title": "Handwritten OCR",
      "tech": "Python, TensorFlow, Keras, CNN",
      "description": "Developed a deep learning-based OCR system utilizing CNN and Transformer models to recognize and digitize handwritten text from scanned document images."
  },
  {
      "title": "Code Review Agent",
      "tech": "Python, LangChain, Generative AI",
      "description": "Built an automated AI agent capable of reviewing code changes, identifying potential bugs, and suggesting optimized code snippets."
  },
  {
      "title": "StyleGAN Image",
      "tech": "Python, PyTorch, GANs, Computer Vision",
      "description": "Implemented and fine-tuned a StyleGAN architecture for generating high-resolution, realistic synthetic images."
  },
  {
      "title": "CoderBuddy",
      "tech": "Python, FastAPI, LLMs",
      "description": "Created a comprehensive AI-powered coding assistant designed to help developers write, debug, and understand code more efficiently."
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
            y: [`${Math.random() * 100}vh`, `${Math.random() * 100}vh`, `${Math.random() * 100}vh`],
            x: [`${Math.random() * 100}vw`, `${Math.random() * 100}vw`, `${Math.random() * 100}vw`],
            scale: [Math.random() * 0.5 + 0.5, Math.random() * 2 + 1, Math.random() * 0.5 + 0.5],
            opacity: [0.1, 0.6, 0.1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: Math.random() * 20 + 15,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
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

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Web3Forms Access Key
    formData.append("access_key", "2ad039b3-a255-49b8-83b5-2e1611dcef42");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      }).then((res) => res.json());

      if (res.success) {
        alert('Thank you for reaching out! Your message has been sent successfully.');
        e.target.reset();
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong. Please try again.');
    }
  };

  if (!profile) return <div className="loading"><div className="spinner"></div></div>;

  return (
    <div className="app">
      <Particles />
      
      {/* Custom Cursor / Mouse Follower effect */}
      <motion.div 
        className="mouse-follower"
        animate={{ x: mousePosition.x - 200, y: mousePosition.y - 200 }}
        transition={{ type: "spring", stiffness: 100, damping: 25, mass: 0.5 }}
      />
      <motion.div 
        className="cursor-dot"
        animate={{ x: mousePosition.x - 5, y: mousePosition.y - 5 }}
        transition={{ type: "spring", stiffness: 500, damping: 20 }}
      />

      {/* Top Navbar */}
      <motion.nav 
        className="top-navbar"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="nav-logo">
          <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', letterSpacing: '1px' }}>Boobalan Kannan</span>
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
          <motion.div 
            className="glow-orb grand" 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="glow-orb grand secondary" 
            animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
          <motion.div 
            className="glow-orb grand accent" 
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
        </motion.div>
        
        <div className="container hero-content">
          {/* Mobile Header - only visible on mobile */}
          <motion.div 
            className="mobile-header"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="grand-title" style={{ color: '#fff', fontWeight: '800' }}>
              {profile.name}
            </h1>
            <h2 className="gradient-text grand-subtitle" style={{ fontWeight: '600' }}>
              {profile.title}
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", type: "spring", bounce: 0.4 }}
            className="hero-text"
          >
            <motion.h1 
              className="grand-title desktop-only"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              style={{ color: '#fff', fontWeight: '800' }}
            >
              {profile.name}
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="gradient-text grand-subtitle desktop-only"
              style={{ fontWeight: '600' }}
            >
              {profile.title}
            </motion.h2>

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
              <a href={`tel:${profile.phone}`} className="icon-btn grand-btn"><FaPhone size={26} style={{ transform: 'scaleX(-1)' }} /></a>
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
          <motion.h2 
            className="theme-title gradient-text" 
            style={{ textAlign: 'center' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            About Me
          </motion.h2>
          
          <div className="about-split">
            <motion.div 
              className="about-left"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring" }}
            >
              <h3 className="about-greeting">Hello! I'm Boobalan</h3>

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
            </motion.div>
            
            <motion.div 
              className="about-right"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring" }}
            >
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section New Layout */}
      <section className="skills-section" id="skills">
        <div className="container">
          <motion.h2 
            className="theme-title gradient-text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            My Skills
          </motion.h2>
          <br /><br />
          <div className="skills-split">
            {/* Column 1: Progress Bars */}
            <motion.div 
              className="skills-col"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="skills-col-title">Technical Skills</h3>
              
              {skills.filter(s => s.category !== "Soft Skills").map(group => (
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
            </motion.div>

            {/* Column 2: Pills */}
            <motion.div 
              className="skills-col"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="skills-col-title">Soft Skills</h3>
              <div className="skill-pill-grid">
                {skills.filter(s => s.category === "Soft Skills").map(group => (
                  group.items.map((skill, i) => (
                    <div key={skill} className="skill-pill-box">
                      {skill}
                    </div>
                  ))
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <div className="container">
          <motion.h2 
            className="theme-title gradient-text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            My Projects & Creations
          </motion.h2>
          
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
                  whileHover={{ y: -15, scale: 1.02 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <motion.div 
                    className="project-icon-box"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {iconMapping[idx % iconMapping.length]}
                  </motion.div>
                  <div className="project-info-box">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tech-list">
                      {techList.map((tech, i) => (
                        <motion.span 
                          key={i} 
                          className="project-tech-pill"
                          whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 240, 255, 0.2)' }}
                        >
                          {tech}
                        </motion.span>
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
          <motion.h2 
            className="theme-title gradient-text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            My Resume
          </motion.h2>
          <motion.p 
            className="theme-subtitle"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Here's a snapshot of my professional journey — blending technical expertise, creative design, and real-world project experience.
          </motion.p>
          
          <motion.div 
            className="resume-box"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <FaBriefcase className="resume-icon-floating" size={80} style={{ top: '15%', left: '15%', transform: 'rotate(-15deg)' }} />
            <FaCode className="resume-icon-floating" size={90} style={{ bottom: '20%', left: '20%', transform: 'rotate(10deg)' }} />
            <FaPalette className="resume-icon-floating" size={70} style={{ bottom: '15%', right: '15%', transform: 'rotate(-10deg)' }} />
            <FaLaptopCode className="resume-icon-floating" size={85} style={{ top: '20%', right: '20%', transform: 'rotate(15deg)' }} />
            
            <div className="resume-pdf-center">
              <FaFilePdf size={100} />
              <div className="resume-pdf-text">PDF</div>
            </div>
          </motion.div>

          <motion.div 
            className="theme-btn-container"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <a href="/Boobalan_resume.pdf" download className="btn-solid-theme">
              <FaFileDownload /> Download Resume
            </a>
            <button className="btn-outline-theme" onClick={() => setShowResume(true)}>
              <FaFilePdf /> View Resume
            </button>
          </motion.div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="theme-section" id="certifications">
        <div className="container">
          <motion.h2 
            className="theme-title gradient-text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            My Certifications
          </motion.h2>
          <br /><br />
          <div className="cert-grid">
            
            <motion.div 
              className="cert-card"
              whileHover={{ y: -10, scale: 1.02, boxShadow: "0 15px 30px rgba(0, 240, 255, 0.15)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="cert-icon">
                <FaGraduationCap />
              </div>
              <div className="cert-category">TECHNICAL</div>
              <h3 className="cert-title">Neural Networks & Deep Learning</h3>
              <p className="cert-desc">Advanced certification in programming, deep learning, and algorithms from NPTEL.</p>
              <div className="cert-actions">
                <a href="https://drive.google.com/file/d/1vPBOiVVVf1t9tww5IWJ2YVmNjVD3KPaj/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="cert-btn" style={{ textDecoration: 'none' }}>View</a>
                <a href="https://drive.google.com/file/d/1vPBOiVVVf1t9tww5IWJ2YVmNjVD3KPaj/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="cert-btn" style={{ textDecoration: 'none' }}>Download</a>
              </div>
            </motion.div>

            <motion.div 
              className="cert-card"
              whileHover={{ y: -10, scale: 1.02, boxShadow: "0 15px 30px rgba(0, 240, 255, 0.15)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="cert-icon">
                <FaLaptopCode />
              </div>
              <div className="cert-category">TECHNICAL</div>
              <h3 className="cert-title">Intro to Machine Learning</h3>
              <p className="cert-desc">Comprehensive machine learning certification from Infosys Springboard.</p>
              <div className="cert-actions">
                <a href="https://drive.google.com/file/d/1Ijyeam1pJnBzbX5dkfKnywUR6JRCWyK8/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="cert-btn" style={{ textDecoration: 'none' }}>View</a>
                <a href="https://drive.google.com/file/d/1Ijyeam1pJnBzbX5dkfKnywUR6JRCWyK8/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="cert-btn" style={{ textDecoration: 'none' }}>Download</a>
              </div>
            </motion.div>

            <motion.div 
              className="cert-card"
              whileHover={{ y: -10, scale: 1.02, boxShadow: "0 15px 30px rgba(0, 240, 255, 0.15)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="cert-icon">
                <FaRobot />
              </div>
              <div className="cert-category">CERTIFICATION</div>
              <h3 className="cert-title">Artificial Intelligence Fundamentals</h3>
              <p className="cert-desc">Professional certification in Artificial Intelligence Fundamentals issued by IBM SkillsBuild.</p>
              <div className="cert-actions">
                <a href="https://drive.google.com/file/d/1JR60_U9gNdrMxj0E9Wid2eqO7rxXUAaQ/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="cert-btn" style={{ textDecoration: 'none' }}>View</a>
                <a href="https://drive.google.com/file/d/1JR60_U9gNdrMxj0E9Wid2eqO7rxXUAaQ/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="cert-btn" style={{ textDecoration: 'none' }}>Download</a>
              </div>
            </motion.div>

            <motion.div 
              className="cert-card"
              whileHover={{ y: -10, scale: 1.02, boxShadow: "0 15px 30px rgba(0, 240, 255, 0.15)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="cert-icon">
                <FaCode />
              </div>
              <div className="cert-category">TRAININGS</div>
              <h3 className="cert-title">AI Placement Training</h3>
              <p className="cert-desc">Intensive Artificial Intelligence placement training program conducted by CodeWork.</p>
              <div className="cert-actions">
                <a href="https://drive.google.com/file/d/1qKZOuy4B3nhFeJwxZvrASGkE3lHt2Luq/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="cert-btn" style={{ textDecoration: 'none' }}>View</a>
                <a href="https://drive.google.com/file/d/1qKZOuy4B3nhFeJwxZvrASGkE3lHt2Luq/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="cert-btn" style={{ textDecoration: 'none' }}>Download</a>
              </div>
            </motion.div>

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
                  <FaPhone className="contact-icon" style={{ transform: 'scaleX(-1)' }} />
                  <span>{profile.phone}</span>
                </div>
              </div>

              <div className="social-links" style={{marginTop: '2rem', display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                <a href="https://github.com/Boobalan333" target="_blank" rel="noopener noreferrer" className="icon-btn-simple"><FaGithub size={35} /></a>
                <a href="https://www.linkedin.com/in/boobalan-kannan-a9ab802a0" target="_blank" rel="noopener noreferrer" className="icon-btn-simple"><FaLinkedin size={35} /></a>
                <a href={`mailto:${profile.email}`} className="icon-btn-simple"><FaEnvelope size={35} /></a>
                <a href={`tel:${profile.phone}`} className="icon-btn-simple"><FaPhone size={35} style={{ transform: 'scaleX(-1)' }} /></a>
              </div>
            </motion.div>

            <motion.div 
              className="contact-form glass-panel grand-card"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label>Your Name</label>
                  <input type="text" name="name" required placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label>Your Email</label>
                  <input type="email" name="email" required placeholder="john@example.com" />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea name="message" required rows="4" placeholder="Hello..."></textarea>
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
