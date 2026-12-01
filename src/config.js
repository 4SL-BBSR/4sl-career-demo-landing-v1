// ─── Site configuration ─────────────────────────────────────────────

// Payment flow (same backend as the current live page):
//   1. GET  /public/program-purchase/programs          → find PROGRAM_CODE → program_id
//   2. POST /public/program-purchase/customer/validate  { name, mobile, email } → user_id
//   3. POST /public/program-purchase/pay-now            { program_id, user_id, success_url } → payment_url
//   4. Redirect the browser to payment_url
export const API_BASE = 'https://api.career360ai.com/api';
export const API_KEY = '4SLCAREERBBSR';
export const PROGRAM_CODE = '4SL_CAREER_360';
export const SUCCESS_URL = 'https://4sl-career.career360ai.com/success';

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

export const LINKS = {
  privacy: 'https://4sl-career.career360ai.com/privacy-policy',
  terms: 'https://4sl-career.career360ai.com/terms-conditions',
  refund: 'https://4sl-career.career360ai.com/refund-policy',
  company: 'https://www.4slonline.com/',
};
