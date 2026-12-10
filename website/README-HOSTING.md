# NeXGen Solar website — private host-ready working package

## Preview locally
From this folder, run:
`python3 -m http.server 8000 --bind 127.0.0.1`
Then open http://127.0.0.1:8000/ in the same machine.

For access from the Windows host to the Xuanji VM, bind to the VM's host-only IP (for example `192.168.56.101`) and open `http://192.168.56.101:8000/`. Stop with Ctrl+C.

## Entry point
Open `index.html`; it forwards to `pages/index.html`.

## Current features
- Spanish-first static website with ES/EN language toggle.
- Residential focus for Yucatán and Quintana Roo.
- Solar sizing estimator based on user-entered CFE kWh and billing period.
- Battery, installation, process, coverage, FAQ, gallery, about, contact and careers pages.
- Proposed price catalogue at `pages/precios.html`.
- WhatsApp and email links.
- Contact form is deliberately demo-only and does not transmit or store personal data.
- Staging pages carry noindex/nofollow safeguards.

## Important before public hosting
This is a static website package, not a live quote engine or customer CRM. Before launch:
1. Validate all proposed component and package prices with suppliers and installation costings.
2. Confirm exact product SKUs, compatibility, stock, warranties and CFE documentation scope.
3. Approve legal entity, address, tax/invoice treatment, service area and warranty terms.
4. Replace illustrative stock photography with NeXGen project photographs only when rights and authenticity are confirmed.
5. Publish a reviewed privacy notice before enabling any form or analytics that collect personal data.
6. Connect a secure form backend only after privacy, consent, retention and access controls are approved.
7. Test every page and calculator on target hosting; remove noindex/nofollow only when the owner approves public launch.
8. Configure HTTPS, backups, security headers, and a content security policy appropriate for the chosen host.

## Commercial pricing
See `deliverables/proposed-pricing-schedule.md`. Prices are owner-requested planning proposals, not supplier quotes or binding offers. All prices are before 16% IVA unless noted. Do not accept payment based solely on this draft.

## Market research
See `deliverables/competitive-market-research-2026-12-10.md`. It is a small sample of public advertised offers, not a survey of 100 installers.

## Hosting
Any static host can serve this folder (for example a conventional web host, object storage static website service, or static-site platform). Upload the contents of `website/` preserving the `pages/` and `assets/` folders. Keep the preview branch private until commercial details and privacy controls are approved.
