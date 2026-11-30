# 4sl-career-demo-landing-v1

Career 360° landing page for 4SL Academy, built with React, Vite, Mantine and Tailwind CSS. The brand colour is `#1F3A8A` and the font is Figtree.

## Versions

| URL    | Version | Hero                 |
| ------ | ------- | -------------------- |
| `/`    | v1      | Clean white hero     |
| `/v2/` | v2      | Brand navy hero      |

Everything below the hero is shared between both versions.

## Run

```bash
npm install
npm run dev      # http://localhost:5173  and  /v2/
npm run build    # outputs dist/index.html and dist/v2/index.html
```

## Configuration — `src/config.js`

- **Payment:** `API_BASE`, `API_KEY`, `PROGRAM_CODE`, `SUCCESS_URL`. Pay Now opens a registration form, which calls `customer/validate` and then `pay-now`, and redirects the buyer to the returned `payment_url`.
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
v2/index.html           v2 entry (data-variant="v2")
```
