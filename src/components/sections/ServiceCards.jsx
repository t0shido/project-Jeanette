import { Link } from 'react-router-dom';
import { TextReveal, FadeIn } from '../animations/ScrollAnimations';
import backOfficeImage from '../../assets/images/back_office.jpg';
import mediaRightsImage from '../../assets/images/media_rights.jpg';
import './ServiceCards.css';

const images = [backOfficeImage, mediaRightsImage];

const ServiceCards = ({ heading, linkLabel, services }) => (
  <section id="services" className="services-section">
    <div className="services-header-container">
      <FadeIn y={30} duration={0.8}>
        <TextReveal text={heading} element="h2" className="section-title text-left" />
      </FadeIn>
    </div>

    <div className="offer-grid">
      {services.map((service, index) => (
        <Link key={service.path} to={service.path} className="offer">
          <img src={images[index]} alt="" className="offer-image" />
          <div className="offer-body">
            <h3>{service.title.map((line) => <span key={line}>{line} </span>)}</h3>
            <p>{service.text}</p>
            <span className="offer-link">{linkLabel} →</span>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default ServiceCards;
