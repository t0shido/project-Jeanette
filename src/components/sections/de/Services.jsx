import ServiceCards from '../ServiceCards';

const services = [
  {
    title: ['Virtuelle Assistenz', 'und Back Office'],
    text: 'E-Mails, Termine, Dokumente und Social Media – damit Sie sich auf Ihr Kerngeschäft konzentrieren können.',
    path: '/services/virtuelle-assistenz'
  },
  {
    title: ['Verlag und', 'Media Rights Management'],
    text: 'Organisatorische Unterstützung rund um Rechte, Lizenzen und Veröffentlichungen.',
    path: '/services/media-rights'
  }
];

const Services = () => <ServiceCards heading="Meine Leistungen" linkLabel="Mehr erfahren" services={services} />;

export default Services;
