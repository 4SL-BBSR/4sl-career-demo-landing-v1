import { API_BASE, API_KEY, ENQUIRY_SOURCE, ENQUIRY_VERIFICATION } from '../config';

/**
 * Stores a lead via POST {API_BASE}/public/enquiry
 * Body: { name, mobile, email, state, verification, remark, source }
 */
export async function sendEnquiry({ name, mobile, email = '', state = '', remark = '' }) {
  const res = await fetch(`${API_BASE}/public/enquiry`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': API_KEY },
    body: JSON.stringify({
      name: name.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      state: state || '',
      verification: ENQUIRY_VERIFICATION,
      remark: remark.trim(),
      source: ENQUIRY_SOURCE,
    }),
    keepalive: true, // lets the request finish even if the visitor leaves right after
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* non-JSON response */
  }
  if (!res.ok) {
    throw new Error(data?.message || data?.error || `Could not save your details (${res.status}). Please try again.`);
  }
  return data;
}
