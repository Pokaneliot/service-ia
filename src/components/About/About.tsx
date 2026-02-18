import './About.css';

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <div className="about-inner">
          <div className="about-visual reveal-left">
            <div className="iso-map">
              <div className="map-base">
                <div className="map-grid"></div>
                <div className="map-scanline"></div>
                <div className="map-dot" style={{ width: '20px', height: '20px', top: '38%', left: '22%' }}></div>
                <div className="map-dot" style={{ width: '13px', height: '13px', top: '54%', left: '52%', animationDelay: '.7s' }}></div>
                <div className="map-dot" style={{ width: '24px', height: '24px', top: '28%', left: '64%', animationDelay: '1.3s' }}></div>
                <div className="map-dot" style={{ width: '11px', height: '11px', top: '68%', left: '33%', animationDelay: '.4s' }}></div>
                <div className="map-dot" style={{ width: '16px', height: '16px', top: '18%', left: '79%', animationDelay: '1s' }}></div>
              </div>
            </div>
            <div className="about-stat-chip chip1">
              <div className="lbl">Active Campaigns</div>
              <div className="val">1,248</div>
            </div>
            <div className="about-stat-chip chip2">
              <div className="lbl">Clicks Today</div>
              <div className="val">4.7M</div>
            </div>
          </div>
          <div className="about-text reveal-right">
            <div className="section-eyebrow">◆ About the Platform</div>
            <h2>What is AdCentrl?</h2>
            <p className="about-intro">
              It's a cloud based tracking software for campaign management, data analytics, and optimization tools
              that makes advertising easier and more profitable.
            </p>
            <div className="about-list">
              <div className="about-item">
                <div className="about-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--purple-glow)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <h4>Track All Your Campaigns In One Place.</h4>
                  <p>
                    Stay organized and get actionable analytics that track paid media buys and organic traffic
                    sources.
                  </p>
                </div>
              </div>
              <div className="about-item">
                <div className="about-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--purple-glow)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="5" r="3" />
                    <circle cx="5" cy="19" r="3" />
                    <circle cx="19" cy="19" r="3" />
                    <line x1="12" y1="8" x2="5" y2="16" />
                    <line x1="12" y1="8" x2="19" y2="16" />
                  </svg>
                </div>
                <div>
                  <h4>Manage Teams &amp; Traffic.</h4>
                  <p>Control all aspects of the distribution of your traffic on your own or in a team.</p>
                </div>
              </div>
              <div className="about-item">
                <div className="about-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--purple-glow)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                </div>
                <div>
                  <h4>Optimize For More Conversions &amp; Profits.</h4>
                  <p>
                    Streamline your funnels for more conversions and sales by split testing and isolating the
                    highest metrics for ROI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
