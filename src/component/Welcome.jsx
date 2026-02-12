import React, { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Welcome.css";

const Welcome = () => {
  const canvasRef = useRef(null);
  const [typedTitle, setTypedTitle] = useState("");
  const [isTypingDone, setIsTypingDone] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const fullTitle = "Full Stack -Mern Developer";

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Canvas animation code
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
    const nodeCount = isMobile ? 30 : 50;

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
  }, [isMobile]);

  // Typing effect
  useEffect(() => {
    setTypedTitle("");
    setIsTypingDone(false);
    const typingInterval = setInterval(() => {
      setTypedTitle((prev) => {
        if (prev.length < fullTitle.length) {
          return prev + fullTitle[prev.length];
        } else {
          clearInterval(typingInterval);
          setIsTypingDone(true);
          return prev;
        }
      });
    }, 100);
    return () => clearInterval(typingInterval);
  }, []);

  return (
    <div className="welcome-container">
      <canvas ref={canvasRef} className="background-canvas"></canvas>

      {/* Header */}
      <header className="header">
        {!isMobile && (
          <img src="/logo-nmd-vC-FLJEj.svg" alt="Logo" className="site-logo" />
        )}
        {isMobile && (
          <img src="/logo-nmd-vC-FLJEj.svg" alt="Logo" className="site-logo" />
        )}
        <nav className={`navigation ${isMenuOpen ? "active" : ""}`}>
          <NavLink
            to="/home"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </NavLink>
          <NavLink
            to="/education"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={() => setIsMenuOpen(false)}
          >
            Education
          </NavLink>
          <NavLink
            to="/skills"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={() => setIsMenuOpen(false)}
          >
            Skills
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={() => setIsMenuOpen(false)}
          >
            Projects
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </NavLink>
        </nav>
        {isMobile && (
          <div
            className={`mobile-menu-toggle ${isMenuOpen ? "active" : ""}`}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-left">
          <h1 className="greeting">Hi, I'm Malik Awais Ali</h1>
          <h2 className="title">
            {typedTitle}
            {!isTypingDone && <span className="typing-cursor">|</span>}
          </h2>
          <p className="description">
            MERN Stack Developer and Software Engineer skilled in building
            scalable, full-stack web applications with MongoDB, Express.js,
            React.js, and Node.js, delivering clean code and seamless user
            experiences.
          </p>
          <div className="action-buttons">

  {/* Hire Me → Gmail */}
  <a
    href="https://mail.google.com/mail/?view=cm&fs=1&to=maliksali088@gmail.com"

    className="btn btn-primary"
  >
    Hire Me
  </a>

  {/* Let's Talk → WhatsApp */}
  <a
    href="https://wa.me/923175497240?text=Hello%20Awais%20I%20saw%20your%20portfolio%20and%20want%20to%20talk"
    className="btn btn-secondary"
    target="_blank"
    rel="noopener noreferrer"
  >
    Let's Talk
  </a>

</div>

        </div>
      </main>

      {/* Social Media */}
      <div className="social-section">
        <div className="social-icons">
          <a
            href="https://facebook.com"
            className="social-icon"
            target="_blank"
            rel="noopener noreferrer"
          >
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

          <a
            href="https://twitter.com"
            className="social-icon"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-twitter"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/malik-awais-ali/"
            className="social-icon"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-linkedin-in"></i>
          </a>

          <a
            href="https://github.com/MaLiKaWaIs3"
            className="social-icon"
            target="_blank"
            rel="noopener noreferrer"
          >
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
  );
};

export default Welcome;
