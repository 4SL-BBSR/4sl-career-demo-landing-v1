import { API_BASE, API_KEY, PROGRAM_CODE, getSuccessUrl } from '../config';

async function request(path, { method = 'GET', body } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', 'x-api-key': API_KEY },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    /* non-JSON response */
  }
  if (!res.ok) {
    throw new Error(data?.message || data?.error || `Request failed (${res.status}). Please try again.`);
  }
  return data;
}

/** Looks up the Career 360° programme and returns it (includes program_id). */
export async function fetchProgram() {
  const data = await request('/public/program-purchase/programs');
  const programs = Array.isArray(data?.programs) ? data.programs : [];
  return programs.find((p) => p?.code === PROGRAM_CODE) || null;
}

/** Registers / validates the customer, then creates the purchase and returns the checkout URL. */
export async function startPurchase({ programId, name, email, mobile }) {
  if (!programId) throw new Error('Programme details are still loading. Please try again in a moment.');

  const customer = await request('/public/program-purchase/customer/validate', {
    method: 'POST',
    body: { name: name.trim(), mobile: mobile.trim(), email: email.trim() },
  });
  const userId = customer?.user_id;
  if (!userId) throw new Error('We could not register your details. Please try again.');

  const purchase = await request('/public/program-purchase/pay-now', {
    method: 'POST',
    body: { program_id: programId, user_id: userId, success_url: getSuccessUrl() },
  });
  const paymentUrl = purchase?.payment_url;
  if (!paymentUrl) throw new Error('Payment link was not returned. Please try again.');

  // Kept so support can match a purchase if the buyer returns without query details.
  try {
    localStorage.setItem('program_id', programId);
    localStorage.setItem('user_id', userId);
    if (purchase.purchase_id) localStorage.setItem('purchase_id', purchase.purchase_id);
    localStorage.setItem('paymentUrl', paymentUrl);
  } catch {
    /* storage unavailable — not required for checkout */
  }

  return paymentUrl;
}
