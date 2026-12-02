#!/usr/bin/env python3
"""
Krishna Foams Pvt. Ltd (Rotopacs) — Local Web Server & SQLite Database Backend
Zero external packages required (uses Python 3 standard library + sqlite3).

Run in VS Code terminal:
    python server.py

Website:         http://localhost:8000
Admin Dashboard: http://localhost:8000/admin.html
"""

import csv
import datetime
import io
import json
import os
import re
import sqlite3
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_DIR = os.path.join(BASE_DIR, "database")
DB_PATH = os.path.join(DB_DIR, "rotopacs.db")
SCHEMA_PATH = os.path.join(DB_DIR, "schema.sql")
PORT = int(os.environ.get("PORT", int(os.environ.get("PORT", "8000"))))

SEED_PRODUCTS = [
    ("KF-01", "Foam Sheets", "foam", "images/product-epe-sheet.jpg",
     "Uniform closed-cell sheets in custom thicknesses & colours.",
     "Versatile EPE foam sheets designed for product cushioning, electronics interleaving, surface protection, and custom die-cutting.",
     [["Category", "EPE Foam"], ["Thickness", "1 mm to 12 mm"], ["Density", "20 to 60 kg/m³"], ["Colours", "White, Black, Blue, Pink, Grey & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on size & thickness"]]),
    ("KF-02", "Foam Planks", "foam", "images/product-epe-plank.jpg",
     "Heavy-duty laminated blocks for structural industrial packing.",
     "High-density planks engineered to absorb heavy impacts and vibration for machinery, glassware, ceramics, and precision instruments.",
     [["Category", "EPE Foam"], ["Thickness", "10 mm to 100 mm"], ["Density", "25 to 70 kg/m³"], ["Colours", "White, Black, Grey & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on size & thickness"]]),
    ("KF-03", "Foam Rolls", "foam", "images/product-epe-roll.jpg",
     "Continuous flexible rolls for rapid surface wrapping.",
     "Soft, scratch-free wrapping rolls supplied in continuous lengths for furniture movers, appliances, and high-speed packing benches.",
     [["Category", "EPE Foam"], ["Thickness", "0.5 mm to 10 mm"], ["Density", "18 to 40 kg/m³"], ["Colours", "White, Black, Pink (anti-static) & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on width, thickness & weight"]]),
    ("KF-04", "Foam Rods", "foam", "images/product-epe-rod.jpg",
     "Extruded cylindrical backer rods for joints & padding.",
     "Precision-extruded round foam rods for expansion-joint sealing, packaging cushioning supports, and water-resistant padding.",
     [["Category", "EPE Foam"], ["Diameter", "10 mm to 100 mm"], ["Density", "20 to 45 kg/m³"], ["Colours", "Blue, Yellow, Red, Green, Purple, White"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on diameter & length"]]),
    ("KF-05", "Foam Tubes", "foam", "images/product-epe-tube.jpg",
     "Hollow sleeves for pipes, rails & impact-sensitive shafts.",
     "Pre-formed hollow EPE tubes providing 360° impact cushioning and thermal insulation for pipework, rails, and fragile long parts.",
     [["Category", "EPE Foam"], ["Size", "Wall 3–25 mm (ID 6–100 mm)"], ["Density", "20 to 40 kg/m³"], ["Colours", "Blue, White, Black, Grey & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on diameter, wall & length"]]),
    ("KF-06", "Foam Profiles", "foam", "images/product-epe-profile.jpg",
     "Extruded U, L & custom corner geometries for edges.",
     "Resilient edge guards that grip glass, doors, boards, and metal panels securely to prevent corner and edge damage in transit.",
     [["Category", "EPE Foam"], ["Size", "Wall 8–30 mm (U, L & corner shapes)"], ["Density", "25 to 45 kg/m³"], ["Colours", "Blue, White, Black & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on profile size & length"]]),
    ("KF-07", "Foam Pouches", "foam", "images/product-epe-pouch.jpg",
     "Ready-to-ship scratch-free sleeves for rapid packing.",
     "Slide-in protective sleeves that eliminate cutting and taping for bottles, ceramics, cosmetics, and small electronics.",
     [["Category", "EPE Foam"], ["Thickness", "0.5 mm to 5 mm"], ["Density", "18 to 30 kg/m³"], ["Colours", "White (standard) & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Per piece, based on size & qty"]]),
    ("KF-08", "Air Bubble Roll", "bubble", "images/product-air-bubble.jpg",
     "Air-tight multi-size bubble wrap in warehouse bulk.",
     "Lightweight sealed air-pocket rolls for fragile cushioning and carton void fill, available with optional tear perforation.",
     [["Category", "Air Bubble Film"], ["Size", "Bubbles 6, 10 & 20 mm · 30–100 GSM"], ["Colours", "Transparent & anti-static"], ["Temp Range", "-20°C to +60°C"], ["Pricing", "Based on width, bubble size & weight"]]),
    ("KF-09", "Air Bubble Pouches", "bubble", "images/product-air-bubble.jpg",
     "Pre-cut self-seal bubble pouches for e-commerce.",
     "Fast-fill courier pouches with optional self-adhesive flaps offering all-around drop protection for online retail parcels.",
     [["Category", "Air Bubble Film"], ["Size", "10 mm bubbles · 50–100 GSM"], ["Colours", "Transparent & coloured"], ["Temp Range", "-20°C to +60°C"], ["Pricing", "Per piece, based on size & qty"]]),
    ("KF-10", "Foam Fitments", "fabrication", "images/product-epe-fitment.jpg",
     "Precision-cut carton cavities engineered to your part.",
     "Custom-routed cavity inserts shaped to your sample or drawing so instruments, electronics, and medical devices never shift.",
     [["Category", "EPE Foam"], ["Thickness", "10 mm to 100 mm (laminated)"], ["Density", "25 to 70 kg/m³"], ["Colours", "White, Black, Grey, Blue & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on design, size & qty"]]),
    ("KF-11", "Foam Fabrication", "fabrication", "images/product-epe-fabricated.jpg",
     "End-to-end CNC routing, die-cutting & lamination.",
     "Prototype-to-production custom fabrication turning raw EPE and PU foam into gaskets, tool inserts, acoustic panels, and cases.",
     [["Category", "EPE & PU Foam"], ["Thickness", "1 mm to 100 mm"], ["Density", "18 to 70 kg/m³"], ["Colours", "White, Black, Grey, Pink, Blue & more"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Quoted per design & quantity"]]),
]


def get_conn():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    os.makedirs(DB_DIR, exist_ok=True)
    with get_conn() as conn:
        with open(SCHEMA_PATH, "r", encoding="utf-8") as f:
            conn.executescript(f.read())

        count = conn.execute("SELECT COUNT(*) FROM products").fetchone()[0]
        if count == 0:
            conn.executemany(
                """
                INSERT INTO products (sku, name, category, image_path, short_desc, full_desc, specs_json)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                [(sku, name, cat, img, short, full, json.dumps(specs, ensure_ascii=False))
                 for sku, name, cat, img, short, full, specs in SEED_PRODUCTS],
            )
            conn.commit()


class RotopacsHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def _send_json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self):
        length = int(self.headers.get("Content-Length", "0") or "0")
        if length <= 0:
            return {}
        raw = self.rfile.read(length).decode("utf-8")
        return json.loads(raw)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        qs = parse_qs(parsed.query)

        # Prevent exposing raw SQLite file over HTTP
        if path.startswith("/database/") or path.endswith(".db") or path.endswith(".py"):
            self._send_json({"error": "Forbidden"}, status=403)
            return

        if path == "/api/stats":
            with get_conn() as conn:
                rfq_total = conn.execute("SELECT COUNT(*) FROM rfq_enquiries").fetchone()[0]
                rfq_new = conn.execute("SELECT COUNT(*) FROM rfq_enquiries WHERE status = 'new'").fetchone()[0]
                rfq_quoted = conn.execute("SELECT COUNT(*) FROM rfq_enquiries WHERE status = 'quoted'").fetchone()[0]
                rfq_closed = conn.execute("SELECT COUNT(*) FROM rfq_enquiries WHERE status = 'closed'").fetchone()[0]
                prod_total = conn.execute("SELECT COUNT(*) FROM products").fetchone()[0]
                est_total = conn.execute("SELECT COUNT(*) FROM spec_estimates").fetchone()[0]
            self._send_json({
                "rfq_total": rfq_total,
                "rfq_new": rfq_new,
                "rfq_quoted": rfq_quoted,
                "rfq_closed": rfq_closed,
                "products_total": prod_total,
                "estimates_total": est_total,
            })
            return

        if path == "/api/products":
            with get_conn() as conn:
                rows = conn.execute("SELECT * FROM products ORDER BY id ASC").fetchall()
            items = []
            for r in rows:
                d = dict(r)
                d["specs"] = json.loads(d.pop("specs_json"))
                items.append(d)
            self._send_json({"products": items})
            return

        if path == "/api/rfq":
            status_filter = (qs.get("status", [""])[0] or "").strip().lower()
            search = (qs.get("q", [""])[0] or "").strip().lower()
            sql = "SELECT * FROM rfq_enquiries WHERE 1=1"
            params = []
            if status_filter in ("new", "quoted", "closed"):
                sql += " AND status = ?"
                params.append(status_filter)
            if search:
                sql += " AND (LOWER(ref_code) LIKE ? OR LOWER(full_name) LIKE ? OR LOWER(company) LIKE ? OR LOWER(product) LIKE ? OR LOWER(mobile) LIKE ? OR LOWER(email) LIKE ?)"
                like = f"%{search}%"
                params.extend([like] * 6)
            sql += " ORDER BY id DESC"
            with get_conn() as conn:
                rows = [dict(r) for r in conn.execute(sql, params).fetchall()]
            self._send_json({"enquiries": rows})
            return

        if path == "/api/rfq/export.csv":
            with get_conn() as conn:
                rows = conn.execute("SELECT * FROM rfq_enquiries ORDER BY id DESC").fetchall()
            buf = io.StringIO()
            writer = csv.writer(buf)
            writer.writerow([
                "Ref Code", "Source", "Status", "Full Name", "Company",
                "Mobile", "Email", "Product", "Density Grade",
                "Quantity", "Specifications", "Internal Notes", "Created At"
            ])
            for r in rows:
                writer.writerow([
                    r["ref_code"], r["source"], r["status"], r["full_name"], r["company"],
                    r["mobile"], r["email"], r["product"], r["density_grade"],
                    r["quantity"], r["specifications"], r["internal_notes"], r["created_at"]
                ])
            data = buf.getvalue().encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/csv; charset=utf-8")
            self.send_header("Content-Disposition", 'attachment; filename="rotopacs-rfq-enquiries.csv"')
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        if path == "/api/estimates":
            with get_conn() as conn:
                rows = [dict(r) for r in conn.execute("SELECT * FROM spec_estimates ORDER BY id DESC LIMIT 100").fetchall()]
            self._send_json({"estimates": rows})
            return

        super().do_GET()

    def do_POST(self):
        path = urlparse(self.path).path

        if path == "/api/rfq":
            try:
                data = self._read_json()
            except Exception:
                self._send_json({"error": "Invalid JSON body"}, status=400)
                return

            full_name = (data.get("fullName") or data.get("full_name") or "").strip()
            product = (data.get("product") or "").strip()
            quantity = (data.get("quantity") or "").strip()
            source = (data.get("source") or "contact_form").strip()
            if source not in ("contact_form", "product_instant"):
                source = "contact_form"

            if not full_name or not product or not quantity:
                self._send_json({"error": "fullName, product, and quantity are required"}, status=400)
                return

            company = (data.get("company") or "").strip()
            mobile = (data.get("mobile") or "").strip()
            email = (data.get("email") or "").strip()
            grade = (data.get("grade") or data.get("density_grade") or "").strip()
            specs = (data.get("message") or data.get("specifications") or "").strip()

            year = datetime.datetime.now().year
            with get_conn() as conn:
                cur = conn.execute(
                    """
                    INSERT INTO rfq_enquiries
                      (ref_code, source, full_name, company, mobile, email, product, density_grade, quantity, specifications)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    ("PENDING", source, full_name, company, mobile, email, product, grade, quantity, specs),
                )
                row_id = cur.lastrowid
                ref_code = f"RFQ-{year}-{row_id:04d}"
                conn.execute("UPDATE rfq_enquiries SET ref_code = ? WHERE id = ?", (ref_code, row_id))
                conn.commit()

            self._send_json({"ok": True, "id": row_id, "ref_code": ref_code}, status=201)
            return

        if path == "/api/estimates":
            try:
                data = self._read_json()
                length_mm = float(data.get("length_mm", 0))
                width_mm = float(data.get("width_mm", 0))
                thickness_mm = float(data.get("thickness_mm", 0))
                density = float(data.get("density_kg_m3", 0))
                quantity = int(data.get("quantity", 1))
                unit_wt = float(data.get("unit_weight_kg", 0))
                total_wt = float(data.get("total_weight_kg", 0))
                tier = str(data.get("density_tier", "")).strip() or "Medium"
            except Exception:
                self._send_json({"error": "Invalid estimate payload"}, status=400)
                return

            with get_conn() as conn:
                cur = conn.execute(
                    """
                    INSERT INTO spec_estimates
                      (length_mm, width_mm, thickness_mm, density_kg_m3, quantity, unit_weight_kg, total_weight_kg, density_tier)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (length_mm, width_mm, thickness_mm, density, quantity, unit_wt, total_wt, tier),
                )
                conn.commit()
                est_id = cur.lastrowid

            self._send_json({"ok": True, "id": est_id}, status=201)
            return

        self._send_json({"error": "Endpoint not found"}, status=404)

    def do_PATCH(self):
        path = urlparse(self.path).path

        m_rfq = re.fullmatch(r"/api/rfq/(\d+)", path)
        if m_rfq:
            row_id = int(m_rfq.group(1))
            try:
                data = self._read_json()
            except Exception:
                self._send_json({"error": "Invalid JSON body"}, status=400)
                return

            updates, params = [], []
            if "status" in data:
                if data["status"] not in ("new", "quoted", "closed"):
                    self._send_json({"error": "Invalid status"}, status=400)
                    return
                updates.append("status = ?")
                params.append(data["status"])
            if "internal_notes" in data:
                updates.append("internal_notes = ?")
                params.append(str(data["internal_notes"]).strip())

            if not updates:
                self._send_json({"error": "No fields to update"}, status=400)
                return

            params.append(row_id)
            with get_conn() as conn:
                cur = conn.execute(f"UPDATE rfq_enquiries SET {', '.join(updates)} WHERE id = ?", params)
                conn.commit()
                if cur.rowcount == 0:
                    self._send_json({"error": "Enquiry not found"}, status=404)
                    return
            self._send_json({"ok": True})
            return

        m_prod = re.fullmatch(r"/api/products/(\d+)", path)
        if m_prod:
            prod_id = int(m_prod.group(1))
            try:
                data = self._read_json()
            except Exception:
                self._send_json({"error": "Invalid JSON body"}, status=400)
                return
            in_stock = 1 if data.get("in_stock") else 0
            with get_conn() as conn:
                cur = conn.execute("UPDATE products SET in_stock = ? WHERE id = ?", (in_stock, prod_id))
                conn.commit()
                if cur.rowcount == 0:
                    self._send_json({"error": "Product not found"}, status=404)
                    return
            self._send_json({"ok": True, "in_stock": in_stock})
            return

        self._send_json({"error": "Endpoint not found"}, status=404)

    def do_DELETE(self):
        path = urlparse(self.path).path
        m_rfq = re.fullmatch(r"/api/rfq/(\d+)", path)
        if m_rfq:
            row_id = int(m_rfq.group(1))
            with get_conn() as conn:
                cur = conn.execute("DELETE FROM rfq_enquiries WHERE id = ?", (row_id,))
                conn.commit()
                if cur.rowcount == 0:
                    self._send_json({"error": "Enquiry not found"}, status=404)
                    return
            self._send_json({"ok": True})
            return

        self._send_json({"error": "Endpoint not found"}, status=404)


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer(("127.0.0.1", PORT), RotopacsHandler)
    print("============================================================")
    print(" Krishna Foams Pvt. Ltd (Rotopacs) — Server & SQLite DB")
    print(f" Database : {DB_PATH}")
    print(f" Website  : http://localhost:{PORT}")
    print(f" Admin DB : http://localhost:{PORT}/admin.html")
    print(" Press Ctrl+C to stop.")
    print("============================================================")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        server.server_close()
