// Vercel Serverless Function: /api/verify-registration
// Verifies whether a participant's email exists in the Google Form responses
// via a Google Apps Script Web App, keeping all secrets server-side.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ verified: false, error: 'Method not allowed' });
  }

  const { email } = req.body || {};
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

  if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return res.status(400).json({ verified: false, error: 'Valid email is required' });
  }

  const appsScriptUrl = process.env.APPS_SCRIPT_VERIFY_URL;
  const verificationSecret = process.env.APPS_SCRIPT_SECRET;

  if (!appsScriptUrl) {
    return res.status(503).json({
      verified: false,
      error: 'Verification service not configured',
    });
  }

  try {
    const url = new URL(appsScriptUrl);
    url.searchParams.set('email', normalizedEmail);
    if (verificationSecret) {
      url.searchParams.set('secret', verificationSecret);
    }

    const response = await fetch(url.toString(), { method: 'GET' });
    if (!response.ok) {
      return res.status(502).json({ verified: false, error: 'Verification upstream error' });
    }

    const data = await response.json();
    return res.status(200).json({ verified: Boolean(data?.verified) });
  } catch {
    return res.status(500).json({ verified: false, error: 'Verification request failed' });
  }
}
