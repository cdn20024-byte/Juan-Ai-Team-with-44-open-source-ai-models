# NeXGen Solar delivery status — Cloudflare Pages preparation

Working branch: `nexgen-solar-import`. Main/default branch untouched.
Deployment, domain purchase, DNS changes and public launch: NOT performed.

## Prepared
- Static-site structure for Cloudflare Pages Free; root directory `website/`.
- Cloudflare Pages Function endpoint `POST /api/contact`.
- Client-side contact form handler, required-field validation, consent and Turnstile integration point.
- Fail-closed backend: lead data is not accepted unless privacy approval and service secrets are configured.
- Privacy notice drafting template; legal placeholders intentionally remain incomplete.
- Baseline security headers and staging noindex/nofollow controls.
- Stripe-hosted payment integration documented as the next phase; no live payment credentials, links or checkout configured.

## Required before enabling lead capture
1. Confirm legal controller name, complete address, privacy contact, ARCO procedure, retention policy and legal review.
2. Create Turnstile widget for the final temporary Pages hostname and replace the public site-key placeholder.
3. Verify Resend sending domain and configure API key and sender; confirm lead recipient.
4. Configure Pages variables/secrets and a Cloudflare rate-limiting rule.
5. Set `PRIVACY_NOTICE_APPROVED=true` only after all approval conditions are satisfied.

## Required before accepting payments
1. Complete company registration and Stripe merchant onboarding.
2. Approve package prices and verify installed costs, inventory and warranties.
3. Approve contract, deposit milestones, cancellation/refund, tax and consumer terms.
4. Implement Stripe-hosted Checkout/Payment Links with server-side amount control and payment webhooks.
5. Test in Stripe test mode, then explicitly approve live mode.

## Deployment
Follow `README-HOSTING.md`. Preview/deploy requires the owner's explicit approval. Keep staging indexing controls until public launch is authorized.
