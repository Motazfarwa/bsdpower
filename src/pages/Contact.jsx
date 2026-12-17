import { Link } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldTrail } from '../seo/ld.js';
import PageHead from '../components/ui/PageHead.jsx';
import { Val } from '../components/ui/Tbd.jsx';
import ContactForm from '../components/forms/ContactForm.jsx';
import { COMPANY } from '../data/company.js';

const TRAIL = [['Accueil', '/'], ['Contact', '/contact/']];

export default function Contact() {
  const c = COMPANY.contact;
  return (
    <>
      <Meta
        title="Contacter BsdEpower"
        description="Une question technique, une compatibilité de batterie hybride, le suivi d’une demande ? Écrivez à BsdEpower."
        path="/contact/"
        schema={[ldTrail(TRAIL)]}
      />
      <PageHead trail={TRAIL} title="Contact" intro={<>Pour un prix ou une intervention, le <Link to="/devis/">formulaire de devis</Link> est plus rapide : il réunit toutes les informations utiles.</>} />
      <div className="wrap contact">
        <section aria-labelledby="cf-h">
          <h2 id="cf-h" style={{ fontSize: '1.9rem' }}>Écrire à BsdEpower</h2>
          <ContactForm />
        </section>
        <aside aria-labelledby="co-h">
          <h2 id="co-h" style={{ fontSize: '1.5rem' }}>Coordonnées</h2>
          <dl className="coords">
            {c.phone && <div><dt>Téléphone</dt><dd><a href={`tel:${c.phone}`} data-track="call_click">{c.phoneLabel || c.phone}</a></dd></div>}
            {c.email && <div><dt>E-mail</dt><dd><a href={`mailto:${c.email}`}>{c.email}</a></dd></div>}
            {c.workshop && <div><dt>Atelier</dt><dd>{`${c.workshop.street}, ${c.workshop.postalCode} ${c.workshop.city}`}</dd></div>}
            {c.hours && <div><dt>Horaires</dt><dd>{c.hours}</dd></div>}
            <div><dt>Devis</dt><dd><a href="/devis/">Demande de devis en ligne</a></dd></div>
            <div><dt>Zone</dt><dd>{COMPANY.area}</dd></div>
          </dl>
        </aside>
      </div>
    </>
  );
}
