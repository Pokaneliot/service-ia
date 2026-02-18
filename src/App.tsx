import { useScrollReveal, useScrollNav } from './hooks/useScrollEffects';
import ParticleCanvas from './components/ParticleCanvas/ParticleCanvas';
import Navigation from './components/Navigation/Navigation';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import About from './components/About/About';
import Testimonial from './components/Testimonial/Testimonial';
import Pricing from './components/Pricing/Pricing';
import FAQ from './components/FAQ/FAQ';
import Blog from './components/Blog/Blog';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  useScrollReveal();
  useScrollNav();

  return (
    <>
      <ParticleCanvas />
      <Navigation />
      <Hero />
      <Features />
      <About />
      <Testimonial />
      <Pricing />
      <FAQ />
      <Blog />
      <Footer />
    </>
  );
}

export default App;
