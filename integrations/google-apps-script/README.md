# SEXTACY Drop //02 — Google Sheets backend

The website collects contact and product selection only. No online payment is taken.
Do not enable the cart on the public site before a successful end-to-end test.

1. Make a **new private Google spreadsheet**, titled SEXTACY — PREORDER DROP 02.
2. Open **Extensions → Apps Script**, replace the default Code.gs with the full file in this directory, and save.
3. Select `setupDrop02` in the function menu and click Run. Approve access as the sheet owner. It creates **Ordini** and **Riepilogo**; it does not overwrite existing rows. The sheet must remain private.
4. Deploy → New deployment → Web app. Execute as **Me**, access **Anyone** (not just signed-in users). Copy the public URL ending in `/exec`. This opens only the order-ingestion web app, not the private spreadsheet.
5. Put that URL into `src/lib/preorder.ts` at PREORDER_ENDPOINT (public, not a credential).
6. Test from the published client before opening preorders. Verify that a fictional test order really appears in Ordini and Riepilogo, that the displayed code/total match the row, and that repeating the same request ID does not duplicate it. Mark the test order Annullato so supplier totals exclude it.
7. For updates to the Apps Script, edit the existing deployment and select a new version. Keep the same /exec URL. Keep prices and sizes synchronized in `src/data/products.ts` and Code.gs.

Ordini has one row per preorder, a unique code, time, first/last name, email, phone, optional Instagram, product/size/quantity summary, server-calculated total and a status dropdown. Technical columns store retry references, payload hash and quantities, and remain hidden in the sheet view. Riepilogo adds quantities for all non-cancelled orders.

The browser receives a real acknowledgement when the sheet has saved the request. If that reply cannot be verified (including CORS or network errors), it preserves the same request ID and offers a retry or top-level confirmation page. The server validates allowed items and size, quantity, contact information and computes prices independently. It prevents duplicate orders on retries. It does not expose a customer list or personal data in the result. A public endpoint can still receive automated spam; monitor unusual volumes and add stronger bot prevention if needed. No card or payment details are requested. Share only the supplier summary totals with suppliers, not the order sheet containing personal data.
