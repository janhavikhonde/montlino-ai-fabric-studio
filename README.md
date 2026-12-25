# MONTLINO Fabric Studio — practical assessment prototype

## Run
Extract the ZIP and run `python3 -m http.server 8000` in its root, then open http://localhost:8000 in a browser. No API keys or internet access are needed. Public demo: https://montlino-ai-fabric-studio.vercel.app/. The collection PDF is in `catalogue.pdf`.

## Demonstration
1. Search by code (e.g. WLS-27), collection or name; filter by collection/category. Details shows the crop and original sample.
2. Download the supplied WLS PDF; use Print filtered catalogue to save future selections as PDF using the browser print dialog.
3. Choose Add fabric; enter unique code, collection, name, category, composition and a clean swatch photograph. New entries persist locally on the browser only.
4. Open Suit builder, choose jacket and trouser independently, then Download combination. 26 labelled swatches permit 676 combinations. One additional unlabelled sample is held for review.
5. Open Automation for the proposed implementation and planning costs.

## Implementation
- Original received swatch photographs, with manually specified rectangular crops that exclude labels, hands, adjacent fabric and backgrounds. No generative fabric recreation.
- Labels transcribed from provided photographs. WLS is the inferred article-family identifier; verify official collection name. Category is derived from the label/descriptive pattern; no invented inventory/prices. The sample data comprises 26 labelled swatches plus one pending unidentified sample, from the original photos and the 35-page PDF.
- AI-generated neutral male model; client-side Canvas 2D texture compositing, two independent garment masks, and original luminance shading preserve seams and create instant preview. Tile scale is illustrative, and colour varies with source lighting/display; not a true 3D fit, calibrated colour or physically simulated drape.
- HTML, CSS, vanilla JavaScript, Canvas 2D, localStorage. ReportLab and JPEG encoding for the supplied PDF; FFmpeg for the screenshot-based walkthrough. Generative AI created the neutral model and assisted label transcription during development; no runtime AI calls. The Automation tab shows a sample-to-studio comparison, and the builder can switch to the AI-generated base model.
- Shared inventory, transactional orders, server-backed uploads, OCR, automated PDF generation, live Shopify/WhatsApp integrations and auth are proposed, not connected. Use object storage + PostgreSQL (unique fabric code, collection relationship, approvals, original/crop versions), FastAPI, n8n, secure webhooks, OCR with human validation and deterministic crop review. Inbound WhatsApp: article code -> lookup availability -> draft order -> approve/write -> notify. Reconcile inventory against primary source. Shopify publish approved assets and metadata by idempotent upsert. Use official messaging permissions, template and consent rules.

## Monthly running-cost planning assumptions (not provider quotes)
Static prototype: Rs 0 incremental if existing/free hosting is available. No per-preview model calls. Production low-volume planning: hosting/storage/database Rs 1,000–4,000/month; OCR/AI Rs 500–3,000/month depending on usage. WhatsApp messaging costs and premium SaaS subscriptions separate. Estimated combined infrastructure/AI budget Rs 1,500–7,000/month before messaging, taxes and maintenance. Obtain quotes after volume/region/requirements are known.

## QA
Prototype includes seeded library, code search, add form, independent jacket and trouser changes and automation page. No real ERP connection or calibrated color measurement. The 40-second demo walkthrough was created from screenshots of actual website interactions; it is not continuous screen capture and predates the 360-degree feature.

## Multi-angle and 360° preview
The suit builder offers four key AI studio photographs and a draggable 360° studio spin using eight separately generated viewing angles. The real jacket and trouser swatch crops are applied across all views, and selections remain synchronized. The front, right, back, left buttons jump to the cardinal views; drag or advance the slider in 45° steps to see the four intermediate angles. This is a photo-based turntable prototype, not a continuous 3D mesh, calibrated fit or physical cloth simulation. The experimental procedural 3D renderer remains in source code but is not exposed in the customer-facing interface because the photo-based preview is more realistic. No runtime AI generation calls are required.
