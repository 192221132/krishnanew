-- ============================================================================
-- Krishna Foams Pvt. Ltd (Rotopacs) — SQLite Database Schema
-- Tables: products, rfq_enquiries, spec_estimates
-- ============================================================================

PRAGMA foreign_keys = ON;

-- 1. Product Catalog (11 Direct-Extruded Packaging Lines)
CREATE TABLE IF NOT EXISTS products (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    sku           TEXT    NOT NULL UNIQUE,
    name          TEXT    NOT NULL,
    category      TEXT    NOT NULL CHECK (category IN ('foam', 'bubble', 'fabrication')),
    image_path    TEXT    NOT NULL,
    short_desc    TEXT    NOT NULL,
    full_desc     TEXT    NOT NULL,
    specs_json    TEXT    NOT NULL,
    in_stock      INTEGER NOT NULL DEFAULT 1,
    created_at    TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))
);

-- 2. Customer B2B RFQ & Instant Product Enquiries
CREATE TABLE IF NOT EXISTS rfq_enquiries (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    ref_code        TEXT    NOT NULL UNIQUE,
    source          TEXT    NOT NULL DEFAULT 'contact_form' CHECK (source IN ('contact_form', 'product_instant')),
    full_name       TEXT    NOT NULL,
    company         TEXT    DEFAULT '',
    mobile          TEXT    DEFAULT '',
    email           TEXT    DEFAULT '',
    product         TEXT    NOT NULL,
    density_grade   TEXT    DEFAULT '',
    quantity        TEXT    NOT NULL,
    specifications  TEXT    DEFAULT '',
    status          TEXT    NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'quoted', 'closed')),
    internal_notes  TEXT    DEFAULT '',
    created_at      TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))
);

-- 3. EPE Sheet & Plank Weight Specifier Logs
CREATE TABLE IF NOT EXISTS spec_estimates (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    length_mm       REAL    NOT NULL,
    width_mm        REAL    NOT NULL,
    thickness_mm    REAL    NOT NULL,
    density_kg_m3   REAL    NOT NULL,
    quantity        INTEGER NOT NULL,
    unit_weight_kg  REAL    NOT NULL,
    total_weight_kg REAL    NOT NULL,
    density_tier    TEXT    NOT NULL,
    created_at      TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))
);

CREATE INDEX IF NOT EXISTS idx_rfq_status ON rfq_enquiries(status);
CREATE INDEX IF NOT EXISTS idx_rfq_created ON rfq_enquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_products_cat ON products(category);
