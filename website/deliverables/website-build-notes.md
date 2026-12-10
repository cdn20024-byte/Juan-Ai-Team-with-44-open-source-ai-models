# NeXGen Solar — build and launch notes

Updated 10 December 2026. Work is on the private GitHub branch `nexgen-solar-import` only. No deployment, publication, domain/DNS changes, external messages or customer-data collection occurred.

## Implemented in this update
- Replaced the bill-offset toy calculator with an initial PV sizing estimator using bill kWh, billing period, tariff copied from the CFE bill, and urban/coastal/rural site context.
- Estimator reports monthly consumption, suggested PV kWp, approximate 620 W panel count and planning generation. It explicitly labels 1,500 kWh/kWp/year and 80% target coverage as provisional assumptions, not a site-specific yield forecast or engineering design.
- Added an optional entered quote price to show a purely arithmetic 50% / 50% split. It is not described as a credit product or binding financing offer.
- Added site-specific notes for coastal corrosion/wind, urban shading, and rural access/logistics. These are engineering review prompts, not tariff changes.
- Updated contact page with owner-provided WhatsApp and email details. Form remains deliberately non-transmitting; no backend credentials or privacy approval were supplied.
- Added careers page for electricians, solar installers, remote sales advisors and field sales closers. Applications are directed to the provided email; no automated collection or hiring claims.
- Added internal competitor pricing research with public source links. It is not customer-facing price advertising.

## Market research summary
Published examples vary significantly in system size, panel wattage, inverter, installation scope, taxes and financing. The research memo records examples and cautions against presenting them as equivalent installed packages. NeXGen's public price list remains unapproved.

## CFE and technical references
- CFE's DAC guide explains the rolling 365-day monthly average and tariff-specific thresholds: https://www.cfe.gob.mx/hogar/infcliente/Documents/tarifaaltoconsumo.pdf
- CNE's distributed generation FAQ describes interconnection/compensation contracts and the information needed for an application: https://www.gob.mx/cne/es/articulos/preguntas-frecuentes-sobre-generacion-distribuida-406238
- CFE's interconnection guide describes required documents and published response periods; actual handling and any construction work may affect timing: https://www.cfe.gob.mx/hogar/infcliente/Documents/contratacionconinterconexion.pdf

## Still required before a genuinely market-ready public launch
1. Owner portrait and actual project photographs with permission to publish. Current illustrations are not customer installations; do not imply otherwise.
2. Confirmed equipment brands/models, pricing, taxes, installation scope and competitor-matched packages.
3. Written 50/50 payment terms; confirm whether there is any genuine credit/financing product and its interest, term and eligibility.
4. Approve exact five-year workmanship warranty language and exclusions, and define the three complimentary system-check visits.
5. Confirm what CFE paperwork is included and who pays any exceptional studies/works. Never promise a meter replacement date.
6. Confirm legal business name, credentials, insurance, coverage municipalities and service hours.
7. Approve privacy notice and secure form backend before collecting leads. Current form intentionally sends nothing.
8. Supply final domain/canonical URLs before enabling indexing. Current `noindex,nofollow` and `Disallow: /` are intentional staging safeguards.
9. Build and connect the local Juan chatbot only after its local runtime and safe solar knowledge base are available; no paid OpenAI API is used or required by this static site.

## Not done
No hosting/deployment, publication, domain/DNS change, third-party outreach, lead submission, paid API integration or account permission changes.
