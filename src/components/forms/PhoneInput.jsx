import { useEffect, useRef, useState } from 'react';

/*
 * Champ téléphone international : indicatif avec drapeau (France +33 par défaut) + numéro.
 * S'utilise comme un <input> : value = numéro complet ("+33 6 12 34 56 78"),
 * onChange reçoit un pseudo-événement { target: { value } }.
 */

const star = (cx, cy, r) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const d = i % 2 ? r * 0.382 : r;
    return `${(cx + d * Math.cos(a)).toFixed(3)},${(cy + d * Math.sin(a)).toFixed(3)}`;
  }).join(' ');

const v3 = (a, b, c) => (
  <>
    <rect width="1" height="2" fill={a} />
    <rect x="1" width="1" height="2" fill={b} />
    <rect x="2" width="1" height="2" fill={c} />
  </>
);
const h3 = (a, b, c) => (
  <>
    <rect width="3" height="0.667" fill={a} />
    <rect y="0.667" width="3" height="0.667" fill={b} />
    <rect y="1.333" width="3" height="0.667" fill={c} />
  </>
);

const FLAGS = {
  FR: v3('#002654', '#ffffff', '#ce1126'),
  BE: v3('#000000', '#fdda24', '#ef3340'),
  IT: v3('#009246', '#ffffff', '#ce2b37'),
  DE: h3('#000000', '#dd0000', '#ffce00'),
  LU: h3('#ea141d', '#ffffff', '#51adda'),
  MC: (
    <>
      <rect width="3" height="1" fill="#ce1126" />
      <rect y="1" width="3" height="1" fill="#ffffff" />
    </>
  ),
  ES: (
    <>
      <rect width="3" height="2" fill="#aa151b" />
      <rect y="0.5" width="3" height="1" fill="#f1bf00" />
    </>
  ),
  CH: (
    <>
      <rect width="3" height="2" fill="#da291c" />
      <rect x="1.3" y="0.4" width="0.4" height="1.2" fill="#ffffff" />
      <rect x="0.9" y="0.8" width="1.2" height="0.4" fill="#ffffff" />
    </>
  ),
  PT: (
    <>
      <rect width="3" height="2" fill="#ff0000" />
      <rect width="1.2" height="2" fill="#006600" />
      <circle cx="1.2" cy="1" r="0.36" fill="#ffcc00" />
      <circle cx="1.2" cy="1" r="0.22" fill="#ff0000" />
    </>
  ),
  GB: (
    <svg viewBox="0 0 60 40" width="3" height="2" preserveAspectRatio="none">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0L60 40M60 0L0 40" stroke="#ffffff" strokeWidth="8" />
      <path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" strokeWidth="3" />
      <path d="M30 0V40M0 20H60" stroke="#ffffff" strokeWidth="12" />
      <path d="M30 0V40M0 20H60" stroke="#c8102e" strokeWidth="7" />
    </svg>
  ),
  TN: (
    <>
      <rect width="3" height="2" fill="#e70013" />
      <circle cx="1.5" cy="1" r="0.5" fill="#ffffff" />
      <circle cx="1.5" cy="1" r="0.375" fill="#e70013" />
      <circle cx="1.6" cy="1" r="0.3" fill="#ffffff" />
      <polygon points={star(1.62, 1, 0.23)} fill="#e70013" />
    </>
  ),
  MA: (
    <>
      <rect width="3" height="2" fill="#c1272d" />
      <polygon points={star(1.5, 1.04, 0.42)} fill="none" stroke="#006233" strokeWidth="0.08" />
    </>
  ),
  DZ: (
    <>
      <rect width="1.5" height="2" fill="#006633" />
      <rect x="1.5" width="1.5" height="2" fill="#ffffff" />
      <path d="M1.83 0.62 A0.5 0.5 0 1 0 1.83 1.38 A0.4 0.4 0 1 1 1.83 0.62Z" fill="#d21034" />
      <polygon points={star(1.72, 1, 0.2)} fill="#d21034" />
    </>
  ),
};

