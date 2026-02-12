import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import './Welcome.css';

const About = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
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
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
      gradient.addColorStop(0, 'rgba(0, 128, 128, 0.1)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0.3)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      nodes.forEach((node) => {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fill();

        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        nodes.forEach((otherNode) => {
          const distance = Math.sqrt(
            (node.x - otherNode.x) ** 2 + (node.y - otherNode.y) ** 2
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

    window.addEventListener('resize', resizeCanvas);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div className="welcome-container">
      {/* Background Canvas */}
      <canvas ref={canvasRef} className="background-canvas" />

      {/* Header */}
      <header className="header">
        <img src="/logo-nmd-vC-FLJEj.svg" alt="Logo" className="site-logo" />
        <nav className="navigation">
          <NavLink to="/home" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>
          <NavLink to="/education" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Education</NavLink>
          <NavLink to="/skills" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Skills</NavLink>
          <NavLink to="/projects" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Projects</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink>
        </nav>
      </header>

      {/* Left Side Social Icons */}
      <div className="about-social-section">
  <div className="about-social-icons">

    <a href="https://facebook.com" className="social-icon" target="_blank" rel="noopener noreferrer">
      <i className="fab fa-facebook-f"></i>
    </a>

    <a 
      href="https://wa.me/923175497240?text=Hello%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect"
      className="social-icon"
      target="_blank"
      rel="noopener noreferrer"
    >
      <i className="fab fa-whatsapp"></i>
    </a>

    <a href="https://twitter.com" className="social-icon" target="_blank" rel="noopener noreferrer">
      <i className="fab fa-twitter"></i>
    </a>

    <a href="https://www.linkedin.com/in/syed-bilal-haider-kazmi-b52094326/" className="social-icon" target="_blank" rel="noopener noreferrer">
      <i className="fab fa-linkedin-in"></i>
    </a>

    <a href="https://github.com" className="social-icon" target="_blank" rel="noopener noreferrer">
      <i className="fab fa-github"></i>
    </a>

    <a
      href="/BS SoftwareEng(MernStack Developer_latest).pdf"
      className="social-icon"
      download="Malik_Awais_Ali_FullStack_Mern_Developer_CV.pdf"
      target="_blank"
      rel="noopener noreferrer"
    >
      <i className="fas fa-download"></i>
    </a>

  </div>
</div>


      {/* About Content */}
      <div className="about-section">
        <h1 className="about-title">
          About <span className="about-title-accent">Me</span>
        </h1>
        <div className="about-avatar-wrapper">
          <img
            src="/Ali.jpeg"
            alt="Malik Awais Ali"
            className="about-avatar"
          />
        </div>
        <h2 className="about-role">Mern Stack Developer</h2>
        <p className="about-description">
          Experienced Mern Stack Developer specializing in designing,
          developing, and implementing web applications using the MERN
          stack. Proficient in MongoDB, Express.js, React.js, and Node.js.
          Skilled in building RESTful APIs, integrating third-party services, and optimizing
          databases with MongoDB and Firebase. Strong foundation in Agile
          methodologies, with a proven ability to deliver scalable, high-quality
          solutions. Adept at managing the full software development life cycle,
          from planning and coding to deployment and ongoing support.
        </p>
      </div>
    </div>
  );
};

export default About;
