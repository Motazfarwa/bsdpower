import { useEffect, useState } from 'react';
import { Link } from 'react-router';

/** Bandeau cookies (Consent Mode v2) : rien n'est mesuré tant que le visiteur n'a pas accepté. */
const KEY = 'bp_consent';

const CSS = `
.cookie-banner { position: fixed; z-index: 80; left: 16px; right: 16px; bottom: 16px; max-width: 560px; margin: 0 auto;
  padding: 18px 20px; background: var(--white); border: 1px solid var(--line); border-top: 4px solid var(--signal); box-shadow: 0 12px 32px rgb(0 0 0 / 0.18); }
.cookie-banner p { margin: 0 0 14px; font-size: 0.92rem; color: var(--text); }
.cookie-banner__actions { display: flex; flex-wrap: wrap; gap: 10px; }
.cookie-banner__actions .btn { flex: 1 1 140px; justify-content: center; }
`;

function update(granted) {
  const v = granted ? 'granted' : 'denied';
  try { localStorage.setItem(KEY, v); } catch { /* stockage indisponible */ }
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
  }
}

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { setShow(!localStorage.getItem(KEY)); } catch { setShow(true); }
  }, []);
  if (!show) return null;
  const choose = (granted) => { update(granted); setShow(false); };
  return (
    <div className="cookie-banner" role="dialog" aria-label="Cookies">
      <style>{CSS}</style>
      <p>
        Nous utilisons des cookies pour mesurer l’efficacité de nos annonces. Vous pouvez accepter ou refuser.{' '}
        <Link to="/confidentialite/">En savoir plus</Link>
      </p>
      <div className="cookie-banner__actions">
        <button type="button" className="btn btn--line btn--sm" onClick={() => choose(false)}>Refuser</button>
        <button type="button" className="btn btn--signal btn--sm" onClick={() => choose(true)}>Accepter</button>
      </div>
    </div>
  );
}
