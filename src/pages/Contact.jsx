import React, { useState } from 'react';
import '../styles/contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    message: '',
    interest: 'general'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! We'll get back to you within 24 hours.`);
    setFormData({
      name: '',
      email: '',
      company: '',
      role: '',
      message: '',
      interest: 'general'
    });
  };

  return (
    <div className="page contact-page">
      {/* Contact Hero */}
      <header className="contact-hero">
        <h1>Let's talk</h1>
        <p>
          Have a question or want to explore a partnership? Our team is here to help you succeed.
        </p>
      </header>

      {/* Contact Options */}
      <section className="contact-options">
        <div className="contact-methods">
          <div className="contact-method-card">
            <div className="method-icon">💬</div>
            <h3>Sales</h3>
            <p>Speak with our sales team about pricing, features, and custom solutions.</p>
            <a href="mailto:sales@NexusFlowglobal.com" className="method-link">
              sales@NexusFlowglobal.com
            </a>
          </div>

          <div className="contact-method-card">
            <div className="method-icon">🛠️</div>
            <h3>Technical Support</h3>
            <p>Get help with implementation, troubleshooting, and technical questions.</p>
            <a href="mailto:support@NexusFlowglobal.com" className="method-link">
              support@NexusFlowglobal.com
            </a>
          </div>

          <div className="contact-method-card">
            <div className="method-icon">🤝</div>
            <h3>Partnerships</h3>
            <p>Explore integration opportunities and strategic partnerships.</p>
            <a href="mailto:partners@NexusFlowglobal.com" className="method-link">
              partners@NexusFlowglobal.com
            </a>
          </div>

          <div className="contact-method-card">
            <div className="method-icon">📰</div>
            <h3>Press & Media</h3>
            <p>Media inquiries, press releases, and brand assets.</p>
            <a href="mailto:press@NexusFlowglobal.com" className="method-link">
              press@NexusFlowglobal.com
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="form-container">
          <div className="form-header">
            <h2>Send us a message</h2>
            <p>Fill out the form below and we'll get back to you within 24 hours</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Work Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="company">Company</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  placeholder="Your Company Inc."
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="role">Your Role</label>
                <input
                  type="text"
                  id="role"
                  name="role"
                  placeholder="CTO, Developer, etc."
                  value={formData.role}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="interest">I'm interested in</label>
              <select
                id="interest"
                name="interest"
                value={formData.interest}
                onChange={handleChange}
              >
                <option value="general">General inquiry</option>
                <option value="sales">Sales & pricing</option>
                <option value="technical">Technical support</option>
                <option value="partnership">Partnership opportunities</option>
                <option value="demo">Schedule a demo</option>
                <option value="enterprise">Enterprise solutions</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Tell us about your project and how we can help..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="submit-btn">
              Send message
            </button>

            <p className="form-note">
              By submitting this form, you agree to our{' '}
              <a href="#!">Privacy Policy</a> and{' '}
              <a href="#!">Terms of Service</a>
            </p>
          </form>
        </div>

        <div className="contact-sidebar">
          <div className="sidebar-card">
            <h3>Global Offices</h3>
            
            <div className="office-item">
              <h4>🇮🇳 Bangalore, India</h4>
              <p>Koramangala, Bangalore</p>
              <p>Karnataka 560034</p>
            </div>

            <div className="office-item">
              <h4>🇺🇸 San Francisco, USA</h4>
              <p>Market Street</p>
              <p>San Francisco, CA 94103</p>
            </div>

            <div className="office-item">
              <h4>🇬🇧 London, UK</h4>
              <p>Shoreditch</p>
              <p>London EC2A 3AY</p>
            </div>

            <div className="office-item">
              <h4>🇸🇬 Singapore</h4>
              <p>Marina Bay</p>
              <p>Singapore 018956</p>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Quick Links</h3>
            <ul className="quick-links">
              <li><a href="#!">📚 Documentation</a></li>
              <li><a href="#!">💡 API Reference</a></li>
              <li><a href="#!">🎓 Developer Guide</a></li>
              <li><a href="#!">💬 Community Forum</a></li>
              <li><a href="#!">📊 Status Page</a></li>
            </ul>
          </div>

          <div className="sidebar-card">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#!" className="social-link">Twitter</a>
              <a href="#!" className="social-link">LinkedIn</a>
              <a href="#!" className="social-link">GitHub</a>
              <a href="#!" className="social-link">YouTube</a>
            </div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="support-section">
        <div className="section-header">
          <h2>Get instant help</h2>
          <p>Explore our resources for immediate assistance</p>
        </div>

        <div className="support-grid">
          <div className="support-card">
            <div className="support-icon">📖</div>
            <h3>Documentation</h3>
            <p>
              Comprehensive guides, tutorials, and API references to help you get started and build
              faster.
            </p>
            <a href="#!" className="support-link">Browse docs →</a>
          </div>

          <div className="support-card">
            <div className="support-icon">💬</div>
            <h3>Community Forum</h3>
            <p>
              Join thousands of developers in our community. Ask questions, share knowledge, and
              connect.
            </p>
            <a href="#!" className="support-link">Join forum →</a>
          </div>

          <div className="support-card">
            <div className="support-icon">🎥</div>
            <h3>Video Tutorials</h3>
            <p>
              Step-by-step video guides covering everything from basic setup to advanced
              configurations.
            </p>
            <a href="#!" className="support-link">Watch now →</a>
          </div>

          <div className="support-card">
            <div className="support-icon">📊</div>
            <h3>System Status</h3>
            <p>
              Real-time status updates, incident reports, and uptime history for all our services.
            </p>
            <a href="#!" className="support-link">Check status →</a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq">
        <div className="section-header">
          <h2>Common questions</h2>
        </div>

        <div className="faq-grid">
          <div className="faq-item">
            <h4>What's your average response time?</h4>
            <p>
              We aim to respond to all inquiries within 24 hours on business days. Enterprise
              customers receive priority support with response times under 4 hours.
            </p>
          </div>

          <div className="faq-item">
            <h4>Do you offer phone support?</h4>
            <p>
              Phone support is available for Pro and Enterprise customers. Community and Growth plan
              users can access email and chat support.
            </p>
          </div>

          <div className="faq-item">
            <h4>Can I schedule a demo?</h4>
            <p>
              Yes! Select "Schedule a demo" in the form above, and our team will arrange a
              personalized walkthrough of our platform.
            </p>
          </div>

          <div className="faq-item">
            <h4>How do I report a security issue?</h4>
            <p>
              Please email security@NexusFlowglobal.com immediately. We take security seriously and
              will respond within 2 hours.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

