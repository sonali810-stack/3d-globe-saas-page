import React from 'react';
import Spline from '@splinetool/react-spline';
import '../styles/home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-spline-background">
          <Spline scene="https://prod.spline.design/76msIzMmk2nhd1WB/scene.splinecode" />
        </div>

        <div className="hero-content">
          <div className="hero-left">
            <p className="hero-eyebrow">Borderless SaaS Infrastructure</p>
            <h1 className="hero-title">
              We make global
              <span> data intelligence</span>
              <span> understandable.</span>
            </h1>
            <p className="hero-subtitle">
              NexusFlow connects your apps, users, and payments across the world with
              low‑latency APIs and real‑time observability.
            </p>
            <div className="hero-actions">
              <button className="hero-btn hero-btn-primary">Get started free</button>
              <button className="hero-btn hero-btn-ghost">Book a live demo</button>
            </div>
            <div className="hero-metadata">
              <div>
                <p className="meta-number">120+</p>
                <p className="meta-label">Countries served</p>
              </div>
              <div>
                <p className="meta-number">99.99%</p>
                <p className="meta-label">Uptime SLA</p>
              </div>
              <div>
                <p className="meta-number">45 ms</p>
                <p className="meta-label">Median latency</p>
              </div>
            </div>
          </div>

          {/* <div className="hero-right">
            <div className="hero-glass-card">
              <p className="card-label">Live traffic</p>
              <p className="card-value">3,482 active sessions</p>
              <p className="card-foot">Streaming across 6 global regions</p>
            </div>
          </div> */}
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section">
        <p className="trust-overline">Trusted by modern teams</p>
        <div className="trust-logos">
          <span>NovaPay</span>
          <span>CloudRail</span>
          <span>Datawave</span>
          <span>OrbitDesk</span>
          <span>SignalHub</span>
        </div>
      </section>

      {/* Core Features */}
      <section className="core-features-section">
        <div className="section-header">
          <h2>Everything you need to scale globally</h2>
          <p>One platform, infinite possibilities. Built for developers who ship fast.</p>
        </div>
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">🌐</div>
            <h3>Global edge network</h3>
            <p>
              Deploy to 200+ edge locations worldwide. Route traffic intelligently with automatic
              failover and health checks.
            </p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🔐</div>
            <h3>Enterprise security</h3>
            <p>
              SOC 2 Type II certified. End-to-end encryption, role-based access control, and
              audit logs included.
            </p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">⚡</div>
            <h3>Lightning fast APIs</h3>
            <p>
              Sub-50ms response times globally. GraphQL and REST support with automatic caching
              and CDN integration.
            </p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📊</div>
            <h3>Real-time analytics</h3>
            <p>
              Monitor every request with millisecond precision. Custom dashboards, alerts, and
              integrations with your tools.
            </p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🔄</div>
            <h3>Auto-scaling</h3>
            <p>
              Scale from zero to millions of requests seamlessly. Pay only for what you use with
              transparent pricing.
            </p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🛠️</div>
            <h3>Developer-first</h3>
            <p>
              Comprehensive SDKs for every language. Clear documentation, webhooks, and CLI
              tools for automation.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works-section">
        <div className="section-header">
          <h2>Get started in minutes</h2>
          <p>From signup to production in three simple steps</p>
        </div>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">01</div>
            <h3>Sign up & configure</h3>
            <p>
              Create your account and set up your first project. Choose your regions, configure
              authentication, and customize settings.
            </p>
            <div className="step-visual">
              <div className="code-snippet">
                <code>npx NexusFlow init</code>
              </div>
            </div>
          </div>
          <div className="step-card">
            <div className="step-number">02</div>
            <h3>Integrate APIs</h3>
            <p>
              Use our SDKs or REST APIs to connect your application. Full TypeScript support and
              auto-generated client libraries.
            </p>
            <div className="step-visual">
              <div className="code-snippet">
                <code>import {'{ NexusFlowClient }'} from '@NexusFlow/sdk'</code>
              </div>
            </div>
          </div>
          <div className="step-card">
            <div className="step-number">03</div>
            <h3>Deploy & monitor</h3>
            <p>
              Push to production with zero downtime. Monitor performance, set up alerts, and
              scale automatically as you grow.
            </p>
            <div className="step-visual">
              <div className="code-snippet">
                <code>NexusFlow deploy --prod</code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <p className="stat-value">2.5B+</p>
            <p className="stat-label">API requests per day</p>
          </div>
          <div className="stat-item">
            <p className="stat-value">99.99%</p>
            <p className="stat-label">Guaranteed uptime</p>
          </div>
          <div className="stat-item">
            <p className="stat-value">200+</p>
            <p className="stat-label">Edge locations</p>
          </div>
          <div className="stat-item">
            <p className="stat-value">12ms</p>
            <p className="stat-label">Average response time</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="section-header">
          <h2>Loved by developers worldwide</h2>
          <p>See what our customers have to say</p>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <p className="testimonial-quote">
              "NexusFlow reduced our API latency by 60% and saved us thousands in infrastructure
              costs. The developer experience is phenomenal."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">SR</div>
              <div>
                <p className="author-name">Sarah Rodriguez</p>
                <p className="author-title">CTO, DataFlow Inc</p>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-quote">
              "We migrated from AWS to NexusFlow in a weekend. The automation and monitoring tools
              are game-changing for our team."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">JK</div>
              <div>
                <p className="author-name">James Kim</p>
                <p className="author-title">Lead Engineer, CloudSync</p>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-quote">
              "The global edge network is incredible. Our users in Asia now have the same
              experience as those in North America."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">MP</div>
              <div>
                <p className="author-name">Maria Patel</p>
                <p className="author-title">Product Lead, GlobalChat</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="integrations-section">
        <div className="section-header">
          <h2>Integrates with your stack</h2>
          <p>Connect with the tools you already use</p>
        </div>
        <div className="integrations-grid">
          <div className="integration-card">React</div>
          <div className="integration-card">Node.js</div>
          <div className="integration-card">Python</div>
          <div className="integration-card">Go</div>
          <div className="integration-card">PostgreSQL</div>
          <div className="integration-card">MongoDB</div>
          <div className="integration-card">Stripe</div>
          <div className="integration-card">Slack</div>
          <div className="integration-card">GitHub</div>
          <div className="integration-card">Vercel</div>
          <div className="integration-card">AWS</div>
          <div className="integration-card">Docker</div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to scale globally?</h2>
          <p>
            Join thousands of developers building the future with NexusFlow. Start free, upgrade as
            you grow.
          </p>
          <div className="cta-actions">
            <button className="cta-btn cta-btn-primary">Start building for free</button>
            <button className="cta-btn cta-btn-secondary">Talk to sales</button>
          </div>
          <p className="cta-note">No credit card required • 14-day free trial • Cancel anytime</p>
        </div>
      </section>
    </div>
  );
};

export default Home;

