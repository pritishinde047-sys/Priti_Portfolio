import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronUp,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';

const heroRoles = ['Full Stack Developer', 'React Developer', 'MERN Stack Enthusiast'];

const skills = [
  {
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'React.js'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js'],
  },
  {
    title: 'Programming',
    items: ['JavaScript', 'Python'],
  },
  {
    title: 'Database',
    items: ['MongoDB'],
  },
  {
    title: 'Core CS',
    items: ['OOP', 'Data Structures', 'DBMS', 'REST APIs'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    title: 'Soft Skills',
    items: ['Problem Solving', 'Analytical Thinking', 'Team Collaboration', 'Communication', 'Time Management', 'Adaptability', 'Quick Learning'],
  },
];

const experiences = [
  {
    role: 'Web Development Intern',
    company: 'Softcrowd Technologies Pvt. Ltd., Nashik',
    period: '2024 – 2025',
    points: [
      'Worked on modern web development projects using cutting-edge technologies.',
      'Collaborated with teammates to deliver scalable and user-friendly applications.',
      'Improved performance, usability, and development efficiency across projects.',
    ],
  },
];

const projects = [
  {
    title: 'Secure Online Meeting App',
    description: 'Built a secure real-time meeting platform with authentication, encryption, access control, screen sharing, file sharing, and whiteboarding.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: ['Authentication', 'Encryption', 'Access Control', 'Screen Sharing', 'File Sharing', 'Whiteboard'],
  },
  {
    title: 'Doctor Appointment System',
    description: 'Created a full-stack application to manage doctor appointments, notifications, and patient medical records seamlessly.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: ['Patient Dashboard', 'Doctor Dashboard', 'Admin Dashboard', 'Notifications', 'Medical Record Management'],
  },
  {
    title: 'Exam Proctoring System',
    description: 'Developed an AI-assisted exam monitoring platform with webcam tracking, tab-switch detection, and secure exam flows.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: ['Webcam Monitoring', 'Tab Switching Detection', 'Real-time Alerts', 'Secure Online Examination'],
  },
];

const education = [
  {
    title: 'B.Tech in Computer Science Engineering',
    institution: 'Parul University',
    period: '2023 – Present',
  },
  {
    title: 'Diploma in Information Technology',
    institution: 'K.K. Wagh Polytechnic, Nashik',
    period: '2020 – 2023',
  },
  {
    title: 'SSC',
    institution: 'Madhyamik Vidyalaya, Bhendali',
    period: 'Completed',
  },
];

function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [progress, setProgress] = useState(0);
  const [roleText, setRoleText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const currentRole = heroRoles[roleIndex];

    if (!isDeleting && roleText === currentRole) {
      const pause = window.setTimeout(() => setIsDeleting(true), 1400);
      return () => window.clearTimeout(pause);
    }

    if (isDeleting && roleText === '') {
      setIsDeleting(false);
      setRoleIndex((index) => (index + 1) % heroRoles.length);
      return;
    }

    const tick = window.setTimeout(() => {
      setRoleText((current) => {
        if (isDeleting) {
          return current.slice(0, -1);
        }
        return currentRole.slice(0, current.length + 1);
      });
    }, 90);

    return () => window.clearTimeout(tick);
  }, [roleText, roleIndex, isDeleting]);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const current = total > 0 ? (window.scrollY / total) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, current)));
      setShowScrollTop(window.scrollY > 460);

      const sections = document.querySelectorAll('section[id]');
      let closest = 'home';
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 140) {
          closest = section.id;
        }
      });
      setActiveSection(closest);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = useMemo(
    () => [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'experience', label: 'Experience' },
      { id: 'projects', label: 'Projects' },
      { id: 'contact', label: 'Contact' },
    ],
    [],
  );

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <AnimatePresence>
        {loading ? (
          <motion.div
            className="loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="spinner" />
            <p>Preparing your portfolio experience...</p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="progress-bar" style={{ width: `${progress}%` }} />

      <header className="site-header">
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
          <Code2 size={18} /> <span>Priti</span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main id="home">
        <section className="hero section-shell">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="eyebrow">
              <Sparkles size={16} /> Full Stack Developer Portfolio
            </div>
            <h1>
              Hi, I&apos;m <span>Priti Shinde</span>
            </h1>
            <h2>
              <span>{roleText}</span>
              <span className="cursor">|</span>
            </h2>
            <p>
              I build modern, scalable, and user-friendly web applications with a strong focus on performance, clean architecture, and delightful user experiences.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="/resume.txt" download>
                <Download size={18} /> Download Resume
              </a>
              <button className="btn btn-secondary" onClick={() => scrollToSection('projects')}>
                View Projects <ArrowRight size={18} />
              </button>
              <button className="btn btn-ghost" onClick={() => scrollToSection('contact')}>
                Contact Me
              </button>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={18} /></a>
              <a href="https://www.linkedin.com/in/priti-shinde-756801356/" target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
              <a href="mailto:pritishinde047@gmail.com"><Mail size={18} /></a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <img src="/avatar.svg" alt="Developer illustration placeholder" />
          </motion.div>
        </section>

        <section id="about" className="section-shell about-section">
          <div className="section-heading">
            <p className="eyebrow">About Me</p>
            <h3>Crafting reliable digital products with curiosity and care.</h3>
          </div>
          <motion.div
            className="about-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <p>
              I am a motivated full stack developer with a strong foundation in the MERN stack and a genuine passion for building modern, scalable web applications. My internship experience sharpened my ability to collaborate in teams, solve real-world problems, and deliver polished user experiences.
            </p>
            <p>
              I enjoy turning ideas into practical products through thoughtful UI, clean code, and a problem-solving mindset. From authentication flows to full-featured dashboards, I focus on creating experiences that are both functional and intuitive.
            </p>
          </motion.div>
        </section>

        <section id="skills" className="section-shell">
          <div className="section-heading">
            <p className="eyebrow">Skills</p>
            <h3>Tools and technologies I work with.</h3>
          </div>
          <div className="skills-grid">
            {skills.map((group, index) => (
              <motion.article
                key={group.title}
                className="skill-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <h4>{group.title}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="section-shell">
          <div className="section-heading">
            <p className="eyebrow">Experience</p>
            <h3>A timeline of my growth in development.</h3>
          </div>
          <div className="timeline">
            {experiences.map((item, index) => (
              <motion.article
                key={item.role}
                className="timeline-card"
                initial={{ opacity: 0, x: index % 2 === 0 ? -18 : 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4 }}
              >
                <div className="timeline-dot" />
                <div>
                  <p className="timeline-period">{item.period}</p>
                  <h4>{item.role}</h4>
                  <p className="timeline-company">{item.company}</p>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="section-shell">
          <div className="section-heading">
            <p className="eyebrow">Projects</p>
            <h3>Some of the products I have built.</h3>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                className="project-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -8, scale: 1.01 }}
              >
                <img src="/project-placeholder.svg" alt={`${project.title} placeholder`} />
                <div className="project-content">
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <div className="tech-badges">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <ul className="feature-list">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <div className="project-actions">
                    <a href="https://github.com/" target="_blank" rel="noreferrer" className="btn btn-secondary small">GitHub</a>
                    <a href="#contact" className="btn btn-ghost small">Live Demo</a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-shell">
          <div className="section-heading">
            <p className="eyebrow">Education</p>
            <h3>My academic milestones.</h3>
          </div>
          <div className="timeline education-timeline">
            {education.map((item, index) => (
              <motion.article
                key={item.title}
                className="timeline-card"
                initial={{ opacity: 0, x: index % 2 === 0 ? -18 : 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4 }}
              >
                <div className="timeline-dot" />
                <div>
                  <p className="timeline-period">{item.period}</p>
                  <h4>{item.title}</h4>
                  <p className="timeline-company">{item.institution}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="contact" className="section-shell contact-section">
          <div className="section-heading">
            <p className="eyebrow">Contact</p>
            <h3>Let’s build something impactful together.</h3>
          </div>
          <div className="contact-grid">
            <motion.div
              className="contact-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
            >
              <div className="contact-item">
                <Mail size={18} /> <a href="mailto:pritishinde047@gmail.com">pritishinde047@gmail.com</a>
              </div>
              <div className="contact-item">
                <Phone size={18} /> <a href="tel:+918999100919">+91 8999100919</a>
              </div>
              <div className="contact-item">
                <Linkedin size={18} /> <a href="https://www.linkedin.com/in/priti-shinde-756801356/" target="_blank" rel="noreferrer">LinkedIn Profile</a>
              </div>
              <div className="contact-item">
                <MapPin size={18} /> Nashik, Maharashtra, India
              </div>
            </motion.div>

            <motion.form
              className="contact-form"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <label>
                <span>Name</span>
                <input type="text" placeholder="Your name" required />
              </label>
              <label>
                <span>Email</span>
                <input type="email" placeholder="Your email" required />
              </label>
              <label>
                <span>Message</span>
                <textarea rows="4" placeholder="Tell me about your project" required />
              </label>
              <button className="btn btn-primary" type="submit">
                <Send size={18} /> {submitted ? 'Message Sent' : 'Send Message'}
              </button>
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={18} /></a>
          <a href="https://www.linkedin.com/in/priti-shinde-756801356/" target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
          <a href="mailto:pritishinde047@gmail.com"><Mail size={18} /></a>
        </div>
        <p>© 2026 Priti Shinde. All rights reserved.</p>
      </footer>

      <button className={`scroll-top ${showScrollTop ? 'visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Scroll to top">
        <ChevronUp size={20} />
      </button>
    </>
  );
}

export default App;
