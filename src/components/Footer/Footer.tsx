import './Footer.css';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-logo">
          <div className="logo-icon"></div>
          ADCENTRL
        </div>
        <div className="footer-links">
          <a href="#features">FEATURES</a>
          <a href="#pricing">PRICING</a>
          <a href="#faq">FAQ</a>
          <a href="#blog">BLOG</a>
          <a href="#">TERMS &amp; CONDITIONS</a>
          <a href="#">PRIVACY POLICY</a>
          <a href="#">DISCLAIMER</a>
          <a href="#">CONTACT US</a>
        </div>
        <div className="footer-copy">© 2024 AdCentrl. All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;
