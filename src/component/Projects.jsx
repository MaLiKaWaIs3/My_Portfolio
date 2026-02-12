// import React, { useEffect, useRef } from 'react';
// import { NavLink } from 'react-router-dom';
// import './Welcome.css';

// const Projects = () => {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext('2d');
//     let animationFrameId;

//     const resizeCanvas = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };
//     resizeCanvas();

//     const nodes = [];
//     const nodeCount = 50;

//     for (let i = 0; i < nodeCount; i++) {
//       nodes.push({
//         x: Math.random() * canvas.width,
//         y: Math.random() * canvas.height,
//         vx: (Math.random() - 0.5) * 0.5,
//         vy: (Math.random() - 0.5) * 0.5,
//         size: Math.random() * 2 + 1,
//       });
//     }

//     const animate = () => {
//       ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
//       ctx.fillRect(0, 0, canvas.width, canvas.height);

//       const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
//       gradient.addColorStop(0, 'rgba(0, 128, 128, 0.1)');
//       gradient.addColorStop(1, 'rgba(0, 0, 0, 0.3)');
//       ctx.fillStyle = gradient;
//       ctx.fillRect(0, 0, canvas.width, canvas.height);

//       nodes.forEach(node => {
//         ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
//         ctx.beginPath();
//         ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
//         ctx.fill();

//         node.x += node.vx;
//         node.y += node.vy;

//         if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
//         if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

//         nodes.forEach(otherNode => {
//           const distance = Math.sqrt(
//             Math.pow(node.x - otherNode.x, 2) + Math.pow(node.y - otherNode.y, 2)
//           );
//           if (distance < 150) {
//             ctx.strokeStyle = `rgba(255, 255, 255, ${0.3 - distance / 500})`;
//             ctx.lineWidth = 0.5;
//             ctx.beginPath();
//             ctx.moveTo(node.x, node.y);
//             ctx.lineTo(otherNode.x, otherNode.y);
//             ctx.stroke();
//           }
//         });
//       });

//       animationFrameId = requestAnimationFrame(animate);
//     };

//     animate();

//     window.addEventListener('resize', resizeCanvas);
//     return () => {
//       cancelAnimationFrame(animationFrameId);
//       window.removeEventListener('resize', resizeCanvas);
//     };
//   }, []);

//   return (
//     <div className="welcome-container">
//       <canvas ref={canvasRef} className="background-canvas"></canvas>

//       {/* Header */}
//       <header className="header">
//         <img src="/logo-nmd-vC-FLJEj.svg" alt="Logo" className="site-logo" />
//         <nav className="navigation">
//           <NavLink to="/home" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
//           <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>
//           <NavLink to="/education" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Education</NavLink>
//           <NavLink to="/skills" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Skills</NavLink>
//           <NavLink to="/projects" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Projects</NavLink>
//           <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink>
//         </nav>
//       </header>

//       <div className="projects-container">
//         <h1 className="projects-title">My Projects</h1>

//         <div className="projects-grid">
//           {/* Vaccination Management System */}
//           <div className="project-card">
//             <div className="project-header">
//               <i className="fas fa-syringe project-icon"></i>
//               <h2>Vaccination Management System</h2>
//             </div>
//             <div className="project-image-container">
//               <img src="/images.jpeg" alt="Vaccination Management System" className="project-image" />
//             </div>
//             <div className="project-details">
//               <p className="project-description">
//                 Streamlines vaccination management with patient records, schedules, inventory tracking, and real-time reporting.
//                 Built with ASP.NET Core and Angular for a secure, scalable, and user-friendly experience.
//               </p>
//               <div className="project-tech">
//                 <span className="tech-tag">.NET Core</span>
//                 <span className="tech-tag">Angular</span>
//                 <span className="tech-tag">SQL Server</span>
//                 <span className="tech-tag">Ionic</span>
//                 <span className="tech-tag">AWS</span>
//               </div>
//               <div className="project-links">
//                 <a
//                   href="https://vaccinationcentre.com/"
//                   className="project-link"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   <i className="fas fa-external-link-alt"></i> Live Demo
//                 </a>
//               </div>
//             </div>
//           </div>

//           {/* Healthcare Platform */}
//           <div className="project-card">
//             <div className="project-header">
//               <i className="fas fa-hospital project-icon"></i>
//               <h2>Healthcare Platform</h2>
//             </div>
//             <div className="project-image-container">
//               <img src="/mha1.jpg" alt="Healthcare Platform" className="project-image" />
//             </div>
//             <div className="project-details">
//               <p className="project-description">
//                 Enhances patient care and hospital operations with portals, dashboards, appointments, and telemedicine features.
//                 Built with React, .NET Web API, and Ionic for a secure and scalable solution.
//               </p>
//               <div className="project-tech">
//                 <span className="tech-tag">React</span>
//                 <span className="tech-tag"> Web API</span>
//                 <span className="tech-tag">Azure</span>
//                 <span className="tech-tag">SQL Server</span>
//               </div>
//               <div className="project-links">
//                 <a
//                   href="https://www.heidihealth.com/"
//                   className="project-link"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   <i className="fas fa-external-link-alt"></i> Live Demo
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Projects;

