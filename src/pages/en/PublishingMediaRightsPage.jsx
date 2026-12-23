import ServicePage from '../../components/services/ServicePage';
import mediaRightsImage from '../../assets/images/media_rights.jpg';

const content = {
  title: 'Publishing and Media Rights Management',
  lead: 'Organisational support for publishers, authors and media companies with rights, licences and publications.',
  image: mediaRightsImage,
  groupsTitle: 'How I can help',
  groups: [
    { title: 'Rights administration', tasks: ['Recording media and image rights', 'Keeping track of usage rights', 'Keeping overviews up to date'] },
    { title: 'Licence management', tasks: ['Preparing licence requests', 'Monitoring licence terms', 'Coordinating follow-up questions'] },
    { title: 'Contract organisation', tasks: ['Compiling documents', 'Tracking deadlines', 'Keeping contracts on file'] },
    { title: 'Publication workflows', tasks: ['Planning schedules', 'Coordinating everyone involved', 'Following each publication step'] }
  ],
  stepsTitle: 'How we work together',
  steps: [
    { title: 'Get to know each other', text: 'You tell me about your project and processes.' },
    { title: 'Agree the details', text: 'We decide on tasks, scope and responsibilities.' },
    { title: 'Get it done', text: 'I organise the work and keep you updated.' }
  ],
  ctaTitle: "Let's talk about your project",
  ctaText: 'Send me a short note about what you need.',
  contactLabel: 'Get in touch',
  backLabel: 'Back to home'
};

const PublishingMediaRightsPage = () => <ServicePage {...content} />;

export default PublishingMediaRightsPage;
