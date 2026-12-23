import { Link, useLocation } from 'react-router';
import Meta from '../seo/Meta.jsx';
import Glyph from '../components/ui/Glyph.jsx';

/** Page affichée après l'envoi d'une demande de devis (adresse : /devis/merci/). */

const STEPS = [
  { icon: 'search', title: 'Étude de votre demande', text: 'Nous vérifions la référence exacte de la batterie pour votre véhicule.' },
  { icon: 'phone', title: 'Prise de contact', text: 'Un technicien vous rappelle ou vous écrit très rapidement.' },
  { icon: 'check', title: 'Votre devis détaillé', text: 'Prix, délai et garantie : tout est clair avant de vous engager.' },
];

const CSS = `
.thanks { padding-block: clamp(40px, 7vw, 88px) clamp(56px, 8vw, 104px); }
.thanks__card { max-width: 780px; margin: 0 auto; background: var(--white); border: 1px solid var(--line); border-top: 4px solid var(--signal); }
.thanks__top { padding: clamp(28px, 5vw, 44px) clamp(20px, 5vw, 44px) 24px; background: var(--graphite); color: var(--on-dark); }
.thanks__badge { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; background: var(--signal); color: var(--graphite); font-family: var(--mono); font-size: 0.75rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }
.thanks__title { margin: 16px 0 10px; font-family: var(--display); font-stretch: 80%; font-weight: 800; font-size: clamp(1.7rem, 4vw, 2.4rem); line-height: 1.05; text-transform: uppercase; color: #fff; }
.thanks__lead { margin: 0; max-width: 56ch; color: var(--on-dark-muted); }
.thanks__body { padding: 28px clamp(20px, 5vw, 44px) clamp(28px, 5vw, 40px); }
.thanks__summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 10px; margin: 0 0 30px; }
.thanks__item { padding: 12px 16px; background: var(--steel); border-left: 3px solid var(--signal); }
.thanks__item dt { font-family: var(--mono); font-size: 0.7rem; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }
.thanks__item dd { margin: 4px 0 0; font-weight: 700; color: var(--text); overflow-wrap: anywhere; }
.thanks__h2 { margin: 0 0 14px; font-family: var(--display); font-stretch: 85%; font-size: 1.25rem; text-transform: uppercase; }
.thanks__steps { list-style: none; margin: 0 0 30px; padding: 0; display: grid; gap: 14px; }
.thanks__step { display: flex; gap: 14px; align-items: flex-start; }
.thanks__step-icon { flex: none; width: 40px; height: 40px; display: grid; place-items: center; background: var(--signal-soft); color: var(--signal-ink); }
.thanks__step strong { display: block; }
.thanks__step span { font-size: 0.92rem; color: var(--muted); }
.thanks__actions { display: flex; flex-wrap: wrap; gap: 10px; }
@media (max-width: 560px) { .thanks__actions .btn { flex: 1 1 100%; justify-content: center; } }
`;

export default function QuoteThanks() {
  const location = useLocation();
  const ref = new URLSearchParams(location.search).get('ref');
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem('thanks') || 'null'); } catch { /* page pré-rendue ou stockage bloqué */ }
  const state = { ...(saved && (!ref || saved.reference === ref) ? saved : {}), ...(location.state || {}), ...(ref ? { reference: ref } : {}) };
  const date = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <Meta title="Demande de devis enregistrée" description="Votre demande de devis a bien été enregistrée." path="/devis/merci/" noindex />
      <style>{CSS}</style>
      <section className="wrap thanks">
        <div className="thanks__card">
          <div className="thanks__top">
            <span className="thanks__badge"><Glyph name="check" size={16} /> Demande confirmée</span>
            <h1 className="thanks__title">
              Merci{state?.firstName ? ` ${state.firstName}` : ''}, votre demande de devis a bien été enregistrée
            </h1>
            <p className="thanks__lead">Nous avons bien reçu votre demande. Un technicien l’étudie et revient vers vous dans les plus brefs délais.</p>
          </div>

          <div className="thanks__body">
            <dl className="thanks__summary">
              {state?.reference && <div className="thanks__item"><dt>Référence</dt><dd>{state.reference}</dd></div>}
              {state?.need && <div className="thanks__item"><dt>Demande</dt><dd>{state.need}</dd></div>}
              {state?.vehicle && <div className="thanks__item"><dt>Véhicule</dt><dd>{state.vehicle}</dd></div>}
              <div className="thanks__item"><dt>Date</dt><dd>{date}</dd></div>
            </dl>

            <h2 className="thanks__h2">Les prochaines étapes</h2>
            <ol className="thanks__steps">
              {STEPS.map((s) => (
                <li className="thanks__step" key={s.title}>
                  <span className="thanks__step-icon" aria-hidden="true"><Glyph name={s.icon} size={20} /></span>
                  <div><strong>{s.title}</strong><span>{s.text}</span></div>
                </li>
              ))}
            </ol>

            <div className="thanks__actions">
              <Link className="btn btn--signal" to="/">Retour à l’accueil</Link>
              <Link className="btn btn--line" to="/batteries-hybrides/">Voir le catalogue</Link>
              <Link className="btn btn--line" to="/devis/">Nouvelle demande</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
