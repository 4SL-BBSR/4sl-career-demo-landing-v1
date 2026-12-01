// Meta Pixel (dataset 1483927540382712) — the base code and PageView are in index.html.
// Conversion events sent from the app:
//   InitiateCheckout – Enroll Now registration form opens (once per page load)
//   AddPaymentInfo   – registration done, visitor is sent to the payment page
//   Lead             – exit popup enquiry saved
//   Purchase         – /success page with status=paid (once per purchase_id, eventID = purchase_id)

export const CONTENT_NAME = 'Career 360°';

/** Sends a standard Meta Pixel event. Does nothing if the pixel is blocked or not loaded. */
export function track(event, params = {}, options) {
  try {
    if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
    if (options) window.fbq('track', event, params, options);
    else window.fbq('track', event, params);
  } catch {
    /* never let tracking break the page */
  }
}
