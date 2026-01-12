import React, { useState } from 'react';
import '../styles/pricing.css';

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  return (
    <div className="page pricing-page">
      {/* Pricing Hero */}
      <header className="pricing-hero">
        <h1>Simple, transparent pricing</h1>
        <p>Start free, scale as you grow. No hidden fees, no surprises.</p>
        
        {/* Billing Toggle */}
        <div className="billing-toggle">
          <button
            className={billingCycle === 'monthly' ? 'active' : ''}
            onClick={() => setBillingCycle('monthly')}
          >
            Monthly
          </button>
          <button
            className={billingCycle === 'annual' ? 'active' : ''}
            onClick={() => setBillingCycle('annual')}
          >
            Annual
            <span className="discount-badge">Save 20%</span>
          </button>
        </div>
      </header>

      {/* Pricing Cards */}
      <section className="pricing-cards-section">
        <div className="pricing-grid">
          {/* Starter */}
          <article className="pricing-card">
            <div className="plan-badge">For individuals</div>
            <p className="plan-label">Starter</p>
            <div className="plan-price-container">
              <h2 className="plan-price">$0</h2>
              <span className="plan-period">/month</span>
            </div>
            <p className="plan-meta">Perfect for side projects and testing</p>
            
            <ul className="plan-features">
              <li>10,000 API requests/month</li>
              <li>Single region deployment</li>
              <li>Community support</li>
              <li>Basic analytics dashboard</li>
              <li>99.9% uptime SLA</li>
              <li>1 team member</li>
            </ul>
            
            <button className="plan-btn">Start for free</button>
            <p className="plan-note">No credit card required</p>
          </article>

          {/* Growth - Featured */}
          <article className="pricing-card pricing-card-featured">
            <div className="plan-badge featured">Most popular</div>
            <p className="plan-label">Growth</p>
            <div className="plan-price-container">
              <h2 className="plan-price">
                {billingCycle === 'monthly' ? '$79' : '$63'}
              </h2>
              <span className="plan-period">/month</span>
            </div>
            <p className="plan-meta">For growing teams and startups</p>
            
            <ul className="plan-features">
              <li>500,000 API requests/month</li>
              <li>Multi-region deployment</li>
              <li>Priority email support</li>
              <li>Advanced analytics & insights</li>
              <li>99.95% uptime SLA</li>
              <li>5 team members</li>
              <li>Custom domains</li>
              <li>Webhooks & integrations</li>
            </ul>
            
            <button className="plan-btn plan-btn-featured">Get started</button>
            <p className="plan-note">14-day free trial</p>
          </article>

          {/* Pro */}
          <article className="pricing-card">
            <div className="plan-badge">For scale</div>
            <p className="plan-label">Pro</p>
            <div className="plan-price-container">
              <h2 className="plan-price">
                {billingCycle === 'monthly' ? '$199' : '$159'}
              </h2>
              <span className="plan-period">/month</span>
            </div>
            <p className="plan-meta">For high-traffic applications</p>
            
            <ul className="plan-features">
              <li>2,000,000 API requests/month</li>
              <li>Global edge deployment</li>
              <li>24/7 priority support</li>
              <li>Real-time analytics</li>
              <li>99.99% uptime SLA</li>
              <li>Unlimited team members</li>
              <li>Advanced security features</li>
              <li>Custom integrations</li>
              <li>Dedicated account manager</li>
            </ul>
            
            <button className="plan-btn">Choose Pro</button>
            <p className="plan-note">Cancel anytime</p>
          </article>

          {/* Enterprise */}
          <article className="pricing-card pricing-card-enterprise">
            <div className="plan-badge enterprise">Enterprise</div>
            <p className="plan-label">Enterprise</p>
            <div className="plan-price-container">
              <h2 className="plan-price">Custom</h2>
            </div>
            <p className="plan-meta">For organizations at scale</p>
            
            <ul className="plan-features">
              <li>Unlimited API requests</li>
              <li>Dedicated infrastructure</li>
              <li>24/7 phone & Slack support</li>
              <li>Custom analytics & reporting</li>
              <li>99.99% uptime guarantee</li>
              <li>Unlimited team members</li>
              <li>SSO & advanced security</li>
              <li>On-premise deployment option</li>
              <li>Custom SLA & contracts</li>
              <li>White-label solutions</li>
            </ul>
            
            <button className="plan-btn plan-btn-enterprise">Contact sales</button>
            <p className="plan-note">Custom pricing available</p>
          </article>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="comparison-section">
        <div className="section-header">
          <h2>Compare all features</h2>
          <p>Choose the plan that's right for you</p>
        </div>
        
        <div className="comparison-table-container">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Features</th>
                <th>Starter</th>
                <th>Growth</th>
                <th>Pro</th>
                <th>Enterprise</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>API Requests</strong></td>
                <td>10K/month</td>
                <td>500K/month</td>
                <td>2M/month</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td><strong>Edge Locations</strong></td>
                <td>1 region</td>
                <td>Multi-region</td>
                <td>Global</td>
                <td>Global + Custom</td>
              </tr>
              <tr>
                <td><strong>Team Members</strong></td>
                <td>1</td>
                <td>5</td>
                <td>Unlimited</td>
                <td>Unlimited</td>
              </tr>
              <tr>
                <td><strong>Support</strong></td>
                <td>Community</td>
                <td>Priority email</td>
                <td>24/7 priority</td>
                <td>24/7 dedicated</td>
              </tr>
              <tr>
                <td><strong>Uptime SLA</strong></td>
                <td>99.9%</td>
                <td>99.95%</td>
                <td>99.99%</td>
                <td>Custom SLA</td>
              </tr>
              <tr>
                <td><strong>Analytics</strong></td>
                <td>Basic</td>
                <td>Advanced</td>
                <td>Real-time</td>
                <td>Custom reports</td>
              </tr>
              <tr>
                <td><strong>Custom Domains</strong></td>
                <td>—</td>
                <td>✓</td>
                <td>✓</td>
                <td>✓</td>
              </tr>
              <tr>
                <td><strong>SSO</strong></td>
                <td>—</td>
                <td>—</td>
                <td>—</td>
                <td>✓</td>
              </tr>
              <tr>
                <td><strong>On-premise</strong></td>
                <td>—</td>
                <td>—</td>
                <td>—</td>
                <td>✓</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="section-header">
          <h2>Frequently asked questions</h2>
        </div>
        
        <div className="faq-grid">
          <div className="faq-item">
            <h3>What happens if I exceed my plan limits?</h3>
            <p>
              We'll notify you when you approach your limits. You can upgrade anytime or purchase
              additional capacity. We never shut down your service without warning.
            </p>
          </div>
          <div className="faq-item">
            <h3>Can I switch plans anytime?</h3>
            <p>
              Yes! You can upgrade or downgrade your plan at any time. Changes take effect
              immediately, and we'll prorate your billing accordingly.
            </p>
          </div>
          <div className="faq-item">
            <h3>Do you offer refunds?</h3>
            <p>
              Yes, we offer a 30-day money-back guarantee for all paid plans. If you're not
              satisfied, contact support for a full refund.
            </p>
          </div>
          <div className="faq-item">
            <h3>What payment methods do you accept?</h3>
            <p>
              We accept all major credit cards (Visa, Mastercard, Amex) and bank transfers for
              Enterprise customers. Annual plans can be invoiced.
            </p>
          </div>
          <div className="faq-item">
            <h3>Is there a discount for non-profits?</h3>
            <p>
              Yes! We offer 50% off for registered non-profits and educational institutions.
              Contact our sales team to learn more.
            </p>
          </div>
          <div className="faq-item">
            <h3>Can I try before I buy?</h3>
            <p>
              Absolutely! Start with our free Starter plan or get a 14-day free trial of Growth or
              Pro plans. No credit card required for Starter.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pricing-cta">
        <h2>Still have questions?</h2>
        <p>Our team is here to help you find the perfect plan</p>
        <div className="pricing-cta-buttons">
          <button className="cta-btn-primary">Start free trial</button>
          <button className="cta-btn-secondary">Talk to sales</button>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
