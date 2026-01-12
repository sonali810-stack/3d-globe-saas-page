import React from 'react';
import '../styles/about.css';

const About = () => {
  return (
    <div className="page about-page">
      {/* About Hero */}
      <header className="about-hero">
        <h1>Built to connect the world</h1>
        <p>
          We're on a mission to make global infrastructure accessible to every developer. Started
          in 2022, NexusFlow now powers thousands of applications worldwide.
        </p>
      </header>

      {/* Mission & Vision */}
      <section className="mission-section">
        <div className="mission-grid">
          <div className="mission-card">
            <div className="mission-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To democratize global infrastructure and enable any developer to ship worldwide on
              day one—without the complexity of managing servers in 50 data centers.
            </p>
          </div>
          <div className="mission-card">
            <div className="mission-icon">🚀</div>
            <h3>Our Vision</h3>
            <p>
              A world where geographic boundaries don't limit innovation. Where a developer in
              Bangalore can serve users in São Paulo as easily as serving their neighbor.
            </p>
          </div>
          <div className="mission-card">
            <div className="mission-icon">💡</div>
            <h3>Our Values</h3>
            <p>
              Developer-first thinking, radical transparency, and relentless focus on performance.
              We build tools we'd want to use ourselves.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="story-content">
          <div className="story-text">
            <h2>The NexusFlow story</h2>
            <p>
              NexusFlow was founded in 2022 by a team of infrastructure engineers who were frustrated
              with the complexity of deploying global applications. We spent years building
              distributed systems at companies like Google, AWS, and Stripe—and we knew there had
              to be a better way.
            </p>
            <p>
              What started as an open-source edge routing layer quickly evolved into a complete
              platform for global SaaS infrastructure. Today, NexusFlow handles billions of requests
              daily for companies ranging from YC startups to Fortune 500 enterprises.
            </p>
            <p>
              We're backed by leading investors including Sequoia Capital, Andreessen Horowitz, and
              Y Combinator, and we're just getting started.
            </p>
          </div>
          <div className="story-visual">
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-year">2022</div>
                <div className="timeline-content">
                  <h4>Founded</h4>
                  <p>NexusFlow launched with 3 regions and 50 beta customers</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2023</div>
                <div className="timeline-content">
                  <h4>Series A</h4>
                  <p>Raised $25M, expanded to 100+ edge locations</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2024</div>
                <div className="timeline-content">
                  <h4>Global Scale</h4>
                  <p>Reached 1B+ daily requests, 5000+ customers</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2025</div>
                <div className="timeline-content">
                  <h4>Today</h4>
                  <p>200+ locations, serving 120+ countries</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats-section">
        <div className="about-stats-grid">
          <div className="about-stat-card">
            <p className="stat-number">5,000+</p>
            <p className="stat-label">Active customers</p>
          </div>
          <div className="about-stat-card">
            <p className="stat-number">200+</p>
            <p className="stat-label">Edge locations</p>
          </div>
          <div className="about-stat-card">
            <p className="stat-number">2.5B+</p>
            <p className="stat-label">Daily API requests</p>
          </div>
          <div className="about-stat-card">
            <p className="stat-number">120+</p>
            <p className="stat-label">Countries served</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="section-header">
          <h2>Meet our team</h2>
          <p>We're a globally distributed team of builders, dreamers, and problem solvers</p>
        </div>
        
        <div className="leadership-grid">
          <div className="team-member">
            <div className="member-avatar">AK</div>
            <h3>Arjun Kumar</h3>
            <p className="member-role">CEO & Co-founder</p>
            <p className="member-bio">
              Previously led infrastructure at Google Cloud. Stanford CS grad with a passion for
              distributed systems.
            </p>
          </div>
          
          <div className="team-member">
            <div className="member-avatar">SM</div>
            <h3>Sarah Martinez</h3>
            <p className="member-role">CTO & Co-founder</p>
            <p className="member-bio">
              Ex-AWS Principal Engineer. Built edge computing platforms serving millions of users
              globally.
            </p>
          </div>
          
          <div className="team-member">
            <div className="member-avatar">RK</div>
            <h3>Rohan Kapoor</h3>
            <p className="member-role">VP of Engineering</p>
            <p className="member-bio">
              Former Stripe infrastructure lead. Expert in building reliable, scalable payment
              systems.
            </p>
          </div>
          
          <div className="team-member">
            <div className="member-avatar">EL</div>
            <h3>Emily Liu</h3>
            <p className="member-role">Head of Product</p>
            <p className="member-bio">
              Product leader from Vercel. Focused on creating delightful developer experiences at
              scale.
            </p>
          </div>
          
          <div className="team-member">
            <div className="member-avatar">MS</div>
            <h3>Michael Santos</h3>
            <p className="member-role">VP of Sales</p>
            <p className="member-bio">
              20+ years in enterprise SaaS. Previously scaled sales teams at Salesforce and
              MongoDB.
            </p>
          </div>
          
          <div className="team-member">
            <div className="member-avatar">PP</div>
            <h3>Priya Patel</h3>
            <p className="member-role">Head of Customer Success</p>
            <p className="member-bio">
              Customer success veteran with experience at Twilio and Segment. Obsessed with customer
              happiness.
            </p>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="culture-section">
        <div className="section-header">
          <h2>Our culture & values</h2>
        </div>
        
        <div className="culture-grid">
          <div className="culture-card">
            <h3>🌍 Remote-first</h3>
            <p>
              We're a distributed team across 20+ countries. Work from anywhere, collaborate
              globally, and maintain work-life balance.
            </p>
          </div>
          
          <div className="culture-card">
            <h3>🎓 Continuous learning</h3>
            <p>
              $5,000 annual learning budget per employee. Attend conferences, take courses, or buy
              books—we invest in your growth.
            </p>
          </div>
          
          <div className="culture-card">
            <h3>🚀 Ship fast, iterate</h3>
            <p>
              We believe in rapid iteration and learning from real-world usage. Deploy on day one,
              get feedback, improve.
            </p>
          </div>
          
          <div className="culture-card">
            <h3>🤝 Radical transparency</h3>
            <p>
              Open salaries, open metrics, open roadmap. Everyone has context to make great
              decisions.
            </p>
          </div>
          
          <div className="culture-card">
            <h3>💪 Ownership mindset</h3>
            <p>
              Every team member is an owner, not just of code but of outcomes. We empower you to
              make decisions.
            </p>
          </div>
          
          <div className="culture-card">
            <h3>🌱 Sustainable pace</h3>
            <p>
              No hero culture. We believe in sustainable, long-term performance over burnout and
              crunch time.
            </p>
          </div>
        </div>
      </section>

      {/* Investors Section */}
      <section className="investors-section">
        <div className="section-header">
          <h2>Backed by the best</h2>
          <p>Trusted by leading investors and industry experts</p>
        </div>
        
        <div className="investors-grid">
          <div className="investor-card">Sequoia Capital</div>
          <div className="investor-card">Andreessen Horowitz</div>
          <div className="investor-card">Y Combinator</div>
          <div className="investor-card">Accel Partners</div>
          <div className="investor-card">Kleiner Perkins</div>
          <div className="investor-card">Index Ventures</div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="join-cta">
        <h2>Join us on our mission</h2>
        <p>We're always looking for talented people to join our team</p>
        <div className="join-buttons">
          <button className="cta-btn-primary">View open positions</button>
          <button className="cta-btn-secondary">Learn about our culture</button>
        </div>
      </section>
    </div>
  );
};

export default About;

