# NeXGen Solar — Cloudflare Pages deployment package

## Hosting target
Cloudflare Pages Free plan; root directory: `website/`. The temporary project hostname will be `<chosen-project>.pages.dev`; no domain is purchased. Keep `noindex,nofollow` staging protection until the owner approves public launch.

## Deploy from GitHub
1. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
2. Select repository `cdn20024-byte/Juan-Ai-Team-with-44-open-source-ai-models` and branch `nexgen-solar-import`.
3. Set root directory to `website`; framework preset None; leave build command blank; build output directory `.`.
4. Do not deploy until the owner explicitly authorizes it. Do not connect a custom domain.

## Contact form
The form posts to Cloudflare Pages Function `/api/contact`, protected by Cloudflare Turnstile and delivered through Resend. It fails closed (HTTP 503) unless all required settings are configured and `PRIVACY_NOTICE_APPROVED=true`.

Pages → Settings → Variables and Secrets:
- Secret `RESEND_API_KEY`: Resend API key.
- Secret `TURNSTILE_SECRET_KEY`: Turnstile secret key.
- Variable `CONTACT_TO`: lead recipient (proposed: cdn20024@gmail.com; confirm before activation).
- Variable `CONTACT_FROM`: sender address on a domain verified in Resend.
- Variable `PRIVACY_NOTICE_APPROVED`: keep unset/false until privacy notice completion and legal review.

Replace `REPLACE_WITH_CLOUDFLARE_TURNSTILE_SITE_KEY` in `pages/contacto.html` with the public site key for the final temporary hostname. Configure a Cloudflare rate-limiting/WAF rule for POST `/api/contact`. Verify sender-domain SPF/DKIM. Never put API secrets in source control.

The privacy page is a drafting template with required placeholders. Do not set `PRIVACY_NOTICE_APPROVED=true` while any placeholder remains or before legal review. No database is used; no file uploads are accepted.

## Stripe and payments
This static website can use Stripe-hosted Checkout or Payment Links without WordPress/WooCommerce. This repository does NOT contain a live payment link, Stripe API key, checkout endpoint, payment webhook, or active payment button. Those require the registered legal entity, a verified Stripe merchant account, approved quote/prices, contract and deposit milestones, cancellation/refund policy, tax treatment and customer disclosures. Use Stripe-hosted checkout; never collect card details directly on this website. Keep all Stripe secret keys in Cloudflare Pages secrets, never browser JavaScript or Git. Payment integration is a separate next implementation once the merchant account and commercial terms are ready.

## Staging and launch controls
- No domain purchased or connected.
- No deployment performed by this repository change.
- Keep `noindex,nofollow` until public launch is explicitly approved.
- Review legal identity, privacy, business terms, prices, warranties, supplier availability and translations before accepting customers.
