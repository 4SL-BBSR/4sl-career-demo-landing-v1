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
// Default: files inside public/ so they ship with every build (public/safe-life-video.mp4, public/safe-life.png).
// To host the video elsewhere (CDN, S3, YouTube embed), set VITE_VIDEO_URL / VITE_VIDEO_POSTER in .env.
export const VIDEO_URL = env.VITE_VIDEO_URL || '/safe-life-video.mp4';
export const VIDEO_POSTER = env.VITE_VIDEO_POSTER || '/safe-life.png';

// Exit-intent popup ("Leaving already?" + quick note) saves leads via POST {API_BASE}/public/enquiry
// with { name, mobile, email, state, verification, remark, source }.
export const ENQUIRY_SOURCE = 'landing-page';
export const ENQUIRY_VERIFICATION = 'Self-Verification';
// Wait this long after the page loads before the popup can appear.
export const EXIT_INTENT_DELAY_MS = 8000;

// Author photo (served from /public)
export const AUTHOR_PHOTO = '/manish-khan-v1.png';

export const PRICE = '₹999';
// Numeric price for Meta Pixel events when the API price isn't available (e.g. on the /success page).
export const PRICE_VALUE = 999;
export const PRICE_NOTE = 'Including GST';

// 4SL Academy logo (public/logo.jpeg)
export const LOGO_URL = '/logo.jpeg';

// Pages on this site (see src/main.jsx) + external links
export const LINKS = {
  home: '/',
  privacy: '/privacy-policy',
  terms: '/terms-conditions',
  refund: '/refund-policy',
  company: 'https://www.4slonline.com/',
};
