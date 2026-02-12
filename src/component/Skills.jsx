import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import "./Welcome.css";

const Skills = () => {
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
      <canvas ref={canvasRef} className="background-canvas" />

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

      {/* Skills Content */}
      <div className="skills-container">
        <h1 className="skills-title">My Skills</h1>

        <div className="skills-grid">
          {/* Designing Skills Section */}
          <div className="skills-section">
            <h2 className="skills-section-title">FrontEnd Development</h2>
            <ul className="skills-list">
              <li className="skill-item">
                <strong>React.js</strong>
                <p>
                  Building reusable components, hooks, Context API, Redux, and
                  React Router
                </p>
              </li>
              <li className="skill-item">
                <strong>HTML5, CSS3 & JavaScript (ES6+)</strong>
                <p>Creating clean, semantic, and interactive user interfaces</p>
              </li>
              <li className="skill-item">
                <strong>UI Styling</strong>
                <p>
                  Tailwind CSS, Bootstrap, Material UI, ShadCN/UI for responsive
                  layouts
                </p>
              </li>
              <li className="skill-item">
                <strong>Responsive Design</strong>
                <p>Building mobile-first, responsive web applications</p>
              </li>
            </ul>
          </div>

          {/* Coding Skills Backend & APIs Section */}
          <div className="skills-section">
            <h2 className="skills-section-title">Backend & APIs</h2>
            <ul className="skills-list">
              <li className="skill-item">
                <strong>Node.js & Express.js</strong>
                <p>RESTful API development with full CRUD functionality</p>
              </li>
              <li className="skill-item">
                <strong>Laravel (PHP)</strong>
                <p>
                  Authentication, authorization, and admin dashboard development
                </p>
              </li>
              <li className="skill-item">
                <strong>API Integration</strong>
                <p>
                  Connecting frontend applications with secure backend services
                </p>
              </li>
            </ul>
          </div>
           {/* Databases & Tools Section */}

          <div className="skills-section">
            <h2 className="skills-section-title">Databases & Tools</h2>
            <ul className="skills-list">
              <li className="skill-item">
                <strong>Databases</strong>
                <p>MongoDB, MongoDB Atlas, Mongoose, MySQL, phpMyAdmin</p>
              </li>
              <li className="skill-item">
                <strong>Version Control</strong>
                <p>Git, GitHub, Bitbucket for collaborative development</p>
              </li>
              <li className="skill-item">
                <strong>Developer Tools</strong>
                <p>
                  VS Code,Cursor,Postman,Thunder Client,Chrome DevTools,Vercel
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
