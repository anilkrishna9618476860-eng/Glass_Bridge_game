/**
 * Google Apps Script — Participant Registration Verifier
 *
 * Setup:
 * 1. Open your Participant Google Form -> 3-dots menu -> Script editor.
 * 2. Paste this code into Code.gs.
 * 3. (Optional) In Project Settings -> Script Properties, add:
 *      VERIFICATION_SECRET = <your-random-secret>
 *    and set the same value as APPS_SCRIPT_SECRET in Vercel.
 * 4. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 5. Copy the Web App URL and set it as APPS_SCRIPT_VERIFY_URL in Vercel.
 */

function doGet(e) {
  const params = (e && e.parameter) || {};
  const email = (params.email || '').toString().trim().toLowerCase();
  const providedSecret = (params.secret || '').toString();

  const props = PropertiesService.getScriptProperties();
  const expectedSecret = props.getProperty('VERIFICATION_SECRET') || '';

  if (expectedSecret && providedSecret !== expectedSecret) {
    return jsonResponse({ verified: false, error: 'Unauthorized' });
  }

  if (!email) {
    return jsonResponse({ verified: false });
  }

  const form = FormApp.getActiveForm();
  const responses = form.getResponses();

  for (let i = responses.length - 1; i >= 0; i--) {
    const response = responses[i];
    const respondentEmail = (response.getRespondentEmail() || '').trim().toLowerCase();
    if (respondentEmail === email) {
      return jsonResponse({ verified: true });
    }

    const itemResponses = response.getItemResponses();
    for (let j = 0; j < itemResponses.length; j++) {
      const val = itemResponses[j].getResponse();
      if (typeof val === 'string' && val.trim().toLowerCase() === email) {
        return jsonResponse({ verified: true });
      }
    }
  }

  return jsonResponse({ verified: false });
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
