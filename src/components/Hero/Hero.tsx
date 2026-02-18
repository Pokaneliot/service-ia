import './Hero.css';

const Hero = () => {
  return (
    <section id="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <div className="eyebrow">◆&nbsp; Next-Gen Ad Intelligence</div>
          <h1>
            The Future
            <br />
            of Ad Tracking
            <br />
            Software
          </h1>
          <p>
            Track, manage, and optimize all your advertising campaigns in one place. 30+ data points per
            click, zero compromise.
          </p>
          <div className="hero-cta">
            <a href="#pricing" className="btn-primary">
              VIEW PLANS →
            </a>
            <a href="#about" className="btn-outline">
              Learn More
            </a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>30+</strong>
              <span>Data Points</span>
            </div>
            <div className="hero-stat">
              <strong>99.9%</strong>
              <span>Uptime</span>
            </div>
            <div className="hero-stat">
              <strong>50ms</strong>
              <span>Avg Latency</span>
            </div>
          </div>
        </div>
        <div className="hero-graphic">
          <div className="glow-orb orb1"></div>
          <div className="glow-orb orb2"></div>
          <div className="hero-pill pill1">
            <span className="dot-live"></span>Live Tracking Active
          </div>
          <div className="hero-pill pill2">📈&nbsp;+38% Conversions</div>
          <div className="hero-pill pill3">⚡&nbsp;1.2M clicks today</div>
          <div className="mock-board">
            <div className="mock-panel mp-main"></div>
            <div className="mock-panel mp-stat">
              <div className="stat-num">94%</div>
              <div className="stat-lbl">Conversion Rate</div>
            </div>
            <div className="mock-panel mp-badge">
              <div className="stat-num" style={{ fontSize: '1.15rem' }}>
                ↑38%
              </div>
              <div className="stat-lbl">vs last month</div>
            </div>
            <div className="mock-panel mp-chart">
              <div className="bar" style={{ height: '30%' }}></div>
              <div className="bar" style={{ height: '55%' }}></div>
              <div className="bar" style={{ height: '40%' }}></div>
              <div className="bar" style={{ height: '78%' }}></div>
              <div className="bar" style={{ height: '62%' }}></div>
              <div className="bar" style={{ height: '92%' }}></div>
              <div className="bar" style={{ height: '70%' }}></div>
              <div className="bar" style={{ height: '85%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
