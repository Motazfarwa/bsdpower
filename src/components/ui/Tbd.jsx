import Glyph from './Glyph.jsx';
import { TBD } from '../../data/company.js';

/** Valeur neutre quand l'information est donnée au cas par cas (ex. « Précisé sur devis »). */
export function Tbd({ children = TBD }) {
  return <span className="on-quote">{children}</span>;
}

/** Affiche la valeur si elle existe, sinon le marqueur. */
export function Val({ v, children }) {
  return v === null || v === undefined || v === '' ? <Tbd>{children}</Tbd> : <>{v}</>;
}

export function Callout({ tone = 'neutral', icon = 'alert', children }) {
  if (tone === 'tbd') return null; // les encadrés « à compléter » ne sont plus affichés
  return (
    <div className={`callout${tone === 'signal' ? ' callout--signal' : tone === 'tbd' ? ' callout--tbd' : ''}`} role="note">
      <Glyph name={icon} size={18} />
      <div>{children}</div>
    </div>
  );
}
