import './Testimonial.css';

const Testimonial = () => {
  return (
    <section id="testimonial">
      <div className="container">
        <div className="testi-inner reveal">
          <span className="quote-icon">"</span>
          <blockquote>
            AdCentrl has completely transformed how we manage our ad campaigns. The drill-down reports are
            unlike anything else on the market — we've increased ROI by 40% in just two months.
          </blockquote>
          <div className="testi-author">
            <div className="avatar">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face&auto=format"
                alt="Elsha Pot"
                loading="lazy"
              />
            </div>
            <div className="author-info">
              <strong>Elsha Pot</strong>
              <span>Associate Director, Berlin</span>
            </div>
          </div>
          <div className="testi-dots">
            <div className="dot active"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
