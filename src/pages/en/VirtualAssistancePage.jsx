import ServicePage from '../../components/services/ServicePage';
import backOfficeImage from '../../assets/images/back_office.jpg';

const content = {
  title: 'Virtual Assistance and Back Office',
  lead: 'I take on the tasks that keep you from your real work – on a regular basis or for a single project.',
  image: backOfficeImage,
  groupsTitle: 'How I can help',
  groups: [
    { title: 'Email management', tasks: ['Sorting and prioritising your inbox', 'Preparing replies and templates', 'Following up on open requests'] },
    { title: 'Calendar and travel', tasks: ['Scheduling and coordinating appointments', 'Reminding you of deadlines', 'Organising trips'] },
    { title: 'Documents and data', tasks: ['Organising and filing documents', 'Entering and maintaining data', 'Creating reports and presentations'] },
    { title: 'Social media', tasks: ['Planning content', 'Creating simple graphics', 'Looking after posts and comments'] }
  ],
  stepsTitle: 'How we work together',
  steps: [
    { title: 'Get to know each other', text: 'You tell me where you need support.' },
    { title: 'Agree the details', text: 'We decide on tasks, scope and how we communicate.' },
    { title: 'Get it done', text: 'I take care of the tasks and keep you updated.' }
  ],
  ctaTitle: 'What can I take off your plate?',
  ctaText: 'Send me a short note about what you need.',
  contactLabel: 'Get in touch',
  backLabel: 'Back to home'
};

const VirtualAssistancePage = () => <ServicePage {...content} />;

export default VirtualAssistancePage;
