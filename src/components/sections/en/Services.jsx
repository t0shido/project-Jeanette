import ServiceCards from '../ServiceCards';

const services = [
  {
    title: ['Virtual Assistance', 'and Back Office'],
    text: 'Email, calendar, documents and social media – so you can focus on your core business.',
    path: '/services/virtual-assistance'
  },
  {
    title: ['Publishing and', 'Media Rights Management'],
    text: 'Organisational support with rights, licences and publications.',
    path: '/services/publishing-media-rights'
  }
];

const Services = () => <ServiceCards heading="My Services" linkLabel="Learn more" services={services} />;

export default Services;
