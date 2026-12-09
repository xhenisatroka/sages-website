/**
 * Contact form submission.
 *
 * TODO: connect a real backend. Options:
 *  - Your own API:     fetch(import.meta.env.VITE_CONTACT_ENDPOINT, { method: 'POST', body: JSON.stringify(data) })
 *  - Formspree:        POST to https://formspree.io/f/<id> with Accept: application/json
 *  - Netlify Forms:    add data-netlify="true" to the form and POST url-encoded data to "/"
 *  - Email service:    call a serverless function that uses Resend, Postmark, SendGrid, etc.
 *
 * Must resolve on success and throw on failure; the form handles both states.
 */
export async function submitContact(data) {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Contact endpoint responded ${res.status}`);
    return res.json().catch(() => ({}));
  }

  // Stub: simulate a network round-trip so the success state can be designed and tested.
  await new Promise((r) => setTimeout(r, 900));
  if (import.meta.env.DEV) console.info('[submitContact] stubbed submission', data);
  return { ok: true };
}
