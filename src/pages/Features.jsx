import React from 'react';
import '../styles/features.css';

const Features = () => {
  return (
    <div className="page features-page">
      {/* Hero Header */}
      <header className="features-hero">
        <h1>Platform features built for scale</h1>
        <p>
          Everything you need to build, deploy, and manage global applications. From edge routing
          to real-time analytics, we've got you covered.
        </p>
      </header>

      {/* Core Platform Features */}
      <section className="platform-features">
        <div className="section-header">
          <h2>Core platform capabilities</h2>
        </div>
        <div className="features-detailed-grid">
          <div className="detailed-feature-card">
            <div className="feature-header">
              <div className="feature-icon-large">🌐</div>
              <h3>Global Edge Network</h3>
            </div>
            <p className="feature-description">
              Deploy your applications to 200+ edge locations across 6 continents. Automatic
              geo-routing ensures your users always connect to the nearest server.
            </p>
            <ul className="feature-list">
              <li>Automatic failover and redundancy</li>
              <li>Smart traffic routing with health checks</li>
              <li>Regional data residency compliance</li>
              <li>Custom edge caching rules</li>
            </ul>
          </div>

          <div className="detailed-feature-card">
            <div className="feature-header">
              <div className="feature-icon-large">🔐</div>
              <h3>Enterprise Security</h3>
            </div>
            <p className="feature-description">
              Bank-grade security with SOC 2 Type II certification. Protect your data with
              military-grade encryption and advanced threat detection.
            </p>
            <ul className="feature-list">
              <li>End-to-end TLS 1.3 encryption</li>
              <li>Role-based access control (RBAC)</li>
              <li>DDoS protection and WAF</li>
              <li>Complete audit logs and compliance reports</li>
            </ul>
          </div>

          <div className="detailed-feature-card">
            <div className="feature-header">
              <div className="feature-icon-large">⚡</div>
              <h3>Lightning-Fast APIs</h3>
            </div>
            <p className="feature-description">
              Built for speed with sub-50ms response times globally. GraphQL and REST support with
              automatic caching and CDN integration.
            </p>
            <ul className="feature-list">
              <li>Automatic request batching</li>
              <li>Intelligent cache invalidation</li>
              <li>HTTP/3 and QUIC support</li>
              <li>Compression and optimization</li>
            </ul>
          </div>

          <div className="detailed-feature-card">
            <div className="feature-header">
              <div className="feature-icon-large">📊</div>
              <h3>Real-Time Analytics</h3>
            </div>
            <p className="feature-description">
              Monitor every request with millisecond precision. Custom dashboards, alerts, and
              deep insights into your application performance.
            </p>
            <ul className="feature-list">
              <li>Live traffic visualization</li>
              <li>Custom metrics and dashboards</li>
              <li>Anomaly detection and alerts</li>
              <li>Export to your data warehouse</li>
            </ul>
          </div>

          <div className="detailed-feature-card">
            <div className="feature-header">
              <div className="feature-icon-large">🔄</div>
              <h3>Auto-Scaling Infrastructure</h3>
            </div>
            <p className="feature-description">
              Scale from zero to millions of requests seamlessly. Our infrastructure adapts in
              real-time based on your traffic patterns.
            </p>
            <ul className="feature-list">
              <li>Instant provisioning and scaling</li>
              <li>Predictive scaling algorithms</li>
              <li>Zero-downtime deployments</li>
              <li>Cost optimization recommendations</li>
            </ul>
          </div>

          <div className="detailed-feature-card">
            <div className="feature-header">
              <div className="feature-icon-large">🛠️</div>
              <h3>Developer Experience</h3>
            </div>
            <p className="feature-description">
              Built by developers, for developers. Comprehensive SDKs, CLI tools, and clear
              documentation to accelerate your workflow.
            </p>
            <ul className="feature-list">
              <li>SDKs for 10+ languages</li>
              <li>Powerful CLI and automation tools</li>
              <li>Webhooks and real-time events</li>
              <li>Interactive API playground</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="tech-specs-section">
        <div className="section-header">
          <h2>Technical specifications</h2>
          <p>Enterprise-grade infrastructure you can trust</p>
        </div>
        <div className="specs-grid">
          <div className="spec-card">
            <h4>Performance</h4>
            <ul>
              <li><strong>99.99%</strong> uptime SLA</li>
              <li><strong>&lt;50ms</strong> global latency</li>
              <li><strong>100K+</strong> req/sec per node</li>
              <li><strong>Zero</strong> cold starts</li>
            </ul>
          </div>
          <div className="spec-card">
            <h4>Scalability</h4>
            <ul>
              <li><strong>Auto-scaling</strong> in seconds</li>
              <li><strong>Unlimited</strong> concurrent users</li>
              <li><strong>Petabyte</strong> scale storage</li>
              <li><strong>Multi-region</strong> replication</li>
            </ul>
          </div>
          <div className="spec-card">
            <h4>Security</h4>
            <ul>
              <li><strong>SOC 2 Type II</strong> certified</li>
              <li><strong>ISO 27001</strong> compliant</li>
              <li><strong>GDPR & CCPA</strong> ready</li>
              <li><strong>256-bit</strong> encryption</li>
            </ul>
          </div>
          <div className="spec-card">
            <h4>Reliability</h4>
            <ul>
              <li><strong>Multi-zone</strong> redundancy</li>
              <li><strong>Automated</strong> backups</li>
              <li><strong>Point-in-time</strong> recovery</li>
              <li><strong>24/7</strong> monitoring</li>
            </ul>
          </div>
        </div>
      </section>

      {/* API & Integration */}
      <section className="api-section">
        <div className="section-header">
          <h2>Powerful APIs & integrations</h2>
          <p>Connect with the tools you love</p>
        </div>
        <div className="api-features-grid">
          <div className="api-card">
            <h3>RESTful API</h3>
            <p>Simple, intuitive REST endpoints with comprehensive documentation and examples.</p>
            <div className="api-example">
              <code>
                GET https://api.NexusFlow.io/v1/users
                <br />
                Authorization: Bearer YOUR_TOKEN
              </code>
            </div>
          </div>
          <div className="api-card">
            <h3>GraphQL Support</h3>
            <p>Query exactly what you need with our flexible GraphQL API and real-time subscriptions.</p>
            <div className="api-example">
              <code>
                query {'{'} user(id: "123") {'{'}
                <br />
                &nbsp;&nbsp;name email projects {'{'}
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;title status
                <br />
                &nbsp;&nbsp;{'}'}
                <br />
                {'}'}
              </code>
            </div>
          </div>
          <div className="api-card">
            <h3>Webhooks & Events</h3>
            <p>Real-time notifications for every action. Configure webhooks for instant updates.</p>
            <div className="api-example">
              <code>
                POST https://your-app.com/webhook
                <br />
                {'{'} "event": "user.created" {'}'}
              </code>
            </div>
          </div>
          <div className="api-card">
            <h3>SDKs & Libraries</h3>
            <p>Official SDKs for JavaScript, Python, Go, Ruby, PHP, Java, and more.</p>
            <div className="api-example">
              <code>
                npm install @NexusFlow/sdk
                <br />
                pip install NexusFlow-python
              </code>
            </div>
          </div>
        </div>
      </section>

      {/* Deployment Options */}
      <section className="deployment-section">
        <div className="section-header">
          <h2>Flexible deployment options</h2>
        </div>
        <div className="deployment-grid">
          <div className="deployment-card">
            <h3>🌍 Multi-Cloud</h3>
            <p>Deploy across AWS, Google Cloud, Azure, and our own infrastructure simultaneously.</p>
          </div>
          <div className="deployment-card">
            <h3>🏢 On-Premise</h3>
            <p>Enterprise customers can run NexusFlow in their own data centers with full support.</p>
          </div>
          <div className="deployment-card">
            <h3>🔒 Private Cloud</h3>
            <p>Dedicated infrastructure with single-tenant isolation for maximum control.</p>
          </div>
          <div className="deployment-card">
            <h3>☁️ Hybrid Setup</h3>
            <p>Combine cloud and on-premise deployments with seamless data synchronization.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="features-cta">
        <h2>Ready to explore all features?</h2>
        <p>Start your free trial and experience the full platform</p>
        <button className="cta-btn-primary">Start free trial</button>
      </section>
    </div>
  );
};

export default Features;

