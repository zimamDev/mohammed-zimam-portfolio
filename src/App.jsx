import { useState } from 'react';
import './App.css';
import emailjs from '@emailjs/browser';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="portfolio">

      
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">ZIMAM<span>.</span></a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
      </nav>


      {/* HOME */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="intro">HELLO, I'M</p>
          <h1>Mohammed <span>Zimam</span></h1>
          <h2>Frontend Developer</h2>

          <p className="description">
            I build modern, responsive and user-friendly websites
            using modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">View My Work</a>
            <a href="#contact" className="btn-outline">Contact Me</a>
            <a href="/resume.pdf" download="Mohammed_Zimam_CV.pdf" className="btn-outline">
              Download CV
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-circle">
            <img src="/images/profile.jpeg" alt="Mohammed Zimam" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about section" id="about">
        <p className="section-subtitle">GET TO KNOW ME</p>
        <h2 className="section-title">About <span>Me</span></h2>

        <div className="about-content">
          <div className="about-text">
            <h3>I'm a Frontend Developer</h3>
            <p>
              I'm a passionate Frontend Developer interested in
              creating beautiful and responsive web applications.
              I enjoy learning new technologies and improving my
              development skills.
            </p>
            <p>
              My goal is to build clean, modern and user-friendly
              websites that provide a great user experience.
            </p>
            <a href="#contact" className="btn-primary">Let's Talk</a>
          </div>

          <div className="about-card">
            <h3>My Focus</h3>
            <p>Web Development</p>
            <p>Responsive Design</p>
            <p>UI/UX Design</p>
            <p>Modern Technologies</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills section" id="skills">
        <p className="section-subtitle">WHAT I KNOW</p>
        <h2 className="section-title">My <span>Skills</span></h2>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>HTML5</h3>
            <p>Semantic and structured web pages</p>
          </div>
          <div className="skill-card">
            <h3>CSS3</h3>
            <p>Modern styling and responsive layouts</p>
          </div>
          <div className="skill-card">
            <h3>JavaScript</h3>
            <p>Interactive website functionality</p>
          </div>
          <div className="skill-card">
            <h3>React.js</h3>
            <p>Reusable component-based interfaces</p>
          </div>
          <div className="skill-card">
            <h3>Next.js</h3>
            <p>Modern React web development</p>
          </div>
          <div className="skill-card">
            <h3>Bootstrap 5</h3>
            <p>Responsive and flexible UI design</p>
          </div>
          <div className="skill-card">
            <h3>Figma</h3>
            <p>UI design and wireframing</p>
          </div>
          <div className="skill-card">
            <h3>Git & GitHub</h3>
            <p>Version control and collaboration</p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects section" id="projects">
        <p className="section-subtitle">MY RECENT WORK</p>
        <h2 className="section-title">My <span>Projects</span></h2>

        <div className="projects-grid">
          <div className="project-card">
            <div className="project-image prime">PRIME WATCH</div>
            <div className="project-info">
              <h3>PRIME WATCH</h3>
              <p>
                A luxury watch e-commerce website with product
                browsing, shopping cart, wishlist and order management.
              </p>
              <div className="project-tags">
                <span>Laravel</span>
                <span>PHP</span>
                <span>MySQL</span>
                <span>Bootstrap</span>
              </div>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image futsal">FUTSAL ARENA</div>
            <div className="project-info">
              <h3>FUTSAL ARENA</h3>
              <p>
                A sports booking platform designed for futsal,
                cricket activities and sports experiences.
              </p>
              <div className="project-tags">
                <span>React</span>
                <span>Laravel</span>
                <span>PHP</span>
                <span>MySQL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      {/* CONTACT */}
      <section className="contact section" id="contact">
        <p className="section-subtitle">GET IN TOUCH</p>
        <h2 className="section-title">Contact <span>Me</span></h2>

        <div className="contact-content">

          <div className="contact-info">
            <h3>Let's Work Together!</h3>
            <p>
              Have a project idea or an opportunity?
              Feel free to contact me. I'd love to hear from you.
            </p>

            <div className="contact-item">
              <strong>Email</strong>
              <p>
                <a href="mailto:mohammedzimam411@gmail.com">
                  mohammedzimam411@gmail.com
                </a>
              </p>
            </div>

            <div className="contact-item">
              <strong>Location</strong>
              <p>Sri Lanka, Puttalam, Kalpitiya</p>
            </div>

            <div className="contact-item">
              <strong>GitHub</strong>
              <p>
                <a href="https://github.com/zimamDev" target="_blank" rel="noreferrer">
                  github.com/zimamDev
                </a>
              </p>
            </div>

            <div className="contact-item">
              <strong>LinkedIn</strong>
              <p>
                <a href="https://www.linkedin.com/in/mohammed-zimam-6a2452306?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
                  My LinkedIn Profile
                </a>
              </p>
            </div>
          </div>


<div className="social-links">
  <a
    href="https://github.com/zimamDev"
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub"
  >
    <i className="bi bi-github"></i>
  </a>

  <a
    href="https://www.linkedin.com/in/mohammed-zimam-6a2452306/"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
  >
    <i className="bi bi-linkedin"></i>
  </a>
</div>


          
<form
  className="contact-form"
  onSubmit={async (e) => {
    e.preventDefault();

    const form = e.target;

    const templateParams = {
      from_name: form.from_name.value,
      from_email: form.from_email.value,
      subject: form.subject.value,
      message: form.message.value,
    };

    try {
      await emailjs.send(
        'service_h1ysiw4',
        'template_ldqlwe4',
        templateParams,
        'EhFtwDxFdJIIAVQ0O'
      );

      alert('Message sent successfully!');
      form.reset();
    } catch (error) {
      console.error('Email error:', error);
      alert('Message sending failed. Please try again.');
    }
  }}
>
  <input
    type="text"
    name="from_name"
    placeholder="Your Name"
    required
  />

  <input
    type="email"
    name="from_email"
    placeholder="Your Email"
    required
  />

  <input
    type="text"
    name="subject"
    placeholder="Subject"
    required
  />

  <textarea
    name="message"
    placeholder="Your Message"
    rows="5"
    required
  ></textarea>

  <button type="submit" className="btn-primary">
    Send Message
  </button>
</form>


        </div>
      </section>


      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">ZIMAM<span>.</span></a>
        <p>Designed & Built by Mohammed Zimam</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <p className="copyright">
          © 2026 Mohammed Zimam. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