import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import "./Welcome.css";

const Projects = () => {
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
            Math.pow(node.x - otherNode.x, 2) +
              Math.pow(node.y - otherNode.y, 2),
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
      <canvas ref={canvasRef} className="background-canvas"></canvas>

      {/* Header */}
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

      <div className="projects-container">
        <h1 className="projects-title">My Projects</h1>

        <div className="projects-grid">
          {/* MaxWatt Energy Project */}
          <div className="project-card">
            <div className="project-header">
              <i className="fas fa-solar-panel project-icon"></i>
              <h2>MaxWatt Energy</h2>
            </div>
            <div className="project-image-container">
              {/* REPLACE THIS WITH YOUR SCREENSHOT PATH */}
              <img
                src="/maxwatt.jpg"
                alt="MaxWatt Energy Website"
                className="project-image"
              />
            </div>
            <div className="project-details">
              <p className="project-description">
                At MaxWatt, we are dedicated to delivering cutting-edge solar
                energy solutions that are dependable, cost-effective, and
                eco-friendly. Our mission is to harness the power of the sun to
                drive Pakistan's transition to clean energy, offering innovative
                solar systems for both residential and commercial needs.
              </p>
              <div className="project-tech">
                <span className="tech-tag">HTML5</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">Tailwind Css</span>
                <span className="tech-tag">Javascript</span>
                <span className="tech-tag">Php</span>
              </div>
              <div className="project-links">
                <a
                  href="https://maxwatt.pk/"
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fas fa-external-link-alt"></i> Live Demo
                </a>
              </div>
            </div>
          </div>
          {/* Vaccination Management System */}
          <div className="project-card">
            <div className="project-header">
              <i className="fas fa-syringe project-icon"></i>
              <h2>Vaccination Management System</h2>
            </div>
            <div className="project-image-container">
              <img
                src="/images.jpeg"
                alt="Vaccination Management System"
                className="project-image"
              />
            </div>
            <div className="project-details">
              <p className="project-description">
                Streamlines vaccination management with patient records,
                schedules, inventory tracking, and real-time reporting. Built
                with ASP.NET Core and Angular for a secure, scalable, and
                user-friendly experience.
              </p>
              <div className="project-tech">
                <span className="tech-tag">.NET Core</span>
                <span className="tech-tag">Angular</span>
                <span className="tech-tag">SQL Server</span>
                <span className="tech-tag">Ionic</span>
                <span className="tech-tag">AWS</span>
              </div>
              <div className="project-links">
                <a
                  href="https://vaccinationcentre.com/"
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fas fa-external-link-alt"></i> Live Demo
                </a>
              </div>
            </div>
          </div>

          {/* Healthcare Platform */}
          <div className="project-card">
            <div className="project-header">
              <i className="fas fa-hospital project-icon"></i>
              <h2>Healthcare Platform</h2>
            </div>
            <div className="project-image-container">
              <img
                src="/mha1.jpg"
                alt="Healthcare Platform"
                className="project-image"
              />
            </div>
            <div className="project-details">
              <p className="project-description">
                Enhances patient care and hospital operations with portals,
                dashboards, appointments, and telemedicine features. Built with
                React, .NET Web API, and Ionic for a secure and scalable
                solution.
              </p>
              <div className="project-tech">
                <span className="tech-tag">React</span>
                <span className="tech-tag"> Web API</span>
                <span className="tech-tag">Azure</span>
                <span className="tech-tag">SQL Server</span>
              </div>
              <div className="project-links">
                <a
                  href="https://www.heidihealth.com/"
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fas fa-external-link-alt"></i> Live Demo
                </a>
              </div>
            </div>
          </div>

          {/* MaxWatt Energy Project */}
          <div className="project-card">
            <div className="project-header">
              <i className="fas fa-solar-panel project-icon"></i>
              <h2>MaxWatt Energy</h2>
            </div>
            <div className="project-image-container">
              {/* REPLACE THIS WITH YOUR SCREENSHOT PATH */}
              <img
                src="/maxwatt.jpg"
                alt="MaxWatt Energy Website"
                className="project-image"
              />
            </div>
            <div className="project-details">
              <p className="project-description">
                At MaxWatt, we are dedicated to delivering cutting-edge solar
                energy solutions that are dependable, cost-effective, and
                eco-friendly. Our mission is to harness the power of the sun to
                drive Pakistan's transition to clean energy, offering innovative
                solar systems for both residential and commercial needs.
              </p>
              <div className="project-tech">
                <span className="tech-tag">HTML5</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">Tailwind Css</span>
                <span className="tech-tag">Javascript</span>
                <span className="tech-tag">Php</span>
              </div>
              <div className="project-links">
                <a
                  href="https://maxwatt.pk/"
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fas fa-external-link-alt"></i> Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
