# 4sl-career-demo-landing-v1

Career 360° landing page for 4SL Academy, built with React, Vite, Mantine and Tailwind CSS. The brand colour is `#1F3A8A` and the font is Figtree.

## Run

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # outputs dist/
```

Serve `dist/` from a web server (or `npm run preview`). Opening `dist/index.html` directly from disk shows a blank page, because browsers block the page's scripts on `file://`.

## Configuration — `src/config.js`

- **Payment:** `API_BASE`, `API_KEY`, `PROGRAM_CODE`, `SUCCESS_URL`. Enroll Now opens a registration form, which calls `customer/validate` and then `pay-now`, and redirects the buyer to the returned `payment_url`.
- **Video:** `VIDEO_URL` and `VIDEO_POSTER`. The video plays inline in the hero.
- **Exit popup:** set `EXIT_NOTE_ENDPOINT` to the URL that should receive notes (sent as a JSON POST). While it is empty, notes are only logged to the browser console.
- **Content:** all page text lives in `src/data/content.js`.

## Structure

```
src/
  App.jsx               section order (problem → solution → proof → trust → offer → FAQ → CTA)
  config.js             links, payment API, video, price
  data/content.js       chapters, benefits, FAQs, etc.
  lib/payment.js        registration + pay-now API calls
  components/           one file per section + PaymentProvider, ExitIntentModal, InlineVideo
```
