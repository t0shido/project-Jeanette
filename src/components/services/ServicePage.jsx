import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ServicePage.css';

const ServicePage = ({ title, lead, image, groupsTitle, groups, stepsTitle, steps, ctaTitle, ctaText, contactLabel, backLabel }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const contactButton = <Link to="/#contact" className="service-button">{contactLabel}</Link>;

  return (
    <div className="service-page">
      <div className="container service-hero">
        <div>
          <h1>{title}</h1>
          <p className="service-lead">{lead}</p>
          {contactButton}
        </div>
        <img src={image} alt="" className="service-hero-image" />
      </div>

      <section className="service-groups">
        <div className="container">
          <h2>{groupsTitle}</h2>
          <div className="service-grid">
            {groups.map((group) => (
              <article key={group.title} className="service-tile">
                <h3>{group.title}</h3>
                <ul>
                  {group.tasks.map((task) => <li key={task}>{task}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2>{stepsTitle}</h2>
          <ol className="service-steps">
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="service-cta">
        <div className="container">
          <h2>{ctaTitle}</h2>
          <p>{ctaText}</p>
          {contactButton}
          <Link to="/" className="service-back">{backLabel}</Link>
        </div>
      </section>
    </div>
  );
};

export default ServicePage;
