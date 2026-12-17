import Glyph from '../ui/Glyph.jsx';

/** Section de confiance : nos engagements + avis clients Google. */

const GOOGLE = {
  name: 'Auto Hylec Center',
  url: 'https://www.google.com/maps/place/Auto+Hylec+Center/@48.946146,2.1844601,17z/data=!3m1!4b1!4m6!3m5!1s0x47e66113f4910103:0x671991ef30ec7714!8m2!3d48.946146!4d2.187035!16s%2Fg%2F11yv3qjfdx',
};

const ITEMS = [
  { icon: 'shield', title: 'Compatibilité vérifiée', text: 'Référence exacte contrôlée avant toute commande ou intervention.' },
  { icon: 'wrench', title: 'Technicien habilité', text: 'Intervention sur batterie haute tension par un professionnel.' },
  { icon: 'check', title: 'Devis clair, sans engagement', text: 'Prix, délai et garantie indiqués avant de vous engager.' },
  { icon: 'truck', title: 'France entière', text: 'Livraison ou intervention selon votre adresse.' },
];

const CSS = `
.trust { padding-block: clamp(48px, 7vw, 88px); background: var(--white); }
.trust__grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; margin-top: 24px; border: 1px solid var(--line); }
.trust__item { display: flex; gap: 14px; align-items: flex-start; padding: 22px 20px; }
.trust__item + .trust__item { border-left: 1px solid var(--line); }
.trust__icon { flex: none; width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; background: var(--signal-soft); color: var(--signal-ink); }
.trust__item strong { display: block; font-family: var(--display); font-stretch: 85%; font-size: 1.05rem; text-transform: uppercase; }
.trust__item span { display: block; margin-top: 4px; font-size: 0.9rem; color: var(--muted); }
.trust__reviews { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 24px; margin-top: 18px; padding: 22px 24px; background: var(--graphite); color: var(--on-dark); border-left: 4px solid var(--signal); }
.trust__reviews strong { display: block; font-family: var(--display); font-stretch: 85%; font-size: 1.25rem; text-transform: uppercase; color: #fff; }
.trust__reviews p { margin: 4px 0 0; color: var(--on-dark-muted); }
.trust__actions { display: flex; flex-wrap: wrap; gap: 10px; }
@media (max-width: 980px) {
  .trust__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .trust__item:nth-child(3) { border-left: 0; }
  .trust__item:nth-child(n + 3) { border-top: 1px solid var(--line); }
}
@media (max-width: 560px) {
  .trust__grid { grid-template-columns: minmax(0, 1fr); }
  .trust__item + .trust__item { border-left: 0; border-top: 1px solid var(--line); }
}
`;

export default function TrustReviews() {
  return (
    <section className="trust" aria-labelledby="trust-h">
      <style>{CSS}</style>
      <div className="wrap">
        <span className="kicker">Nos engagements</span>
        <h2 id="trust-h">Pourquoi nous confier votre batterie</h2>
        <div className="trust__grid">
          {ITEMS.map((it) => (
            <div className="trust__item" key={it.title}>
              <span className="trust__icon" aria-hidden="true"><Glyph name={it.icon} size={20} /></span>
              <div><strong>{it.title}</strong><span>{it.text}</span></div>
            </div>
          ))}
        </div>
        <div className="trust__reviews">
          <div>
            <strong>Avis clients Google</strong>
            <p>Lisez ce que nos clients disent de nous sur la fiche Google « {GOOGLE.name} ».</p>
          </div>
          <div className="trust__actions">
            <a className="btn btn--signal btn--sm" href={GOOGLE.url} target="_blank" rel="noopener noreferrer">Voir les avis</a>
            <a className="btn btn--line-light btn--sm" href={GOOGLE.url} target="_blank" rel="noopener noreferrer">Laisser un avis</a>
          </div>
        </div>
      </div>
    </section>
  );
}
