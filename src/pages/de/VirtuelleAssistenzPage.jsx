import ServicePage from '../../components/services/ServicePage';
import backOfficeImage from '../../assets/images/back_office.jpg';

const content = {
  title: 'Virtuelle Assistenz und Back Office',
  lead: 'Ich übernehme die Aufgaben, die Sie vom Wesentlichen abhalten – regelmäßig oder für ein einzelnes Projekt.',
  image: backOfficeImage,
  groupsTitle: 'Womit ich Sie unterstütze',
  groups: [
    { title: 'Posteingang', tasks: ['Posteingang sortieren und priorisieren', 'Antworten und Vorlagen vorbereiten', 'Offene Anfragen nachverfolgen'] },
    { title: 'Termine und Reisen', tasks: ['Termine planen und koordinieren', 'An Fristen erinnern', 'Reisen organisieren'] },
    { title: 'Dokumente und Daten', tasks: ['Unterlagen ordnen und ablegen', 'Daten erfassen und pflegen', 'Berichte und Präsentationen erstellen'] },
    { title: 'Social Media', tasks: ['Inhalte planen', 'Einfache Grafiken erstellen', 'Beiträge und Kommentare betreuen'] }
  ],
  stepsTitle: 'So arbeiten wir zusammen',
  steps: [
    { title: 'Kennenlernen', text: 'Sie schildern mir, wo Sie Unterstützung brauchen.' },
    { title: 'Absprache', text: 'Wir legen Aufgaben, Umfang und Kommunikationswege fest.' },
    { title: 'Umsetzung', text: 'Ich erledige die Aufgaben und halte Sie auf dem Laufenden.' }
  ],
  ctaTitle: 'Was kann ich Ihnen abnehmen?',
  ctaText: 'Schreiben Sie mir kurz, worum es geht.',
  contactLabel: 'Kontakt aufnehmen',
  backLabel: 'Zurück zur Startseite'
};

const VirtuelleAssistenzPage = () => <ServicePage {...content} />;

export default VirtuelleAssistenzPage;
