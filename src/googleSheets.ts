export type SheetName = 'rsvp' | 'wishes';

type SheetPayload = Record<string, string | number>;

// Paste your Apps Script Web App "/exec" URL into .env as VITE_GOOGLE_SCRIPT_URL
// (and into Vercel → Project → Settings → Environment Variables).
const GOOGLE_SCRIPT_URL = (import.meta as any).env?.VITE_GOOGLE_SCRIPT_URL?.trim() as string | undefined;

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Missing VITE_GOOGLE_SCRIPT_URL');
  }

  const body = new URLSearchParams();
  body.append('sheet', sheet);
  body.append('payload', JSON.stringify(payload));

  // Apps Script web apps don't send CORS headers on POST, so we use no-cors.
  // The request is still delivered; the response is just opaque to the browser.
  await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
    },
    body: body.toString(),
  });
}
