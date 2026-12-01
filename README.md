# 4sl-career-demo-landing-v1

Career 360° landing page for 4SL Academy, built with React, Vite, Mantine and Tailwind CSS. The brand colour is `#1F3A8A` and the font is Figtree.

## Run

```bash
npm install
cp .env.example .env   # first time only, then edit the values if needed
npm run dev            # http://localhost:5174
npm run build          # outputs dist/
```

Serve `dist/` from a web server (or `npm run preview`). Opening `dist/index.html` directly from disk shows a blank page, because browsers block the page's scripts on `file://`.

## Pages

| Path                | Page                                                         |
| ------------------- | ------------------------------------------------------------ |
| `/`                 | Landing page                                                 |
| `/success`          | Thank-you page the payment provider returns to after payment |
| `/privacy-policy`   | Privacy Policy                                               |
| `/terms-conditions` | Terms & Conditions                                           |
| `/refund-policy`    | Refund & Cancellation Policy                                 |

The web server must answer these paths with `index.html` (single-page-app fallback). The Vite dev server does this automatically.

**`/success`** reads `purchase_id`, `status` and `access_url` from the address. When `status=paid`, the **Login to Customer Panel** button opens `access_url` (the auto-login link). The link is only used if it is `https` and on `career360ai.com`; otherwise the page asks the buyer to contact support.

## Environment — `.env`

| Variable               | Used for                                                                 |
| ---------------------- | ------------------------------------------------------------------------ |
| `VITE_BASE_URL_CAREER` | Career 360° API (programme lookup, registration, pay-now)                |
| `VITE_API_KEY`         | `x-api-key` header for that API                                          |
| `VITE_BASE_URL`        | 4SL Redcheck API (exported as `REDCHECK_API_BASE`, not used yet)         |
| `VITE_REDIRECT_URL`    | Fallback site address for the payment `success_url`                      |

The `success_url` sent to the payment API is built from the **current site address** (`<origin>/success`), so it works on localhost, staging and live without changes. `VITE_REDIRECT_URL` is only used if that isn't available. Restart `npm run dev` after editing `.env`.

`VITE_` values are built into the page and visible to anyone, so never put real secrets in `.env`.

## Configuration — `src/config.js`

- **Video:** put the files in `public/` as `safe-life-video.mp4` and `safe-life.png` so they ship with every build (or set `VITE_VIDEO_URL` / `VITE_VIDEO_POSTER` in `.env` to host them elsewhere). If the video can't be loaded, the hero shows a "video coming soon" placeholder instead of a broken player.
- **Exit popup:** saves leads to `POST {VITE_BASE_URL_CAREER}/public/enquiry` as `{ name, mobile, email, state, verification, remark, source }`. `ENQUIRY_SOURCE` (`landing-page`) and `ENQUIRY_VERIFICATION` (`Self-Verification`) are set in `config.js`; `remark` = the picked chips + the typed note.
- **Logo:** `public/logo.jpeg` (`LOGO_URL`).
- **Content:** landing page text lives in `src/data/content.js`; policy text in `src/data/policies.js`.

## Structure

```
src/
  main.jsx              picks the page from the URL path
  App.jsx               landing page section order (problem → solution → proof → trust → offer → FAQ → CTA)
  config.js             env settings, links, video, price
  data/content.js       chapters, benefits, FAQs, etc.
  data/policies.js      privacy, terms and refund policy text
  lib/payment.js        registration + pay-now API calls
  pages/                SuccessPage, PolicyPage, PageLayout
  components/           one file per landing section + PaymentProvider, ExitIntentModal, InlineVideo
```

## Meta Pixel

Dataset / Pixel ID **`1483927540382712`**. The base code (with `PageView`) is in `index.html`; conversion events are sent from `src/lib/pixel.js`:

| Event              | When                                                              |
| ------------------ | ----------------------------------------------------------------- |
| `PageView`         | Every page load                                                   |
| `InitiateCheckout` | Enroll Now registration form opens (once per page load)           |
| `AddPaymentInfo`   | Registration done, visitor is sent to the payment page            |
| `Lead`             | Exit popup enquiry saved                                          |
| `Purchase`         | `/success` with `status=paid` — value 999 INR (`PRICE_VALUE`), once per `purchase_id`, `eventID = purchase_id` (for de-duplication with Conversions API) |

Check events in **Events Manager → Test events**, or with the Meta Pixel Helper Chrome extension.
