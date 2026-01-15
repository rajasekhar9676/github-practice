import './App.css';

function App() {
  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">MyWebsite</h1>
          <ul className="nav-menu">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h2>Welcome to Our Website</h2>
          <p>Build amazing things with us</p>
          <button className="cta-button">Get Started</button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About Us</h2>
        <p>
          We are a team of passionate developers and designers creating innovative solutions
          for businesses around the world.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <h2>Our Services</h2>
        <div className="service-grid">
          <div className="service-card">
            <h3>Web Development</h3>
            <p>Building responsive and modern web applications</p>
          </div>
          <div className="service-card">
            <h3>Design</h3>
            <p>Creating beautiful and user-friendly interfaces</p>
          </div>
          <div className="service-card">
            <h3>Consulting</h3>
            <p>Expert advice to help your business grow</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Get In Touch</h2>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 MyWebsite. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
