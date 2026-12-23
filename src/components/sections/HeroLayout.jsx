import heroBackground from '../../assets/images/hero_background.webp';
import heroImage from '../../assets/images/hero_image.webp';
import './HeroLayout.css';

const HeroLayout = ({ headline, emphasis, tagline, cta }) => (
  <div className="intro">
    <div className="intro-panel">
      <div className="intro-column">
        <img src={heroImage} alt="Jeanette" className="intro-portrait" fetchPriority="high" />
        <h1 className="intro-headline">{headline} <em>{emphasis}</em></h1>
        <p className="intro-tagline">{tagline}</p>
        <a href="#contact" className="intro-cta">
          {cta}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
    <div className="intro-visual" aria-hidden="true">
      <img src={heroBackground} alt="" className="intro-scene" fetchPriority="high" />
    </div>
  </div>
);

export default HeroLayout;
