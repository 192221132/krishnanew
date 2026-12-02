(function () {
  const U_SHEET = "images/product-epe-sheet.jpg";
  const U_PLANK = "images/product-epe-plank.jpg";
  const U_ROLL = "images/product-epe-roll.jpg";
  const U_ROD = "images/product-epe-rod.jpg";
  const U_TUBE = "images/product-epe-tube.jpg";
  const U_PROFILE = "images/product-epe-profile.jpg";
  const U_POUCH = "images/product-epe-pouch.jpg";
  const U_FITMENT = "images/product-epe-fitment.jpg";
  const U_FAB = "images/product-epe-fabricated.jpg";
  const FB_BUBBLE = "images/product-air-bubble.jpg";

  const PRODUCTS = [
    { name: "Foam Sheets", cat: "foam", img: U_SHEET, short: "Uniform closed-cell sheets in custom thicknesses & colours.", rows: [["Category", "EPE Foam"], ["Thickness", "1 mm to 12 mm"], ["Density", "20 to 60 kg/m³"], ["Colours", "White, Black, Blue, Pink, Grey & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on size & thickness"]], desc: "Versatile EPE foam sheets designed for product cushioning, electronics interleaving, surface protection, and custom die-cutting." },
    { name: "Foam Planks", cat: "foam", img: U_PLANK, short: "Heavy-duty laminated blocks for structural industrial packing.", rows: [["Category", "EPE Foam"], ["Thickness", "10 mm to 100 mm"], ["Density", "25 to 70 kg/m³"], ["Colours", "White, Black, Grey & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on size & thickness"]], desc: "High-density planks engineered to absorb heavy impacts and vibration for machinery, glassware, ceramics, and precision instruments." },
    { name: "Foam Rolls", cat: "foam", img: U_ROLL, short: "Continuous flexible rolls for rapid surface wrapping.", rows: [["Category", "EPE Foam"], ["Thickness", "0.5 mm to 10 mm"], ["Density", "18 to 40 kg/m³"], ["Colours", "White, Black, Pink (anti-static) & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on width, thickness & weight"]], desc: "Soft, scratch-free wrapping rolls supplied in continuous lengths for furniture movers, appliances, and high-speed packing benches." },
    { name: "Foam Rods", cat: "foam", img: U_ROD, short: "Extruded cylindrical backer rods for joints & padding.", rows: [["Category", "EPE Foam"], ["Diameter", "10 mm to 100 mm"], ["Density", "20 to 45 kg/m³"], ["Colours", "Blue, Yellow, Red, Green, Purple, White"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on diameter & length"]], desc: "Precision-extruded round foam rods for expansion-joint sealing, packaging cushioning supports, and water-resistant padding." },
    { name: "Foam Tubes", cat: "foam", img: U_TUBE, short: "Hollow sleeves for pipes, rails & impact-sensitive shafts.", rows: [["Category", "EPE Foam"], ["Size", "Wall 3–25 mm (ID 6–100 mm)"], ["Density", "20 to 40 kg/m³"], ["Colours", "Blue, White, Black, Grey & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on diameter, wall & length"]], desc: "Pre-formed hollow EPE tubes providing 360° impact cushioning and thermal insulation for pipework, rails, and fragile long parts." },
    { name: "Foam Profiles", cat: "foam", img: U_PROFILE, short: "Extruded U, L & custom corner geometries for edges.", rows: [["Category", "EPE Foam"], ["Size", "Wall 8–30 mm (U, L & corner shapes)"], ["Density", "25 to 45 kg/m³"], ["Colours", "Blue, White, Black & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on profile size & length"]], desc: "Resilient edge guards that grip glass, doors, boards, and metal panels securely to prevent corner and edge damage in transit." },
    { name: "Foam Pouches", cat: "foam", img: U_POUCH, short: "Ready-to-ship scratch-free sleeves for rapid packing.", rows: [["Category", "EPE Foam"], ["Thickness", "0.5 mm to 5 mm"], ["Density", "18 to 30 kg/m³"], ["Colours", "White (standard) & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Per piece, based on size & qty"]], desc: "Slide-in protective sleeves that eliminate cutting and taping for bottles, ceramics, cosmetics, and small electronics." },
    { name: "Air Bubble Roll", cat: "bubble", img: FB_BUBBLE, short: "Air-tight multi-size bubble wrap in warehouse bulk.", rows: [["Category", "Air Bubble Film"], ["Size", "Bubbles 6, 10 & 20 mm · 30–100 GSM"], ["Colours", "Transparent & anti-static"], ["Temp Range", "-20°C to +60°C"], ["Pricing", "Based on width, bubble size & weight"]], desc: "Lightweight sealed air-pocket rolls for fragile cushioning and carton void fill, available with optional tear perforation." },
    { name: "Air Bubble Pouches", cat: "bubble", img: FB_BUBBLE, short: "Pre-cut self-seal bubble pouches for e-commerce.", rows: [["Category", "Air Bubble Film"], ["Size", "10 mm bubbles · 50–100 GSM"], ["Colours", "Transparent & coloured"], ["Temp Range", "-20°C to +60°C"], ["Pricing", "Per piece, based on size & qty"]], desc: "Fast-fill courier pouches with optional self-adhesive flaps offering all-around drop protection for online retail parcels." },
    { name: "Foam Fitments", cat: "fabrication", img: U_FITMENT, short: "Precision-cut carton cavities engineered to your part.", rows: [["Category", "EPE Foam"], ["Thickness", "10 mm to 100 mm (laminated)"], ["Density", "25 to 70 kg/m³"], ["Colours", "White, Black, Grey, Blue & custom"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Based on design, size & qty"]], desc: "Custom-routed cavity inserts shaped to your sample or drawing so instruments, electronics, and medical devices never shift." },
    { name: "Foam Fabrication", cat: "fabrication", img: U_FAB, short: "End-to-end CNC routing, die-cutting & lamination.", rows: [["Category", "EPE & PU Foam"], ["Thickness", "1 mm to 100 mm"], ["Density", "18 to 70 kg/m³"], ["Colours", "White, Black, Grey, Pink, Blue & more"], ["Temp Range", "-40°C to +70°C"], ["Pricing", "Quoted per design & quantity"]], desc: "Prototype-to-production custom fabrication turning raw EPE and PU foam into gaskets, tool inserts, acoustic panels, and cases." }
  ];

  const PLANT_PHOTOS = [
    {
      sku: "PLANT-01 · EXTRUSION",
      name: "Continuous EPE Foam Extrusion Line",
      short: "Virgin polyethylene extruded in-house on our Ambattur plant floor into uniform closed-cell EPE foam.",
      img: "images/plant-extrusion.jpg",
      relatedProduct: 0
    },
    {
      sku: "PLANT-02 · AIR BUBBLE",
      name: "Air Bubble Film Winding & Slitting",
      short: "Industrial bubble wrap winding unit producing 30–100 GSM air-tight rolls in custom widths.",
      img: "images/plant-bubble-winding.jpg",
      relatedProduct: 7
    },
    {
      sku: "PLANT-03 · WAREHOUSE",
      name: "Bulk EPE Roll Dispatch Inventory",
      short: "High-volume stacks of finished white EPE rolls ready for same-day Chennai and pan-India B2B dispatch.",
      img: "images/plant-warehouse-rolls.jpg",
      relatedProduct: 2
    }
  ];

  const SECTORS = [
    {
      eyebrow: "SECTOR 01 · ANTI-STATIC & CNC",
      title: "Electronics & Precision Instruments",
      desc: "Custom-routed anti-static pink and charcoal EPE inserts keep PCBs, sensors, and diagnostic instruments immobilized against electrostatic discharge and transit shock.",
      density: "25 – 70 kg/m³",
      geo: "CNC Cavity & Anti-Static Inserts",
      recs: [9, 10, 0, 2]
    },
    {
      eyebrow: "SECTOR 02 · HEAVY LOAD-BEARING",
      title: "Heavy Machinery & Industrial Parts",
      desc: "Thermally laminated structural planks from 10 mm to 100 mm absorb high-energy vibration and carry heavy metallic assemblies, motors, and cast components safely.",
      density: "30 – 70 kg/m³",
      geo: "10–100 mm Laminated Planks",
      recs: [1, 9, 4, 10]
    },
    {
      eyebrow: "SECTOR 03 · EDGE & SURFACE PROTECTION",
      title: "Glass, Panels & Furniture Edges",
      desc: "Resilient U-channel and L-profile edge guards (8–30 mm wall) paired with soft scratch-free rolls protect toughened glass, polished laminates, and architectural panels.",
      density: "18 – 45 kg/m³",
      geo: "U & L Profiles · 8–30 mm Wall",
      recs: [5, 2, 3, 4]
    },
    {
      eyebrow: "SECTOR 04 · HIGH-SPEED FULFILLMENT",
      title: "E-Commerce & Courier Logistics",
      desc: "Slide-in 0.5–5 mm EPE sleeves and pre-cut self-seal air bubble pouches eliminate manual cutting and speed up fragile dispatch lines for D2C and warehouse teams.",
      density: "18 – 30 kg/m³ · 50–100 GSM",
      geo: "Ready Pouches & Bubble Wrap",
      recs: [6, 7, 8, 2]
    }
  ];

  const GRADES = {
    foam: {
      title: "Select Density Grade & Feel",
      options: [
        { key: "soft", name: "Soft", sub: "18 – 22 kg/m³", label: "Soft (18–22 kg/m³)", html: "<strong>Soft Grade (18–22 kg/m³):</strong> Supple, lightweight surface cushioning ideal for polished furniture, cosmetics, painted enclosures, and scratch-free interleaving (1–50 mm)." },
        { key: "medium", name: "Medium", sub: "23 – 28 kg/m³", label: "Medium (23–28 kg/m³)", html: "<strong>Popular Medium (23–28 kg/m³):</strong> Balanced cushioning and resilience for electronics, appliances, glassware, and general industrial cartons (2–80 mm)." },
        { key: "firm", name: "Firm", sub: "30 – 70 kg/m³", label: "Firm / Structural (30–70 kg/m³)", html: "<strong>High Structural (30–70 kg/m³):</strong> Heavy load-bearing laminated planks and precision CNC cavities engineered for machinery, optical instruments, and glass assemblies (5–100 mm)." }
      ]
    },
    bubble: {
      title: "Select Air Bubble GSM Grade",
      options: [
        { key: "soft", name: "Light", sub: "30 – 50 GSM", label: "Light Bubble Film (30–50 GSM)", html: "<strong>Light Film (30–50 GSM):</strong> Featherweight surface wrap and carton void fill for lightweight e-commerce parcels and everyday dispatch." },
        { key: "medium", name: "Standard", sub: "60 – 80 GSM", label: "Standard Bubble Film (60–80 GSM)", html: "<strong>Standard Film (60–80 GSM):</strong> All-round courier drop protection with resilient 10 mm air pockets for ceramics, glassware, and electronics." },
        { key: "firm", name: "Heavy", sub: "80 – 100 GSM", label: "Heavy-Duty Bubble Film (80–100 GSM)", html: "<strong>Heavy-Duty Film (80–100 GSM):</strong> High-burst-strength multi-layer bubble wrap built for heavy appliances, sharp-edged hardware, and long-haul transit." }
      ]
    }
  };

  function getActiveGradeObj() {
    const p = PRODUCTS[currentProductIdx];
    const group = p && p.cat === "bubble" ? GRADES.bubble : GRADES.foam;
    return group.options.find(o => o.key === currentGrade) || group.options[1];
  }

  // State
  let currentView = "home";
  let activeFilter = "all";
  let activeGalleryFilter = "all";
  let currentProductIdx = 0;
  let currentGrade = "medium";
  let lightboxIdx = 0;
  let statsAnimated = false;
  const tray = new Set();

  // Safe localStorage load/save
  function loadTray() {
    try {
      const raw = localStorage.getItem("rotopacs_rfq_tray_v2");
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          arr.forEach(i => { if (Number.isInteger(i) && i >= 0 && i < PRODUCTS.length) tray.add(i); });
        }
      }
    } catch (e) {}
  }
  function saveTray() {
    try {
      localStorage.setItem("rotopacs_rfq_tray_v2", JSON.stringify(Array.from(tray)));
    } catch (e) {}
  }

  // SQLite Backend API helpers (gracefully ignored if opened as static file)
  async function saveRfqToDb(payload) {
    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      return null;
    }
  }

  function logEstimateToDb(payload) {
    try {
      fetch("/api/estimates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).catch(() => {});
    } catch (e) {}
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toastEl");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // Image fallback handler
  function bindFallbacks(root) {
    (root || document).querySelectorAll("img[data-fallback]").forEach(img => {
      img.addEventListener("error", () => {
        const fb = img.getAttribute("data-fallback");
        if (fb && img.src !== fb) {
          img.removeAttribute("data-fallback");
          img.src = fb;
        }
      });
    });
  }

  // View Navigation
  function navigateTo(viewName, options) {
    const opts = options || {};
    currentView = viewName;
    document.querySelectorAll(".page-view").forEach(sec => {
      sec.classList.remove("active", "visible");
    });
    const target = document.getElementById("view-" + viewName);
    if (target) {
      target.classList.add("active");
      requestAnimationFrame(() => target.classList.add("visible"));
    }

    // Update nav active states
    const navKey = viewName === "detail" ? "products" : viewName;
    document.querySelectorAll("[data-nav]").forEach(btn => {
      if (btn.classList.contains("nav-btn")) {
        btn.classList.toggle("active", btn.dataset.nav === navKey);
      }
    });

    // Close mobile drawer
    document.getElementById("mobileDrawer").classList.remove("open");

    // Pre-fill contact form if passed
    if (viewName === "contact") {
      if (opts.product) {
        const sel = document.getElementById("fProduct");
        if (sel) sel.value = opts.product;
      }
      if (opts.grade) {
        const gsel = document.getElementById("fGrade");
        if (gsel) gsel.value = opts.grade;
      }
      if (opts.message) {
        const msgEl = document.getElementById("fMessage");
        if (msgEl) msgEl.value = opts.message;
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    updateNavSlider();
    setTimeout(() => initRevealObserver(), 60);
  }

  // Hero Specimen Switcher (with smooth cross-fade)
  let heroSpecIdx = 1;
  function renderHeroSpecimen(idx, animate) {
    heroSpecIdx = idx;
    const p = PRODUCTS[idx];
    const stage = document.getElementById("specStage");
    const applySpec = () => {
      const img = document.getElementById("specImg");
      if (p.fallback) img.setAttribute("data-fallback", p.fallback);
      else img.removeAttribute("data-fallback");
      img.src = p.img;
      img.alt = p.name;
      bindFallbacks(img.parentElement);

      document.getElementById("specSku").textContent = `SPECIMEN KF-${String(idx + 1).padStart(2, "0")} · ${p.rows[0][1].toUpperCase()}`;
      const tempRow = p.rows.find(r => r[0] === "Temp Range");
      document.getElementById("specTemp").textContent = tempRow ? tempRow[1].toUpperCase() : "-40°C TO +70°C";
      document.getElementById("specBadge").textContent = `${p.rows[2][1]} · ${p.rows[1][1]}`;
      document.getElementById("specTitle").textContent = p.name;
      document.getElementById("specShort").textContent = p.short;
      if (stage) stage.classList.remove("swapping");
    };
    document.querySelectorAll(".specimen-tab").forEach(t => {
      t.classList.toggle("active", parseInt(t.dataset.specIdx, 10) === idx);
    });
    if (animate && stage) {
      stage.classList.add("swapping");
      setTimeout(applySpec, 140);
    } else {
      applySpec();
    }
  }

  // Sector Matrix (with smooth cross-fade)
  let activeSectorIdx = 0;
  function renderSector(idx, animate) {
    activeSectorIdx = idx;
    const s = SECTORS[idx];
    const panel = document.getElementById("sectorPanel");
    const applySec = () => {
      document.getElementById("secEyebrow").textContent = s.eyebrow;
      document.getElementById("secTitle").textContent = s.title;
      document.getElementById("secDesc").textContent = s.desc;
      document.getElementById("secDensity").textContent = s.density;
      document.getElementById("secGeo").textContent = s.geo;
      document.getElementById("secRecs").innerHTML = s.recs.map(pi =>
        `<button type="button" class="rec-pill" data-open-product="${pi}">KF-${String(pi + 1).padStart(2, "0")} ${PRODUCTS[pi].name}</button>`
      ).join("");
      if (panel) panel.classList.remove("swapping");
    };
    document.querySelectorAll(".sector-btn").forEach(b => {
      b.classList.toggle("active", parseInt(b.dataset.sector, 10) === idx);
    });
    if (animate && panel) {
      panel.classList.add("swapping");
      setTimeout(applySec, 130);
    } else {
      applySec();
    }
  }

  // EPE Weight & Density Specifier
  function updateCalculator() {
    const t = Math.max(1, Number(document.getElementById("calcThick").value) || 1);
    const d = Math.max(18, Number(document.getElementById("calcDens").value) || 18);
    const l = Math.max(10, Number(document.getElementById("calcLen").value) || 100);
    const w = Math.max(10, Number(document.getElementById("calcWid").value) || 100);
    const q = Math.max(1, Number(document.getElementById("calcQty").value) || 1);

    document.getElementById("calcThickVal").textContent = `${t} mm`;
    document.getElementById("calcDensVal").textContent = `${d} kg/m³`;

    const volM3 = (l / 1000) * (w / 1000) * (t / 1000);
    const unitWt = volM3 * d;
    const totalWt = unitWt * q;

    ["outVol", "outUnitWt", "outTotalWt"].forEach((id, i) => {
      const el = document.getElementById(id);
      const vals = [`${volM3.toFixed(4)} m³`, `${unitWt.toFixed(2)} kg`, `${totalWt.toFixed(2)} kg`];
      el.textContent = vals[i];
      el.classList.remove("tick");
      void el.offsetWidth;
      el.classList.add("tick");
    });

    let tierText = "Popular Medium Tier (23–28 kg/m³)";
    if (d <= 22) tierText = "Low / Soft Tier (18–22 kg/m³)";
    else if (d >= 30) tierText = "High Structural Tier (30–70 kg/m³)";
    document.getElementById("outTier").textContent = tierText;
  }

  // Products Catalog Render
  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    const empty = document.getElementById("catalogEmpty");
    const q = (document.getElementById("catalogSearch").value || "").toLowerCase().trim();

    const cards = PRODUCTS.map((p, idx) => {
      const hay = (p.name + " " + p.short + " " + p.desc + " " + p.cat + " " + p.rows.map(r => r[1]).join(" ")).toLowerCase();
      if ((activeFilter !== "all" && p.cat !== activeFilter) || (q && !hay.includes(q))) return "";
      const inTray = tray.has(idx);
      const fb = p.fallback ? `data-fallback="${p.fallback}" referrerpolicy="no-referrer"` : "";
      const catLabel = p.cat === "foam" ? "EPE Foam" : p.cat === "bubble" ? "Air Bubble" : "Fabrication";
      return `
        <article class="product-card">
          <div class="product-media" data-open-product="${idx}">
            <img src="${p.img}" ${fb} alt="${p.name}">
            <span class="sku-tag">KF-${String(idx + 1).padStart(2, "0")}</span>
            <span class="cat-tag">${catLabel}</span>
          </div>
          <div class="product-body">
            <h3 data-open-product="${idx}">${p.name}</h3>
            <p class="product-short">${p.short}</p>
            <div class="spec-chips">
              <span class="spec-chip">${p.rows[1][1]}</span>
              <span class="spec-chip">${p.rows[2][1]}</span>
            </div>
            <div class="product-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-product="${idx}">Inspect Detail →</button>
              <button type="button" class="btn ${inTray ? "btn-copper" : "btn-outline"} btn-sm" data-toggle-tray="${idx}">${inTray ? "✓ In Tray" : "+ RFQ"}</button>
            </div>
          </div>
        </article>
      `;
    }).filter(Boolean);

    grid.innerHTML = cards.join("");
    empty.style.display = cards.length === 0 ? "block" : "none";
    bindFallbacks(grid);
    if (currentView === "products") initRevealObserver();
  }

  // Dedicated Product Detail View
  function openProductDetail(idx) {
    currentProductIdx = idx;
    const p = PRODUCTS[idx];
    const sku = `KF-${String(idx + 1).padStart(2, "0")}`;

    document.getElementById("detailBreadcrumbSku").textContent = `SKU ${sku} · ${p.rows[0][1].toUpperCase()}`;
    document.getElementById("detailEyebrow").textContent = `${sku} · DIRECT EXTRUSION`;
    document.getElementById("detailName").textContent = p.name;
    document.getElementById("detailDesc").textContent = p.desc;

    const img = document.getElementById("detailImg");
    if (p.fallback) img.setAttribute("data-fallback", p.fallback);
    else img.removeAttribute("data-fallback");
    img.src = p.img;
    img.alt = p.name;
    bindFallbacks(img.parentElement);

    document.getElementById("detailCatMeta").textContent = `CATEGORY: ${p.rows[0][1].toUpperCase()}`;
    const tempRow = p.rows.find(r => r[0] === "Temp Range");
    document.getElementById("detailTempMeta").textContent = `TEMP: ${tempRow ? tempRow[1].toUpperCase() : "-40°C TO +70°C"}`;

    document.getElementById("detailSpecRows").innerHTML = p.rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("");
    updateDetailTrayBtn();
    setDensityGrade(currentGrade);

    const miniReady = document.getElementById("miniWaReady");
    if (miniReady) { miniReady.classList.remove("show"); miniReady.innerHTML = ""; }
    renderRelatedProducts(idx);
    navigateTo("detail");
  }

  function renderRelatedProducts(idx) {
    const p = PRODUCTS[idx];
    const sameCat = PRODUCTS.map((item, i) => i).filter(i => i !== idx && PRODUCTS[i].cat === p.cat);
    const otherCat = PRODUCTS.map((item, i) => i).filter(i => i !== idx && PRODUCTS[i].cat !== p.cat);
    const relIds = sameCat.concat(otherCat).slice(0, 3);
    const relGrid = document.getElementById("relatedGrid");
    relGrid.innerHTML = relIds.map(i => {
      const rp = PRODUCTS[i];
      const fb = rp.fallback ? `data-fallback="${rp.fallback}" referrerpolicy="no-referrer"` : "";
      return `
        <article class="product-card">
          <div class="product-media" data-open-product="${i}">
            <img src="${rp.img}" ${fb} alt="${rp.name}">
            <span class="sku-tag">KF-${String(i + 1).padStart(2, "0")}</span>
          </div>
          <div class="product-body">
            <h3 data-open-product="${i}">${rp.name}</h3>
            <p class="product-short">${rp.short}</p>
            <div class="product-actions">
              <button type="button" class="btn btn-outline btn-sm" data-open-product="${i}">View Product →</button>
              <button type="button" class="btn ${tray.has(i) ? "btn-copper" : "btn-outline"} btn-sm" data-toggle-tray="${i}">${tray.has(i) ? "✓ In Tray" : "+ RFQ"}</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
    bindFallbacks(relGrid);
  }

  function setDensityGrade(gradeKey) {
    currentGrade = gradeKey;
    const p = PRODUCTS[currentProductIdx];
    const group = p && p.cat === "bubble" ? GRADES.bubble : GRADES.foam;
    document.getElementById("gradeLabel").textContent = group.title;
    const pillsWrap = document.getElementById("gradePills");
    pillsWrap.innerHTML = group.options.map(opt => `
      <button type="button" class="grade-pill ${opt.key === gradeKey ? "active" : ""}" data-grade="${opt.key}">
        <strong>${opt.name}</strong>
        <small>${opt.sub}</small>
      </button>
    `).join("");
    const activeOpt = getActiveGradeObj();
    document.getElementById("gradeNote").innerHTML = activeOpt.html;
    document.getElementById("detailInstantSub").textContent = `Pre-filled for ${p.name} · ${activeOpt.label}.`;
  }

  function updateDetailTrayBtn() {
    const btn = document.getElementById("detailTrayBtn");
    if (!btn) return;
    const added = tray.has(currentProductIdx);
    btn.textContent = added ? "✓ Added to RFQ Tray" : "+ Add to RFQ Tray";
    btn.className = `btn ${added ? "btn-primary" : "btn-copper"} btn-sm`;
  }

  // Gallery Lookbook Render
  function renderGallery() {
    const grid = document.getElementById("lookbookGrid");
    const cards = [];

    if (activeGalleryFilter === "all" || activeGalleryFilter === "plant") {
      PLANT_PHOTOS.forEach((ph, pidx) => {
        const wideClass = (pidx === 0) ? "wide" : "";
        cards.push(`
          <div class="lookbook-card ${wideClass}" data-open-plant-lb="${pidx}">
            <img src="${ph.img}" alt="${ph.name}">
            <div class="lookbook-caption">
              <div>
                <small>${ph.sku}</small>
                <strong>${ph.name}</strong>
              </div>
              <span style="font-family:var(--font-mono);font-size:0.75rem;opacity:0.9">Zoom ↗</span>
            </div>
          </div>
        `);
      });
    }

    if (activeGalleryFilter !== "plant") {
      const items = PRODUCTS.map((p, idx) => ({ p, idx })).filter(x => activeGalleryFilter === "all" || x.p.cat === activeGalleryFilter);
      items.forEach((x, order) => {
        const wideClass = (activeGalleryFilter === "all" && order === 4) ? "wide" : "";
        const fb = x.p.fallback ? `data-fallback="${x.p.fallback}" referrerpolicy="no-referrer"` : "";
        cards.push(`
          <div class="lookbook-card ${wideClass}" data-open-lightbox="${x.idx}">
            <img src="${x.p.img}" ${fb} alt="${x.p.name}">
            <div class="lookbook-caption">
              <div>
                <small>KF-${String(x.idx + 1).padStart(2, "0")} · ${x.p.rows[1][1]}</small>
                <strong>${x.p.name}</strong>
              </div>
              <span style="font-family:var(--font-mono);font-size:0.75rem;opacity:0.9">Zoom ↗</span>
            </div>
          </div>
        `);
      });
    }

    grid.innerHTML = cards.join("");
    bindFallbacks(grid);
    if (currentView === "gallery") initRevealObserver();
  }

  // RFQ Tray UI
  function renderTray() {
    const badge = document.getElementById("trayCount");
    badge.textContent = String(tray.size).padStart(2, "0");
    badge.classList.remove("pop");
    void badge.offsetWidth;
    badge.classList.add("pop");
    const body = document.getElementById("trayBody");
    if (tray.size === 0) {
      body.innerHTML = `<div style="text-align:center;padding:40px 16px;color:var(--ink-muted)"><p style="margin:0 0 12px">Your RFQ Tray is empty.</p><p style="font-size:0.84rem;margin:0">Add packaging lines from the Catalog or Product Detail pages to bundle them into one factory enquiry.</p></div>`;
    } else {
      body.innerHTML = Array.from(tray).map(idx => {
        const p = PRODUCTS[idx];
        const fb = p.fallback ? `data-fallback="${p.fallback}" referrerpolicy="no-referrer"` : "";
        return `
          <div class="tray-item">
            <img src="${p.img}" ${fb} alt="${p.name}">
            <div style="flex:1;min-width:0">
              <strong style="display:block;font-size:0.9rem">${p.name}</strong>
              <small style="color:var(--ink-muted);font-size:0.76rem">${p.rows[1][1]}</small>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-toggle-tray="${idx}">Remove</button>
          </div>
        `;
      }).join("");
      bindFallbacks(body);
    }
    renderProducts();
    updateDetailTrayBtn();
    if (currentView === "detail") renderRelatedProducts(currentProductIdx);
    saveTray();
  }

  // Lightbox
  function openLightbox(idx) {
    lightboxIdx = idx;
    const p = PRODUCTS[idx];
    const img = document.getElementById("lbImg");
    if (p.fallback) img.setAttribute("data-fallback", p.fallback);
    else img.removeAttribute("data-fallback");
    img.src = p.img;
    img.alt = p.name;
    bindFallbacks(img.parentElement);

    document.getElementById("lbSku").textContent = `KF-${String(idx + 1).padStart(2, "0")} · ${p.rows[0][1]}`;
    document.getElementById("lbTitle").textContent = p.name;
    document.getElementById("lbShort").textContent = p.short;
    document.getElementById("lbDetailBtn").textContent = "Open Product Page →";
    document.getElementById("lightboxBackdrop").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function openPlantLightbox(pidx) {
    const ph = PLANT_PHOTOS[pidx];
    lightboxIdx = ph.relatedProduct;
    const img = document.getElementById("lbImg");
    img.removeAttribute("data-fallback");
    img.src = ph.img;
    img.alt = ph.name;
    document.getElementById("lbSku").textContent = ph.sku;
    document.getElementById("lbTitle").textContent = ph.name;
    document.getElementById("lbShort").textContent = ph.short;
    document.getElementById("lbDetailBtn").textContent = `View ${PRODUCTS[ph.relatedProduct].name} →`;
    document.getElementById("lightboxBackdrop").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeOverlays() {
    document.getElementById("trayBackdrop").classList.remove("open");
    document.getElementById("lightboxBackdrop").classList.remove("open");
    document.body.style.overflow = "";
  }

  // Clipboard helper with fallback
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast("Copied to clipboard")).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }
  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast("Copied to clipboard"); } catch (e) {}
    document.body.removeChild(ta);
  }

  // Populate product select on Contact Form
  function initProductSelect() {
    const sel = document.getElementById("fProduct");
    sel.innerHTML = PRODUCTS.map((p, i) => `<option value="${p.name}">KF-${String(i + 1).padStart(2, "0")} — ${p.name}</option>`).join("") +
      `<option value="Bundled Multi-Product Order">Bundled Multi-Product Order</option>`;
  }

  // Counting stats animation (restrained, triggers once)
  function initStatsObserver() {
    const band = document.getElementById("statsBand");
    if (!band || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !statsAnimated) {
        statsAnimated = true;
        document.querySelectorAll(".count-num").forEach(el => {
          const target = parseInt(el.dataset.target, 10) || 0;
          let start = null;
          const dur = 900;
          function step(ts) {
            if (!start) start = ts;
            const prog = Math.min((ts - start) / dur, 1);
            el.textContent = String(Math.round(target * (1 - Math.pow(1 - prog, 3))));
            if (prog < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      }
    }, { threshold: 0.3 });
    obs.observe(band);
  }

  // Event Delegation
  document.addEventListener("click", e => {
    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      e.preventDefault();
      navigateTo(navBtn.dataset.nav);
      return;
    }
    const openProd = e.target.closest("[data-open-product]");
    if (openProd) {
      e.preventDefault();
      openProductDetail(parseInt(openProd.dataset.openProduct, 10));
      return;
    }
    const toggleTray = e.target.closest("[data-toggle-tray]");
    if (toggleTray) {
      e.preventDefault();
      const idx = parseInt(toggleTray.dataset.toggleTray, 10);
      if (tray.has(idx)) {
        tray.delete(idx);
        showToast(`Removed ${PRODUCTS[idx].name} from RFQ Tray`);
      } else {
        tray.add(idx);
        showToast(`Added ${PRODUCTS[idx].name} to RFQ Tray`);
      }
      renderTray();
      return;
    }
    const lbBtn = e.target.closest("[data-open-lightbox]");
    if (lbBtn) {
      openLightbox(parseInt(lbBtn.dataset.openLightbox, 10));
      return;
    }
    const plantLbBtn = e.target.closest("[data-open-plant-lb]");
    if (plantLbBtn) {
      openPlantLightbox(parseInt(plantLbBtn.dataset.openPlantLb, 10));
      return;
    }
  });

  // Specific listeners
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("mobileDrawer").classList.toggle("open");
  });

  document.getElementById("specimenTabs").addEventListener("click", e => {
    const t = e.target.closest(".specimen-tab");
    if (t) { specProgress = 0; const bar = document.getElementById('specProgBar'); if (bar) bar.style.width = '0%'; renderHeroSpecimen(parseInt(t.dataset.specIdx, 10), true); }
  });
  document.getElementById("specInspectBtn").addEventListener("click", () => {
    openProductDetail(heroSpecIdx);
  });

  document.getElementById("sectorList").addEventListener("click", e => {
    const btn = e.target.closest(".sector-btn");
    if (btn) renderSector(parseInt(btn.dataset.sector, 10), true);
  });
  document.getElementById("secQuoteBtn").addEventListener("click", () => {
    const s = SECTORS[activeSectorIdx];
    const firstProd = PRODUCTS[s.recs[0]].name;
    navigateTo("contact", {
      product: firstProd,
      message: `Sector Enquiry: ${s.title}\nRecommended Density: ${s.density}\nKey Geometry: ${s.geo}\nRequired Dimensions & Qty: `
    });
  });

  // Calculator listeners
  ["calcThick", "calcDens", "calcLen", "calcWid", "calcQty"].forEach(id => {
    document.getElementById(id).addEventListener("input", updateCalculator);
  });
  document.getElementById("sendCalcToRfqBtn").addEventListener("click", () => {
    const t = document.getElementById("calcThick").value;
    const d = document.getElementById("calcDens").value;
    const l = document.getElementById("calcLen").value;
    const w = document.getElementById("calcWid").value;
    const q = document.getElementById("calcQty").value;
    const totalWt = document.getElementById("outTotalWt").textContent;
    const unitWt = parseFloat(document.getElementById("outUnitWt").textContent) || 0;
    const totalWtNum = parseFloat(totalWt) || 0;
    const tier = document.getElementById("outTier").textContent || "Medium";
    logEstimateToDb({
      length_mm: Number(l), width_mm: Number(w), thickness_mm: Number(t),
      density_kg_m3: Number(d), quantity: Number(q),
      unit_weight_kg: unitWt, total_weight_kg: totalWtNum, density_tier: tier
    });
    const prod = Number(t) >= 15 ? "Foam Planks" : "Foam Sheets";
    navigateTo("contact", {
      product: prod,
      message: `Calculated Spec from EPE Weight Specifier:\n- Dimensions: ${l} mm × ${w} mm × ${t} mm\n- Target Density: ${d} kg/m³\n- Batch Quantity: ${q} pcs (Est. Total Weight: ${totalWt})`
    });
  });

  // Catalog filter & search
  document.getElementById("catalogFilters").addEventListener("click", e => {
    const pill = e.target.closest(".filter-pill");
    if (!pill) return;
    document.querySelectorAll("#catalogFilters .filter-pill").forEach(x => x.classList.remove("active"));
    pill.classList.add("active");
    activeFilter = pill.dataset.filter;
    renderProducts();
  });
  document.getElementById("catalogSearch").addEventListener("input", renderProducts);
  document.getElementById("resetSearchBtn").addEventListener("click", () => {
    document.getElementById("catalogSearch").value = "";
    activeFilter = "all";
    document.querySelectorAll("#catalogFilters .filter-pill").forEach(x => x.classList.toggle("active", x.dataset.filter === "all"));
    renderProducts();
  });

  // Gallery filters
  document.getElementById("galleryFilters").addEventListener("click", e => {
    const pill = e.target.closest(".filter-pill");
    if (!pill) return;
    document.querySelectorAll("#galleryFilters .filter-pill").forEach(x => x.classList.remove("active"));
    pill.classList.add("active");
    activeGalleryFilter = pill.dataset.gfilter;
    renderGallery();
  });

  // Detail page controls
  document.getElementById("gradePills").addEventListener("click", e => {
    const pill = e.target.closest(".grade-pill");
    if (pill) setDensityGrade(pill.dataset.grade);
  });
  document.getElementById("detailTrayBtn").addEventListener("click", () => {
    if (tray.has(currentProductIdx)) {
      tray.delete(currentProductIdx);
      showToast(`Removed ${PRODUCTS[currentProductIdx].name} from RFQ Tray`);
    } else {
      tray.add(currentProductIdx);
      showToast(`Added ${PRODUCTS[currentProductIdx].name} to RFQ Tray`);
    }
    renderTray();
  });
  document.getElementById("detailCopySpecBtn").addEventListener("click", () => {
    const p = PRODUCTS[currentProductIdx];
    const g = getActiveGradeObj();
    const txt = `${p.name} (Krishna Foams Pvt. Ltd - Rotopacs)\nGrade: ${g.label}\n` + p.rows.map(r => `${r[0]}: ${r[1]}`).join("\n");
    copyText(txt);
  });
  function buildMiniRfq() {
    const name = (document.getElementById("miniName").value || "").trim();
    const qty = (document.getElementById("miniQty").value || "").trim();
    const p = PRODUCTS[currentProductIdx];
    const g = getActiveGradeObj();
    if (!name || !qty) {
      showToast("Enter your Name and Quantity/Dimensions first");
      return null;
    }
    const msg = `Hello Krishna Foams Pvt. Ltd (Rotopacs), I need factory pricing for ${p.name}.
Selected Grade: ${g.label}
Name: ${name}
Quantity / Specs: ${qty}`;
    const subject = `RFQ: ${p.name} - ${name}`;
    const waUrl = `https://wa.me/916369656715?text=${encodeURIComponent(msg)}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=leonexintern504@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
    const ready = document.getElementById("miniWaReady");
    ready.innerHTML = `
      <div style="font-size:0.82rem;margin-bottom:8px;color:var(--stone)">Ready to dispatch for <strong>${p.name}</strong> (${g.label}):</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-wa btn-sm">Open WhatsApp ↗</a>
        <a href="${gmailUrl}" target="_blank" rel="noopener" class="btn btn-copper btn-sm">Open Email Page ↗</a>
        <button type="button" class="btn btn-outline-light btn-sm" id="miniCopyBtn">Copy Message</button>
      </div>
    `;
    ready.classList.add("show");
    document.getElementById("miniCopyBtn").addEventListener("click", () => copyText(msg));
    saveRfqToDb({
      source: "product_instant",
      fullName: name,
      product: p.name,
      grade: g.label,
      quantity: qty,
      message: `Instant product quote for ${p.name} (${g.label})`
    });
    return { waUrl, gmailUrl };
  }

  document.getElementById("miniWaBtn").addEventListener("click", () => {
    const res = buildMiniRfq();
    if (res) showToast("WhatsApp & Email RFQ links ready");
  });

  document.getElementById("miniEmailBtn").addEventListener("click", () => {
    const res = buildMiniRfq();
    if (res) {
      window.open(res.gmailUrl, "_blank", "noopener");
      showToast("Opening Email page in a new tab");
    }
  });
  document.getElementById("detailFullFormBtn").addEventListener("click", () => {
    const p = PRODUCTS[currentProductIdx];
    const g = getActiveGradeObj();
    navigateTo("contact", {
      product: p.name,
      grade: p.cat === "bubble" ? "Custom / Advise Me" : g.label,
      message: `Product: ${p.name}\nPreferred Grade: ${g.label}\nRequired Dimensions & Thickness: `
    });
  });

  // Tray drawer & Lightbox listeners
  document.getElementById("openTrayBtn").addEventListener("click", () => {
    renderTray();
    document.getElementById("trayBackdrop").classList.add("open");
    document.body.style.overflow = "hidden";
  });
  document.getElementById("closeTrayBtn").addEventListener("click", closeOverlays);
  document.getElementById("trayBackdrop").addEventListener("click", e => { if (e.target.id === "trayBackdrop") closeOverlays(); });
  document.getElementById("trayClearBtn").addEventListener("click", () => {
    tray.clear();
    renderTray();
    showToast("RFQ Tray cleared");
  });
  document.getElementById("trayProceedBtn").addEventListener("click", () => {
    const names = Array.from(tray).map(i => PRODUCTS[i].name);
    closeOverlays();
    navigateTo("contact", {
      product: names.length > 1 ? "Bundled Multi-Product Order" : (names[0] || PRODUCTS[0].name),
      message: names.length ? `Bundled RFQ Tray (${names.length} items):\n- Products: ${names.join(", ")}\n- Dimensions / Thickness / Density: ` : ""
    });
  });

  document.getElementById("closeLightboxBtn").addEventListener("click", closeOverlays);
  document.getElementById("lightboxBackdrop").addEventListener("click", e => { if (e.target.id === "lightboxBackdrop") closeOverlays(); });
  document.getElementById("lbDetailBtn").addEventListener("click", () => {
    closeOverlays();
    openProductDetail(lightboxIdx);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeOverlays(); });

  // Main Contact RFQ Form
  const rfqForm = document.getElementById("rfqForm");
  const rfqFeedback = document.getElementById("rfqFeedback");
  rfqForm.addEventListener("submit", async e => {
    e.preventDefault();
    const fd = new FormData(rfqForm);
    const fullName = (fd.get("fullName") || "").trim();
    const company = (fd.get("company") || "").trim();
    const mobile = (fd.get("mobile") || "").trim();
    const email = (fd.get("email") || "").trim();
    const product = (fd.get("product") || "").trim();
    const grade = (fd.get("grade") || "").trim();
    const quantity = (fd.get("quantity") || "").trim();
    const message = (fd.get("message") || "").trim();

    if (!fullName || !mobile || !email || !product || !quantity || !message) {
      rfqFeedback.className = "form-feedback err";
      rfqFeedback.textContent = "Please complete all required fields marked with *.";
      return;
    }

    const saved = await saveRfqToDb({
      source: "contact_form",
      fullName, company, mobile, email, product, grade, quantity, message
    });
    const refTag = saved && saved.ref_code ? ` [${saved.ref_code}]` : "";
    const summary = `Hello Krishna Foams Pvt. Ltd (Rotopacs), I would like factory pricing for: ${product}${refTag}.\nDensity Tier: ${grade}\nName: ${fullName}${company ? " (" + company + ")" : ""}\nPhone: ${mobile}\nEmail: ${email}\nQuantity: ${quantity}\nSpecifications: ${message}`;
    const subject = `RFQ: ${product} - ${fullName}`;
    const waUrl = `https://wa.me/916369656715?text=${encodeURIComponent(summary)}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=leonexintern504@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
    const mailUrl = `mailto:leonexintern504@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;

    rfqFeedback.className = "form-feedback ok";
    rfqFeedback.innerHTML = `
      <strong style="display:block;margin-bottom:6px">${saved && saved.ref_code ? `Saved to Database (${saved.ref_code}) — ` : ""}RFQ Summary Ready for ${product}</strong>
      <span style="font-size:0.84rem">Choose your preferred dispatch channel to send directly to our Ambattur plant desk:</span>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
        <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-wa btn-sm">Send via WhatsApp ↗</a>
        <a href="${gmailUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Send via Email ↗</a>
        <a href="${mailUrl}" class="btn btn-outline btn-sm">Mail App</a>
        <button type="button" class="btn btn-outline btn-sm" id="copyRfqBtn">Copy Summary</button>
      </div>
    `;
    document.getElementById("copyRfqBtn").addEventListener("click", () => copyText(summary));
  });

  document.getElementById("clearFormBtn").addEventListener("click", () => {
    rfqForm.reset();
    rfqFeedback.className = "form-feedback";
    rfqFeedback.textContent = "";
  });

  // Scroll progress bar & header elevation
  const siteHeader = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
    document.getElementById("scrollFill").style.width = `${pct}%`;
    if (siteHeader) siteHeader.classList.toggle("scrolled", window.scrollY > 18);
  }, { passive: true });

  // Sliding magnetic pill for desktop nav
  function updateNavSlider() {
    const nav = document.getElementById("desktopNav");
    const slider = document.getElementById("navSlider");
    if (!nav || !slider) return;
    const activeBtn = nav.querySelector(".nav-btn.active");
    if (!activeBtn || nav.offsetParent === null) {
      slider.style.opacity = "0";
      return;
    }
    slider.style.width = `${activeBtn.offsetWidth}px`;
    slider.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    slider.style.opacity = "1";
  }
  window.addEventListener("resize", updateNavSlider);

  // Subtle cursor-tracking ambient light on dark cards
  document.querySelectorAll(".specimen-card, .specifier-box, .tier-card, .contact-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // Gentle auto-cycling hero specimen with hairline progress (pauses on hover/reduced motion)
  const SPEC_ORDER = [1, 9, 5, 7];
  let specAutoPaused = false;
  let specProgress = 0;
  let specTimer = null;
  const heroCard = document.getElementById("heroSpecimenCard");
  if (heroCard) {
    heroCard.addEventListener("mouseenter", () => { specAutoPaused = true; });
    heroCard.addEventListener("mouseleave", () => { specAutoPaused = false; });
  }
  function startSpecimenCycle() {
    if (specTimer) clearInterval(specTimer);
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bar = document.getElementById("specProgBar");
    specTimer = setInterval(() => {
      if (specAutoPaused || currentView !== "home") return;
      specProgress += 2;
      if (bar) bar.style.width = `${Math.min(specProgress, 100)}%`;
      if (specProgress >= 100) {
        specProgress = 0;
        if (bar) bar.style.width = "0%";
        const curPos = SPEC_ORDER.indexOf(heroSpecIdx);
        const nextIdx = SPEC_ORDER[(curPos + 1) % SPEC_ORDER.length];
        renderHeroSpecimen(nextIdx, true);
      }
    }, 110);
  }

  // Init
  loadTray();
  initProductSelect();
  renderHeroSpecimen(1);
  renderSector(0);
  updateCalculator();
  renderProducts();
  renderGallery();
  renderTray();
  let revealObserver = null;
  function initRevealObserver() {
    const targets = document.querySelectorAll(".page-view.active .section-head, .page-view.active .plant-card, .page-view.active .process-card, .page-view.active .tier-card, .page-view.active .product-card, .page-view.active .lookbook-card, .page-view.active .faq-item, .page-view.active .specifier-box");
    if (typeof IntersectionObserver === "undefined") {
      targets.forEach(el => el.classList.add("in-view"));
      document.querySelectorAll(".density-bar-fill[data-bar-width]").forEach(b => { b.style.width = b.dataset.barWidth; });
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          const bar = entry.target.querySelector && entry.target.querySelector(".density-bar-fill[data-bar-width]");
          if (bar) bar.style.width = bar.dataset.barWidth;
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

    targets.forEach((el, idx) => {
      el.classList.add("reveal-el");
      el.style.transitionDelay = `${Math.min((idx % 4) * 55, 165)}ms`;
      revealObserver.observe(el);
    });
  }

  initStatsObserver();
  initRevealObserver();
  requestAnimationFrame(updateNavSlider);
  startSpecimenCycle();
})();
