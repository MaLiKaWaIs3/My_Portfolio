import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import './Welcome.css';

const Contact = () => {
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

      nodes.forEach(node => {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fill();

        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        nodes.forEach(otherNode => {
          const distance = Math.sqrt(
            Math.pow(node.x - otherNode.x, 2) + Math.pow(node.y - otherNode.y, 2)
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
      <canvas ref={canvasRef} className="background-canvas"></canvas>

      {/* Header Navigation */}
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

      {/* Contact Section */}
      <div className="contact-container">
        <h1 className="contact-title">Contact Me!</h1>

        <div className="contact-content">
          {/* Contact Form */}
          <div className="contact-form">
            <form>
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input type="text" id="firstName" className="form-input" placeholder="Enter your first name" />
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input type="text" id="lastName" className="form-input" placeholder="Enter your last name" />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" className="form-input" placeholder="Enter your email address" />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" className="form-input" placeholder="Enter your phone number" />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea id="message" className="form-textarea" placeholder="Enter your message" rows="5"></textarea>
              </div>

              <button type="submit" className="btn btn-primary form-submit">Send Message</button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="contact-info">
            <div className="contact-method">
              <i className="fas fa-phone contact-icon"></i>
              <div>
                <h3>Phone</h3>
                <p>+92 3175497240</p>
              </div>
            </div>

            <div className="contact-method">
              <i className="fab fa-whatsapp contact-icon"></i>
              <div>
                <h3>Whatsapp</h3>
                <p>+92 3175497240</p>
              </div>
            </div>

            <div className="contact-method">
              <i className="fas fa-envelope contact-icon"></i>
              <div>
                <h3>Email</h3>
                <p>maliksali088@gmail.com</p>
              </div>
            </div>

            {/* Social Icons with consistent spacing */}
            <div className="social-icons" style={{ marginTop: '1rem' }}>
              <a href="https://facebook.com" className="social-icon" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a 
      href="https://wa.me/923175497240?text=Hello%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect"
      className="social-icon" 
      target="_blank" 
      rel="noopener noreferrer"
      aria-label="Contact on WhatsApp"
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
        </div>
      </div>
    </div>
  );
};

export default Contact;