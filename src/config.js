// ─── Site configuration ─────────────────────────────────────────────

// Payment flow (same backend as the current live page):
//   1. GET  /public/program-purchase/programs          → find PROGRAM_CODE → program_id
//   2. POST /public/program-purchase/customer/validate  { name, mobile, email } → user_id
//   3. POST /public/program-purchase/pay-now            { program_id, user_id, success_url } → payment_url
//   4. Redirect the browser to payment_url → after paying, the buyer returns to <site>/success
// API settings come from .env (see .env.example). Restart `npm run dev` after changing .env.
const env = import.meta.env;
export const API_BASE = env.VITE_BASE_URL_CAREER || 'https://api.career360ai.com/api';
export const API_KEY = env.VITE_API_KEY || '';
export const REDCHECK_API_BASE = env.VITE_BASE_URL || 'https://api.4slonline.com/redcheck';
export const PROGRAM_CODE = '4SL_CAREER_360';

/**
 * Where the payment provider sends the buyer after paying.
 * Uses the site the visitor is on right now (localhost, staging or live),
 * falling back to VITE_REDIRECT_URL.
 */
export function getSuccessUrl() {
  const origin =
    typeof window !== 'undefined' && window.location?.origin?.startsWith('http')
      ? window.location.origin
      : env.VITE_REDIRECT_URL || 'https://4sl-career.career360ai.com';
  return `${origin.replace(/\/$/, '')}/success`;
}

// Hosts the "Login to Customer Panel" auto-login link may point to (checked on the /success page).
export const ACCESS_URL_HOSTS = ['career360ai.com'];

// Support contact (shown on the success and policy pages)
export const SUPPORT = { email: 'sales@4slonline.com', phone: '+91 9124570367' };

// Programme explanation video — an .mp4 plays in a <video> player;
// a YouTube/Vimeo embed URL plays in an iframe.
export const VIDEO_URL = 'https://4sl-career.career360ai.com/safe-life-video.mp4';
export const VIDEO_POSTER = 'https://4sl-career.career360ai.com/safe-life.png';

// Exit-intent popup ("Leaving already?" + quick note).
// Notes are POSTed as JSON to this URL: { name, mobile, reasons, note, action, page, created_at }.
// Leave empty until an endpoint exists. Notes are then only logged to the browser console (not saved).
export const EXIT_NOTE_ENDPOINT = '';
// Wait this long after the page loads before the popup can appear.
export const EXIT_INTENT_DELAY_MS = 8000;

// Author photo (served from /public)
export const AUTHOR_PHOTO = '/manish-khan.png';

export const PRICE = '₹999';
export const PRICE_NOTE = 'Including GST';

// 4SL Academy logo — save the file as public/4sl-academy-logo.png.
// Until that file exists, the old 4SL logo below is shown instead.
export const LOGO_URL = '/4sl-academy-logo.png';
export const LOGO_FALLBACK_URL = 'https://4sl-career.career360ai.com/4sl_logo.png';

// Pages on this site (see src/main.jsx) + external links
export const LINKS = {
  home: '/',
  privacy: '/privacy-policy',
  terms: '/terms-conditions',
  refund: '/refund-policy',
  company: 'https://www.4slonline.com/',
};