export const COUNTRIES = [
  ['FR', 'France', '+33'],
  ['BE', 'Belgique', '+32'],
  ['CH', 'Suisse', '+41'],
  ['LU', 'Luxembourg', '+352'],
  ['MC', 'Monaco', '+377'],
  ['DE', 'Allemagne', '+49'],
  ['ES', 'Espagne', '+34'],
  ['IT', 'Italie', '+39'],
  ['PT', 'Portugal', '+351'],
  ['GB', 'Royaume-Uni', '+44'],
  ['TN', 'Tunisie', '+216'],
  ['MA', 'Maroc', '+212'],
  ['DZ', 'Algérie', '+213'],
];

export function Flag({ code }) {
  return (
    <svg viewBox="0 0 3 2" width="22" height="15" aria-hidden="true"
      style={{ flex: 'none', borderRadius: 2, boxShadow: '0 0 0 1px rgba(0,0,0,.12)', display: 'block' }}>
      {FLAGS[code]}
    </svg>
  );
}

/** Vrai si le numéro complet est plausible : +33 suivi de 9 chiffres, ou 8 à 15 chiffres pour les autres pays. */
export function isValidPhone(value) {
  const s = String(value || '').replace(/[\s.()-]/g, '');
  if (!s) return true;
  if (s.startsWith('+33')) return /^\+33[1-9]\d{8}$/.test(s);
  return /^\+\d{8,15}$/.test(s);
}

function split(value) {
  const v = String(value || '').trim();
  const byLength = [...COUNTRIES].sort((a, b) => b[2].length - a[2].length);
  const hit = byLength.find(([, , dial]) => v.startsWith(dial));
  if (hit) return { code: hit[0], local: v.slice(hit[2].length).trim() };
  return { code: 'FR', local: v };
}

export default function PhoneInput({ value, onChange, onBlur, className = '', style, ...rest }) {
  const first = split(value);
  const [code, setCode] = useState(first.code);
  const [local, setLocal] = useState(first.local);
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const dial = COUNTRIES.find((c) => c[0] === code)[2];

  // Formulaire remis à zéro par le parent.
  useEffect(() => {
    if (!value) setLocal('');
  }, [value]);

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); };
  }, [open]);

  const emit = (d, l) => {
    const num = l.trim().replace(/^0+/, '');
    onChange?.({ target: { name: rest.name, value: num ? `${d} ${num}` : '' } });
  };

  return (
    <div ref={box} style={{ position: 'relative', display: 'flex', gap: 8, width: '100%', ...style }}>
      <button type="button" className={className} aria-haspopup="listbox" aria-expanded={open}
        aria-label={`Indicatif : ${COUNTRIES.find((c) => c[0] === code)[1]} ${dial}`}
        onClick={() => setOpen((o) => !o)}
        style={{ width: 'auto', flex: 'none', display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', whiteSpace: 'nowrap' }}>
        <Flag code={code} />
        <span>{dial}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      </button>
      <input {...rest} className={className} type="tel" inputMode="tel" autoComplete="tel-national"
        value={local} onBlur={onBlur}
        placeholder={code === 'FR' ? '6 12 34 56 78' : 'Numéro'}
        onChange={(e) => { setLocal(e.target.value); emit(dial, e.target.value); }}
        style={{ flex: '1 1 auto', minWidth: 0 }} />
      {open && (
        <ul role="listbox" aria-label="Choisir l'indicatif du pays"
          style={{ position: 'absolute', zIndex: 60, top: 'calc(100% + 6px)', left: 0, width: 250, maxHeight: 280, overflowY: 'auto',
            margin: 0, padding: 6, listStyle: 'none', background: '#ffffff', color: '#111111', borderRadius: 10,
            boxShadow: '0 12px 32px rgba(0,0,0,.18)', border: '1px solid rgba(0,0,0,.08)' }}>
          {COUNTRIES.map(([c, name, d]) => (
            <li key={c} role="option" aria-selected={c === code}>
              <button type="button"
                onClick={() => { setCode(c); setOpen(false); emit(d, local); }}
                style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '9px 10px', border: 0, borderRadius: 7,
                  background: c === code ? 'rgba(0,0,0,.06)' : 'transparent', color: 'inherit', font: 'inherit', fontSize: 15, textAlign: 'left', cursor: 'pointer' }}>
                <Flag code={c} />
                <span style={{ flex: 1 }}>{name}</span>
                <span style={{ opacity: 0.6 }}>{d}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
