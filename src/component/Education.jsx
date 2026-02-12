import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import "./Welcome.css";

const Education = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    const nodes = [];
    const nodeCount = 50;

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
      });
    }

    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
      gradient.addColorStop(0, "rgba(0, 128, 128, 0.1)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0.3)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      nodes.forEach((node) => {
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fill();

        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        nodes.forEach((otherNode) => {
          const distance = Math.sqrt(
            (node.x - otherNode.x) ** 2 + (node.y - otherNode.y) ** 2,
          );
          if (distance < 150) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.3 - distance / 500})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(otherNode.x, otherNode.y);
            ctx.stroke();
          }
        });
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener("resize", resizeCanvas);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div className="welcome-container">
      {/* Background Canvas */}
      <canvas ref={canvasRef} className="background-canvas"></canvas>

      {/* Header Navigation */}
      <header className="header">
        <img src="/logo-nmd-vC-FLJEj.svg" alt="Logo" className="site-logo" />
        <nav className="navigation">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            About
          </NavLink>
          <NavLink
            to="/education"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Education
          </NavLink>
          <NavLink
            to="/skills"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Skills
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Projects
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Contact
          </NavLink>
        </nav>
      </header>

      {/* Education Section */}
      <div className="education-section">
        <h1 className="education-title">My Educational Journey</h1>

        <div className="timeline">
          {/* Education Section */}
          <div className="timeline-item">
            <div className="timeline-header">
              <h2 className="timeline-section-title">Education</h2>
              <p className="timeline-description">
                Completed Bachelor's degree in Software Engineering at PMAS Arid
                Agriculture University of Pakistan. Completed Bachelor of
                Science in Software Engineering (BSSE) with focus on modern web
                development, software architecture, and full-stack application
                development. Gained comprehensive knowledge in:
              </p>
              <ul className="education-details">
                <li>Web Application Development & Design Patterns</li>
                <li>Database Management Systems (SQL & NoSQL)</li>
                <li>
                  Object-Oriented Programming & Software Engineering Principles
                </li>
                <li>Frontend & Backend Development Technologies</li>
                <li>Software Testing & Quality Assurance</li>
              </ul>
            </div>
            <div className="timeline-period">2019 - 2023</div>
          </div>

          {/* Professional Experience Section */}
          <div className="timeline-item">
            <div className="timeline-header">
              <h2 className="timeline-section-title">
                Professional Experience
              </h2>
              <p className="timeline-company">
                Cloudquick IT Services & Consulting - Islamabad
              </p>
              <p className="timeline-description">
                Developed scalable web applications using React.js, TypeScript,
                Node.js, Express.js, Laravel, and MongoDB. Key responsibilities
                and achievements:
              </p>
              <ul className="experience-details">
                <li>
                  Built responsive, cross-browser user interfaces using Tailwind
                  CSS and Material UI
                </li>
                <li>
                  Designed and integrated RESTful APIs with full CRUD
                  functionality
                </li>
                <li>Implemented Redux for efficient global state management</li>
                <li>
                  Optimized application performance and build times using Vite
                </li>
                <li>
                  Created reusable components and maintained clean, modular code
                  architecture
                </li>
                <li>Improved UI/UX consistency and overall user experience</li>
              </ul>
            </div>
            <div className="timeline-period">April 2024 - present</div>
          </div>

          {/* Internship Experience  */}
          <div className="timeline-item">
            <div className="timeline-header">
              <h2 className="timeline-section-title">
                Frontend Developer Intern
              </h2>
              <p className="timeline-company">
                Shape Solutions (Private) Limited - Islamabad
              </p>
              <p className="timeline-description">
                Gained hands-on experience in modern frontend development and
                production environments:
              </p>
              <ul className="experience-details timeline-description">
                <li>
                  Developed responsive user interfaces using React.js, HTML5,
                  CSS3, and Tailwind CSS
                </li>
                <li>
                  Integrated RESTful APIs using component-based architecture for
                  dynamic data rendering
                </li>
                <li>
                  Managed application state using React state management
                  techniques
                </li>
                <li>
                  Worked on live production projects including Cafe90Delice,
                  Taxcom, and Xonlaw
                </li>
                <li>
                  Optimized frontend pages for SEO by updating meta titles and
                  descriptions
                </li>
                <li>
                  Identified and resolved frontend bugs to improve performance
                  and usability
                </li>
                <li>
                  Used Git for version control and collaborated with designers
                  and developers
                </li>
              </ul>
            </div>
            <div className="timeline-period">August 2023 - April 2024</div>
          </div>


          {/* Current Skills Section */}
          <div className="timeline-item">
            <div className="timeline-header">
              <h2 className="timeline-section-title">Technical Expertise</h2>
              <p className="timeline-description">
                Full Stack Developer specializing in MERN Stack with additional
                expertise in Laravel and modern web technologies.
              </p>
              <div className="skills-container">
                <div className="skill-category">
                  <h3>Frontend</h3>
                  <p>React.js, HTML5, CSS3, JavaScript (ES6+), TypeScript</p>
                </div>
                <div className="skill-category">
                  <h3>Backend</h3>
                  <p>Node.js, Express.js, Laravel, RESTful API Development</p>
                </div>
                <div className="skill-category">
                  <h3>Databases</h3>
                  <p>MongoDB, Mongoose, MySQL, phpMyAdmin</p>
                </div>
                <div className="skill-category">
                  <h3>Styling & UI</h3>
                  <p>Tailwind CSS, Bootstrap, Material UI, ShadCN/UI</p>
                </div>
                <div className="skill-category">
                  <h3>Tools</h3>
                  <p>Git, GitHub, VS Code, Postman, Vercel, Chrome DevTools</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
