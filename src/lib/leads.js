/**
 * Envoi des demandes au backend BsdEpower (POST /api/leads/quote ou /api/leads/contact).
 * Retourne { sent: true, id } si la demande est enregistrée, sinon { sent: false, error }.
 */
const API = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function sendRequest(kind, data) {
  try {
    const res = await fetch(`${API}/api/leads/${kind}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      const detail = Array.isArray(body.detail) ? body.detail.map((d) => d.msg).join(' ') : body.detail;
      return { sent: false, error: detail || 'La demande n’a pas pu être envoyée.' };
    }
    const out = await res.json();
    pushEvent('generate_lead', { lead_type: kind });
    return { sent: true, id: out.id };
  } catch {
    return { sent: false, error: 'Connexion impossible. Vérifiez votre réseau et réessayez.' };
  }
}

/** Événements pour Google Tag Manager (aucun envoi tant que VITE_GTM_ID est vide). */
export function pushEvent(event, params = {}) {
  if (typeof window === 'undefined') return;
  (window.dataLayer = window.dataLayer || []).push({ event, ...params });
}
