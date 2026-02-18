import './Features.css';

const Features = () => {
  return (
    <section id="features">
      <div className="container">
        <div className="features-top reveal">
          <div>
            <div className="section-eyebrow">◆ Platform Capabilities</div>
            <h2>Features</h2>
            <p className="features-subtitle">Take Advantage of Our Unique Features</p>
          </div>
          <a href="#" className="btn-outline">
            VIEW ALL FEATURES →
          </a>
        </div>
        <div className="features-grid stagger">
          <div className="feat-card">
            <div className="feat-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--purple-glow)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </div>
            <h3>Automatically Track Data Points</h3>
            <p>
              Access up to 30+ data points about every impression, visit, click and conversion to go as
              granular as you need.
            </p>
          </div>
          <div className="feat-card">
            <div className="feat-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--purple-glow)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
                <line x1="2" y1="20" x2="22" y2="20" />
              </svg>
            </div>
            <h3>Extensive Drill Down Reports</h3>
            <p>
              Get granular with your data and drill down deep into your reports with our proprietary database
              unmatched by other trackers.
            </p>
          </div>
          <div className="feat-card">
            <div className="feat-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--purple-glow)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <h3>Developed For Speed and Scale</h3>
            <p>
              Handle Millions of Clicks effortlessly; we constantly optimize to ensure the reduction of click
              loss.
            </p>
          </div>
          <div className="feat-card">
            <div className="feat-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--purple-glow)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3>Multi User Accounts</h3>
            <p>
              Add team members or associates to your AdCentrl account. Customize and control what they have
              access to for improved workflow.
            </p>
          </div>
          <div className="feat-card">
            <div className="feat-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--purple-glow)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
            </div>
            <h3>Military Grade Security</h3>
            <p>
              We utilize the latest security protocols and encryption technology to protect your valuable data
              against hackers and cyber criminals.
            </p>
          </div>
          <div className="feat-card">
            <div className="feat-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--purple-glow)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
            </div>
            <h3>Limitless Capabilities</h3>
            <p>Setup, Track, Rotate &amp; Split Test Unlimited Campaigns, Offers, Landing Pages, Paths &amp; More.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
