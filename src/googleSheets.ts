export type SheetName = 'rsvp' | 'wishes';

type SheetPayload = Record<string, string | number>;

// Apps Script Web App "/exec" URL (see google-apps-script/code.gs).
const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxm6D2GZ90DtFSlvfno2Ni9ll3NU220p3mD0CHuoszlyq3hvUbHffZ8VO1bSEUMpqcz/exec';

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
