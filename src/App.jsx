import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="website">

     {/* Navigation */}
<header className="navbar">
  <h2 className="logo">MADEBYSEBI<span>.</span></h2>

  <button
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    {menuOpen ? "✕" : "☰"}
  </button>

  <nav className={menuOpen ? "nav-links active" : "nav-links"}>
    <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
    <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
    <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a>
    <a href="#why-us" onClick={() => setMenuOpen(false)}>Why Choose Us</a>
    <a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a>
    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
    <a href="#get-started" onClick={() => setMenuOpen(false)}>Get Started</a>
  </nav>
</header>
      {/* Hero Section */}
     <section className="hero" id="home">
  <div className="hero-content">

    <p className="eyebrow">
      CREATIVE DIGITAL MARKETING AGENCY
    </p>

    <h1>
      We Turn Ideas Into
      <span> Powerful Brands.</span>
    </h1>

    <p className="hero-description">
      We help ambitious businesses grow through creative branding,
      strategic social media management and digital marketing
      that gets people talking.
    </p>

    <div className="hero-buttons">
      <a href="#services" className="primary-btn">
        Explore Our Services
      </a>

      <a href="#about" className="secondary-btn">
        About Us
      </a>
    </div>

  </div>
</section>
      {/* About Section */}
      <section className="about" id="about">
        <div className="about-content">
          <p className="eyebrow">WHO WE ARE</p>

          <h2>
            Turning Ideas Into
            <span> Digital Impact.</span>
          </h2>

          <p>
            MADEBYSEBI is a creative digital marketing
            agency focused on helping businesses build
            strong brands, connect with their audiences
            and grow online.
          </p>

          <p>
            We combine creativity, strategy and technology
            to help brands stand out in today's digital world.
          </p>

          <a href="#contact" className="primary-button">
            Work With Us
          </a>
        </div>

        <div className="about-box">
          <span>CREATIVITY</span>
          <h3>Ideas that make brands unforgettable.</h3>
          <p>Creative thinking. Strategic growth. Real impact.</p>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">

        <div className="section-heading">
          <p className="eyebrow">WHAT WE DO</p>
          <h2>Services That Help Your Brand <span>Grow.</span></h2>
          <p>
            Everything your business needs to build a
            powerful digital presence.
          </p>
        </div>

        <div className="services-grid">

          <div className="service-card">
            <span>01</span>
            <h3>Social Media Management</h3>
            <p>
              We manage your social media platforms,
              create engaging posts and help your
              brand connect with the right audience.
            </p>
          </div>

          <div className="service-card">
            <span>02</span>
            <h3>Content Creation</h3>
            <p>
              Creative graphics, videos and visual
              content that capture attention and
              communicate your brand message.
            </p>
          </div>

          <div className="service-card">
            <span>03</span>
            <h3>Digital Advertising</h3>
            <p>
              Strategic online advertising campaigns
              designed to increase visibility and
              attract potential customers.
            </p>
          </div>

          <div className="service-card">
            <span>04</span>
            <h3>Brand Identity</h3>
            <p>
              We help businesses build a recognizable
              identity through consistent visuals,
              messaging and creative direction.
            </p>
          </div>

        </div>
      </section>
      {/* Portfolio Section */}
      <section className="portfolio" id="portfolio">
        <div className="section-heading">
          <p className="eyebrow">OUR WORK</p>
          <h2>Creative Work That Makes <span>An Impact.</span></h2>
          <p>
            We turn ideas into powerful digital experiences that help brands
            stand out and connect with their audience.
          </p>
        </div>

        <div className="portfolio-grid">
          <div className="portfolio-card">
            <div className="portfolio-image portfolio-one"></div>
            <h3>Social Media Campaigns</h3>
            <p>Creative campaigns designed to grow engagement.</p>
          </div>

          <div className="portfolio-card">
            <div className="portfolio-image portfolio-two"></div>
            <h3>Brand Identity</h3>
            <p>Unique visuals that give businesses a memorable identity.</p>
          </div>

          <div className="portfolio-card">
            <div className="portfolio-image portfolio-three"></div>
            <h3>Content Creation</h3>
            <p>Eye-catching content that tells your brand story.</p>
          </div>
        </div>
      </section>
            {/* Why Choose Us Section */}
      <section className="why-us" id="why-us">
        <div className="section-heading">
          <p className="eyebrow">WHY MADEBYSEBI</p>
          <h2>More Than Marketing. <span>Real Growth.</span></h2>
          <p>
            We combine creativity, strategy and consistency to help businesses
            build stronger brands and achieve meaningful results.
          </p>
        </div>

        <div className="why-grid">
          <div className="why-card">
            <span>01</span>
            <h3>Creative Thinking</h3>
            <p>Fresh ideas and unique content that make your brand stand out.</p>
          </div>

          <div className="why-card">
            <span>02</span>
            <h3>Strategic Approach</h3>
            <p>Every decision is guided by your business goals and audience.</p>
          </div>

          <div className="why-card">
            <span>03</span>
            <h3>Consistent Results</h3>
            <p>We focus on steady improvement and long-term brand growth.</p>
          </div>
        </div>
      </section>
            {/* Testimonials Section */}
      <section className="testimonials" id="testimonials">
        <div className="section-heading">
          <p className="eyebrow">CLIENT FEEDBACK</p>
          <h2>Words From Our <span>Clients.</span></h2>
          <p>
            Building strong relationships and delivering meaningful experiences
            is at the heart of everything we do.
          </p>
        </div>

        <div className="testimonial-grid">
          <div className="testimonial-card">
            <p>
              "MADEBYSEBI brought fresh ideas to our brand and helped us
              improve our online presence."
            </p>
            <h3>Business Owner</h3>
            <span>Client Feedback</span>
          </div>

          <div className="testimonial-card">
            <p>
              "Their creativity and attention to detail made our brand
              presentation stand out."
            </p>
            <h3>Entrepreneur</h3>
            <span>Client Feedback</span>
          </div>
        </div>
      </section>
            {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="section-heading">
          <p className="eyebrow">LET'S TALK</p>
          <h2>Ready to Grow Your <span>Brand?</span></h2>
          <p>
            Have a project in mind? Let's discuss how we can help your
            business grow.
          </p>
        </div>
<div className="contact-content">

  <div className="contact-info">
    <h3>Let's Create Something Great.</h3>

    <p>
      Reach out to us and let's start a conversation.
      We're ready to help bring your ideas to life.
    </p>

    <div className="contact-detail">
      <span>Email</span>
      <p>hello@madebysebi.com</p>
    </div>

    <div className="contact-detail">
      <span>Location</span>
      <p>Accra, Ghana</p>
    </div>
  </div>

  <div className="contact-card">
    <span>HAVE A PROJECT IN MIND?</span>

    <h3>Let's Build Something Amazing Together.</h3>

    <p>
      Your next big idea deserves the right creative team.
      Let's make it happen.
    </p>

    <a href="#get-started" className="contact-button">
      Start a Project
    </a>
  </div>

</div>

</section>

{/* Get Started Section */}
      <section className="get-started" id="get-started">
        <div className="section-heading">
          <p className="eyebrow">START YOUR JOURNEY</p>
          <h2>Let's Build Something <span>Great Together.</span></h2>
          <p>
            Tell us a little about yourself and your business.
            We'll be happy to discuss your next big idea.
          </p>
        </div>

        <form className="start-form">
          <input type="text" placeholder="Your Full Name" required />
          <input type="email" placeholder="Your Email Address" required />
          <input type="text" placeholder="Your Business or Brand Name" required />
          <textarea
            placeholder="What would you like us to help you with?"
            rows="5"
            required
          ></textarea>
          <button type="submit">Get Started</button>
        </form>
      </section>
           
{/* Footer */}
<footer className="footer">
  <div className="footer-content">

    <div className="footer-brand">
      <h2>MADEBYSEBI<span>.</span></h2>
      <p>
        We help businesses turn creative ideas into powerful brands
        through strategy, design and digital marketing.
      </p>
    </div>

    <div className="footer-links">
      <h3>Quick Links</h3>
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#services">Services</a>
      <a href="#portfolio">Portfolio</a>
      <a href="#contact">Contact</a>
    </div>

    <div className="footer-contact">
      <h3>Get In Touch</h3>
      <p>Accra, Ghana</p>
      <a href="#get-started">Start a Project</a>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© {new Date().getFullYear()} MADEBYSEBI. All rights reserved.</p>
    <p>Building Brands. Creating Impact.</p>
  </div>
</footer>
    </div>
  );
}

export default App;
