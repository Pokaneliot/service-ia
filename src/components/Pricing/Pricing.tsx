import { useState } from 'react';
import './Pricing.css';

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);
  const monthly = [74, 149, 224];
  const yearly = [59, 119, 179];

  const prices = isYearly ? yearly : monthly;

  return (
    <>
      <section id="pricing">
        <div className="container">
          <div className="reveal" style={{ textAlign: 'center' }}>
            <div className="section-eyebrow">◆ Simple Pricing</div>
            <h2>Pricing Plans</h2>
            <p className="pricing-sub">No hidden fees. Cancel anytime.</p>
          </div>
          <div className="toggle-wrap reveal">
            <span className="toggle-label">MONTHLY</span>
            <button
              className={`toggle-btn ${isYearly ? 'yearly' : ''}`}
              onClick={() => setIsYearly(!isYearly)}
            ></button>
            <span className="toggle-label">YEARLY</span>
            <span className="save-badge">SAVE 20%</span>
          </div>
          <div className="pricing-grid stagger">
            <div className="price-card">
              <div className="plan-name">Basic</div>
              <div className="plan-price">
                ${prices[0]} <span>per month</span>
              </div>
              <div className="plan-desc">
                For Affiliates who require a simplified setup with some tracking features to track their
                campaigns.
              </div>
              <div className="plan-cta">
                <a href="#" className="btn-primary">
                  GET STARTED →
                </a>
              </div>
              <div className="plan-divider"></div>
              <div className="plan-section-label">Tracking Essentials</div>
              <div className="plan-feature">100,000 events</div>
              <div className="plan-feature">5 custom domains</div>
              <div className="plan-feature">3 months data history</div>
              <div className="plan-feature">Charges $0.02 per 1,000 events</div>
              <div className="plan-feature">Video Tutorials &amp; Guides</div>
              <div className="plan-feature">Advanced Reporting Analytics</div>
              <div className="plan-feature">Live Chat Support</div>
            </div>
            <div className="price-card popular">
              <div className="popular-badge">★ MOST POPULAR</div>
              <div className="plan-name">Advanced</div>
              <div className="plan-price">
                ${prices[1]} <span>per month</span>
              </div>
              <div className="plan-desc">
                For users and small teams focused on maximizing their profits and scaling their technology.
              </div>
              <div className="plan-cta">
                <a href="#" className="btn-primary">
                  GET STARTED →
                </a>
              </div>
              <div className="plan-divider"></div>
              <div className="plan-section-label">Includes XL Basic features, plus:</div>
              <div className="plan-feature">1,000,000 events</div>
              <div className="plan-feature">15 custom domains with SSL</div>
              <div className="plan-feature">12 months data history</div>
              <div className="plan-feature">Multi User Collaboration</div>
              <div className="plan-feature">2 Additional Users</div>
              <div className="plan-feature">Enterprise Support Priority</div>
              <div className="plan-feature">API Access – Coming Soon</div>
            </div>
            <div className="price-card">
              <div className="plan-name">Premium</div>
              <div className="plan-price">
                ${prices[2]} <span>per month</span>
              </div>
              <div className="plan-desc">
                For experienced teams looking to scale campaigns aggressively at the most affordable cost.
              </div>
              <div className="plan-cta">
                <a href="#" className="btn-primary">
                  GET STARTED →
                </a>
              </div>
              <div className="plan-divider"></div>
              <div className="plan-section-label">Includes ALL Advanced features, plus:</div>
              <div className="plan-feature">20,000,000 events</div>
              <div className="plan-feature">25 custom domains with SSL</div>
              <div className="plan-feature">12 months data history</div>
              <div className="plan-feature">5 Users + 1 Trial</div>
              <div className="plan-feature">Dedicated Account Manager</div>
              <div className="plan-feature">VIP Support</div>
            </div>
          </div>
        </div>
      </section>

      <section id="custom">
        <div className="container">
          <div className="custom-banner reveal">
            <div className="custom-text">
              <div className="section-eyebrow">◆ Enterprise</div>
              <h3>Need a Custom Plan?</h3>
              <p>
                If you want to switch from another tracker or develop a customized plan just let us know.
                We'll build something that fits perfectly.
              </p>
              <a href="#" className="btn-outline">
                CONTACT US →
              </a>
            </div>
            <div className="custom-visual">
              <img
                className="custom-img"
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=500&fit=crop&auto=format&q=80"
                alt="Analytics dashboard"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Pricing;
