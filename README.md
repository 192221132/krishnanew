# Krishna Foams Pvt. Ltd (Rotopacs) — Website & SQLite Database

Complete VS Code project with a **SQLite database** (`database/rotopacs.db`), zero-dependency **Python REST API server** (`server.py`), and an **Admin RFQ Dashboard** (`admin.html`).

## Project Structure

```text
krishna-foams-website/
├── server.py               # Local web server + SQLite REST API (no pip/npm install needed)
├── index.html              # Main customer website
├── admin.html              # Admin dashboard to manage RFQ enquiries, products & CSV export
├── css/
│   └── styles.css          # Styles & animations
├── js/
│   └── app.js              # Catalog, Weight Specifier, RFQ form (wired to SQLite API)
├── database/
│   ├── schema.sql          # SQL schema (products, rfq_enquiries, spec_estimates)
│   └── rotopacs.db         # Auto-created SQLite database file (seeded with 11 products)
└── images/                 # Factory, product, and Ambattur location map images
```

## How to Run in VS Code

1. Unzip the folder and open `krishna-foams-website` in **VS Code** (`File → Open Folder`).
2. Open the VS Code Terminal (`Ctrl + ~`) and run:
   ```bash
   python server.py
   ```
3. Open your browser:
   - **Customer Website:** `http://localhost:8000`
   - **Admin Database Dashboard:** `http://localhost:8000/admin.html`

## Database Tables (`database/schema.sql`)

- **`products`** — All 11 Rotopacs product lines (SKU, category, specs, stock status).
- **`rfq_enquiries`** — Every Contact RFQ and Product Detail instant quote with auto-generated reference codes (`RFQ-YYYY-0001`), status tracking (`new`, `quoted`, `closed`), and CSV export.
- **`spec_estimates`** — Logs from the EPE Sheet & Plank Weight Specifier calculator.
