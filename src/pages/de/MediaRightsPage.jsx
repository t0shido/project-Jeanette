import ServicePage from '../../components/services/ServicePage';
import mediaRightsImage from '../../assets/images/media_rights.jpg';

const content = {
  title: 'Verlag und Media Rights Management',
  lead: 'Organisatorische Unterstützung für Verlage, Autorinnen und Autoren und Medienunternehmen rund um Rechte, Lizenzen und Veröffentlichungen.',
  image: mediaRightsImage,
  groupsTitle: 'Womit ich Sie unterstütze',
  groups: [
    { title: 'Rechteverwaltung', tasks: ['Medien- und Bildrechte erfassen', 'Nutzungsrechte im Blick behalten', 'Übersichten aktuell halten'] },
    { title: 'Lizenzmanagement', tasks: ['Lizenzanfragen vorbereiten', 'Laufzeiten überwachen', 'Rückfragen koordinieren'] },
    { title: 'Vertragsorganisation', tasks: ['Unterlagen zusammenstellen', 'Fristen nachhalten', 'Verträge geordnet dokumentieren'] },
    { title: 'Publikationsabläufe', tasks: ['Termine planen', 'Beteiligte abstimmen', 'Veröffentlichungsschritte verfolgen'] }
  ],
  stepsTitle: 'So arbeiten wir zusammen',
  steps: [
    { title: 'Kennenlernen', text: 'Sie schildern mir Ihr Projekt und Ihre Abläufe.' },
    { title: 'Absprache', text: 'Wir legen Aufgaben, Umfang und Zuständigkeiten fest.' },
    { title: 'Umsetzung', text: 'Ich organisiere die Vorgänge und halte Sie auf dem Laufenden.' }
  ],
  ctaTitle: 'Sprechen wir über Ihr Projekt',
  ctaText: 'Schreiben Sie mir kurz, worum es geht.',
  contactLabel: 'Kontakt aufnehmen',
  backLabel: 'Zurück zur Startseite'
};

const MediaRightsPage = () => <ServicePage {...content} />;

export default MediaRightsPage;
