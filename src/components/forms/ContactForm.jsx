import { useState } from 'react';
import { Link } from 'react-router';
import Fld from './Fld.jsx';
import Glyph from '../ui/Glyph.jsx';
import { Callout } from '../ui/Tbd.jsx';
import { check, need, min, tel, mail, ticked } from './rules.js';
import PhoneInput from './PhoneInput.jsx';
import { sendRequest } from '../../lib/leads.js';

const START = { nom: '', email: '', tel: '', cp: '', objet: 'Question technique', message: '', rgpd: false };
const SCHEMA = {
  nom: [need('Indiquez votre nom.'), min(2, 'Nom trop court.')],
  email: [need('Indiquez votre e-mail.'), mail],
  tel: [tel],
  message: [need('Écrivez votre message.'), min(10, 'Message trop court (10 caractères minimum).')],
  rgpd: [ticked('Votre accord est nécessaire.')],
};
const SUBJECTS = ['Question technique', 'Compatibilité d’une batterie', 'Suivi d’une demande', 'Partenariat garage', 'Autre'];

export default function ContactForm() {
  const [v, setV] = useState(START);
  const [errs, setErrs] = useState({});
  const [state, setState] = useState('edit');
  const [res, setRes] = useState(null);

  const bind = (k) => ({ value: v[k], onChange: (e) => setV({ ...v, [k]: e.target.value }) });

  const submit = async (e) => {
    e.preventDefault();
    const found = check(v, SCHEMA);
    setErrs(found);
    if (Object.keys(found).length) {
      setTimeout(() => e.target.querySelector('[aria-invalid="true"]')?.focus(), 0);
      return;
    }
    setState('sending');
    setRes(await sendRequest('contact', v));
    setState('done');
  };

  if (state === 'done') {
    return (
      <div className="sent" role="status" style={{ padding: 0 }}>
          {res?.sent ? (
          <>
            <span className="sent__badge"><Glyph name="check" size={26} /> Message envoyé</span>
            <p style={{ margin: 0 }}>Merci, nous vous répondons très rapidement.</p>
            <div><button type="button" className="btn btn--line btn--sm" onClick={() => { setV(START); setState('edit'); }}>Nouveau message</button></div>
          </>
        ) : (
          <>
            <Callout tone="signal"><p><strong>Le message n’a pas été envoyé.</strong> {res?.error}</p></Callout>
            <div><button type="button" className="btn btn--signal btn--sm" onClick={() => setState('edit')}>Corriger et réessayer</button></div>
          </>
        )}
      </div>
    );
  }

  return (
    <form className="form-grid" noValidate onSubmit={submit} aria-label="Formulaire de contact">
      <div className="form-row">
        <Fld label="Nom et prénom" error={errs.nom}><input className="ctl" autoComplete="name" {...bind('nom')} /></Fld>
        <Fld label="E-mail" error={errs.email}><input className="ctl" type="email" autoComplete="email" {...bind('email')} /></Fld>
      </div>
      <div className="form-row">
        <Fld label="Téléphone" optional error={errs.tel}><PhoneInput className="ctl" {...bind('tel')} /></Fld>
        <Fld label="Objet">
          <select className="ctl" {...bind('objet')}>{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select>
        </Fld>
      </div>
            <Fld label="Code postal" optional><input className="ctl num" inputMode="numeric" autoComplete="postal-code" {...bind('cp')} /></Fld>
      <Fld label="Message" error={errs.message}><textarea className="ctl" {...bind('message')} /></Fld>
      <div className={`fld${errs.rgpd ? ' bad' : ''}`}>
        <label className="check">
          <input type="checkbox" checked={v.rgpd} onChange={(e) => setV({ ...v, rgpd: e.target.checked })} aria-invalid={errs.rgpd ? true : undefined} />
          <span>J’accepte que BsdEpower utilise ces informations pour me répondre (<Link to="/confidentialite/">confidentialité</Link>).</span>
        </label>
        {errs.rgpd && <span className="fld__err">{errs.rgpd}</span>}
      </div>
      <div><button className="btn btn--signal" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Envoi…' : 'Envoyer'}</button></div>
    </form>
  );
}
