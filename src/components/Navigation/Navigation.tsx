import './Navigation.css';

const Navigation = () => {
  return (
    <nav id="mainNav">
      <div className="nav-inner">
        <a href="#" className="logo">
          <div className="logo-icon"></div>
          ADCENTRL
        </a>
        <div className="nav-links">
          <a href="#features">FEATURES</a>
          <a href="#pricing">PRICING</a>
          <a href="#faq">FAQ</a>
          <a href="#blog">BLOG</a>
        </div>
        <button className="btn-login">LOGIN</button>
      </div>
    </nav>
  );
};

export default Navigation;
