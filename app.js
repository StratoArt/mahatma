const STORAGE_KEY = "retailer-q4-fy26-v2";

const planPoProducts = [
  { id: "ambition1", group: "focus", product: "AMBITION 1 LT", boxes: 300, point: 12, field: "qAmbition" },
  { id: "ambition500", group: "focus", product: "AMBITION 500 ML", boxes: 300, point: 10, field: "qAmbition" },
  { id: "folicur250", group: "a", product: "FOLICUR WP 250 GR", boxes: 20, point: 60, field: "groupAOther" },
  { id: "antracol1k", group: "c", product: "ANTRACOL 1 KG", boxes: 400, point: 12, field: "groupC" },
  { id: "antracol500", group: "c", product: "ANTRACOL 500 GR", boxes: 100, point: 10, field: "groupC" },
  { id: "antracol250", group: "c", product: "ANTRACOL 250 GR", boxes: 50, point: 10, field: "groupC" }
];

const barcodeReadyProducts = [
  { id: "ambition1", group: "focus", product: "AMBITION 1 LT", boxes: 175, point: 12, field: "qAmbition" },
  { id: "ambition500", group: "focus", product: "AMBITION 500 ML", boxes: 225, point: 10, field: "qAmbition" },
  { id: "nativo50", group: "focus", product: "NATIVO 50 GR", boxes: 35, point: 70, field: "qNativo" },
  { id: "vayego100", group: "focus", product: "VAYEGO 100 ML", boxes: 2, point: 90, field: "qVayego" },
  { id: "decis500", group: "a", product: "DECIS 500 ML", boxes: 10, point: 30, field: "groupAOther" },
  { id: "decis250", group: "a", product: "DECIS 250 ML", boxes: 10, point: 30, field: "groupAOther" },
  { id: "decis100", group: "a", product: "DECIS 100 ML", boxes: 10, point: 30, field: "groupAOther" },
  { id: "decis50", group: "a", product: "DECIS 50 ML", boxes: 10, point: 15, field: "groupAOther" },
  { id: "folicur250", group: "a", product: "FOLICUR WP 250 GR", boxes: 10, point: 60, field: "groupAOther" },
  { id: "rumpas250", group: "b", product: "RUMPAS 250 ML", boxes: 20, point: 40, field: "groupB" },
  { id: "rumpas100", group: "b", product: "RUMPAS 100 ML", boxes: 20, point: 40, field: "groupB" },
  { id: "buldok100", group: "b", product: "BULDOK 100 ML", boxes: 5, point: 30, field: "groupB" },
  { id: "trivia200", group: "b", product: "TRIVIA 200 WP", boxes: 15, point: 40, field: "groupB" },
  { id: "ethrel100", group: "b", product: "ETHREL 100 ML", boxes: 10, point: 40, field: "groupB" },
  { id: "antracol1k", group: "c", product: "ANTRACOL 1 KG", boxes: 100, point: 12, field: "groupC" },
  { id: "antracol500", group: "c", product: "ANTRACOL 500 GR", boxes: 90, point: 10, field: "groupC" },
  { id: "antracol250", group: "c", product: "ANTRACOL 250 GR", boxes: 30, point: 10, field: "groupC" }
];
const defaultBarcodeBoxes = Object.fromEntries(barcodeReadyProducts.map(item => [item.id, item.boxes]));

const workbookExample = {
  id: "ID01683",
  name: "CV Andhini Duta Petani",
  squad: "Squad East Java",
  territory: "CP - Kediri",
  fy25: 24040,
  target: 6010,
  tm: 1,
  ytd: 0,
  baseAmbition: 840,
  baseCouncil: 0,
  baseNativo: 2100,
  baseVayego: 0,
  basePrevicur: 0,
  rebAmbition: "Eligible Rebound",
  rebCouncil: "Eligible Rebound",
  rebNativo: "Eligible Rebound",
  rebVayego: "Eligible Rebound",
  rebPrevicur: "Eligible Rebound",
  qAmbition: 10950,
  qCouncil: 0,
  qNativo: 2450,
  qVayego: 180,
  qPrevicur: 0,
  groupAOther: 2850,
  groupB: 2400,
  groupC: 8950,
  planPO: Object.fromEntries(planPoProducts.map(item => [item.id, item.boxes])),
  barcodeReady: { ...defaultBarcodeBoxes }
};

const blankRetailer = () => ({
  id: "", name: "", squad: "", territory: "", fy25: 0, target: 0, tm: 1, ytd: 0,
  baseAmbition: 0, baseCouncil: 0, baseNativo: 0, baseVayego: 0, basePrevicur: 0,
  rebAmbition: "Sudah Transaksi", rebCouncil: "Sudah Transaksi", rebNativo: "Sudah Transaksi",
  rebVayego: "Sudah Transaksi", rebPrevicur: "Sudah Transaksi",
  qAmbition: 0, qCouncil: 0, qNativo: 0, qVayego: 0, qPrevicur: 0,
  groupAOther: 0, groupB: 0, groupC: 0,
  planPO: Object.fromEntries(planPoProducts.map(item => [item.id, 0])),
  barcodeReady: { ...defaultBarcodeBoxes }
});

const numberFields = new Set([
  "fy25", "target", "tm", "ytd", "baseAmbition", "baseCouncil", "baseNativo", "baseVayego",
  "basePrevicur", "qAmbition", "qCouncil", "qNativo", "qVayego", "qPrevicur",
  "groupAOther", "groupB", "groupC"
]);

let state = loadState();
let activeId = state.activeId;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.retailers) && saved.retailers.length) {
      saved.retailers = saved.retailers.map(item => ({ ...item, planPO: item.planPO || Object.fromEntries(planPoProducts.map(product => [product.id, 0])), barcodeReady: { ...defaultBarcodeBoxes, ...(item.barcodeReady || {}) } }));
      return saved;
    }
  } catch (error) {
    console.warn("Saved scenarios could not be read.", error);
  }
  return { retailers: [{ key: makeId(), ...workbookExample }], activeId: null };
}

function makeId() {
  return `r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function activeRetailer() {
  return state.retailers.find(item => item.key === activeId) || state.retailers[0];
}

function fmt(value, decimals = 0) {
  return new Intl.NumberFormat("id-ID", { maximumFractionDigits: decimals, minimumFractionDigits: 0 }).format(Number.isFinite(value) ? value : 0);
}

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value || 0);
}

function applyPlanPo(data) {
  const totals = { qAmbition: 0, groupAOther: 0, groupB: 0, groupC: 0 };
  planPoProducts.forEach(product => {
    const boxes = Math.max(0, Number(data.planPO?.[product.id]) || 0);
    totals[product.field] += boxes * product.point;
  });
  Object.assign(data, totals, { qCouncil: 0, qNativo: 0, qVayego: 0, qPrevicur: 0 });
  return totals;
}

function getBarcodeTotals(data = activeRetailer()) {
  const totals = { focus: 0, ambition: 0, nativo: 0, vayego: 0, a: 0, b: 0, c: 0 };
  barcodeReadyProducts.forEach(item => {
    const boxes = Math.max(0, Number(data.barcodeReady?.[item.id] ?? item.boxes) || 0);
    const points = boxes * item.point;
    totals[item.group] += points;
    if (item.field === "qAmbition") totals.ambition += points;
    else if (item.field === "qNativo") totals.nativo += points;
    else if (item.field === "qVayego") totals.vayego += points;
  });
  return totals;
}

function getPlanPoTotal(data) {
  return planPoProducts.reduce((sum, product) => sum + (Number(data.planPO?.[product.id]) || 0) * product.point, 0);
}

function renderPoTables() {
  const data = activeRetailer();
  const planBody = document.getElementById("planPoRows");
  planBody.replaceChildren();
  const groupLabels = { focus: "GROUP A PRODUK FOKUS", a: "OTHER GROUP A", b: "OTHER GROUP B", c: "OTHER GROUP C" };
  ["focus", "a", "b", "c"].forEach(group => {
    const products = planPoProducts.filter(product => product.group === group);
    const subtotal = products.reduce((sum, product) => sum + (Number(data.planPO?.[product.id]) || 0) * product.point, 0);
    const groupRow = document.createElement("tr"); groupRow.className = "po-group-row";
    const label = document.createElement("th"); label.colSpan = 3; label.textContent = groupLabels[group];
    const amount = document.createElement("td"); amount.textContent = fmt(subtotal);
    groupRow.append(label, amount); planBody.append(groupRow);
    products.forEach(product => {
    const row = document.createElement("tr");
    const name = document.createElement("td"); name.textContent = product.product;
    const boxCell = document.createElement("td");
    const boxInput = document.createElement("input"); boxInput.type = "number"; boxInput.min = "0"; boxInput.step = "1";
    boxInput.inputMode = "numeric"; boxInput.className = "po-box-input"; boxInput.dataset.poBox = product.id;
    boxInput.value = data.planPO[product.id] ?? product.boxes; boxInput.setAttribute("aria-label", `BOX ${product.product}`);
    boxInput.addEventListener("input", event => updatePoBox(event, product));
    boxCell.append(boxInput);
    const point = document.createElement("td"); point.textContent = fmt(product.point);
    const total = document.createElement("td"); total.className = "po-row-total"; total.dataset.poTotal = product.id;
    total.textContent = fmt((Number(boxInput.value)||0) * product.point);
    row.append(name, boxCell, point, total); planBody.append(row);
    });
  });
  const barcodeBody = document.getElementById("barcodeRows");
  barcodeBody.replaceChildren();
  const headings = { focus: "GROUP A PRODUK FOKUS", a: "OTHER GROUP A", b: "OTHER GROUP B", c: "OTHER GROUP C" };
  ["focus", "a", "b", "c"].forEach(group => {
    const items = barcodeReadyProducts.filter(item => item.group === group);
    const groupRow = document.createElement("tr"); groupRow.className = "po-group-row";
    const heading = document.createElement("th"); heading.colSpan = 3; heading.textContent = headings[group];
    const groupTotal = document.createElement("td"); groupTotal.dataset.barcodeGroupTotal = group;
    groupTotal.textContent = fmt(items.reduce((sum, item) => sum + (Number(data.barcodeReady?.[item.id] ?? item.boxes) || 0) * item.point, 0));
    groupRow.append(heading, groupTotal); barcodeBody.append(groupRow);
    items.forEach(item => {
      const row = document.createElement("tr");
      const name = document.createElement("td"); name.textContent = item.product;
      const boxCell = document.createElement("td");
      const boxInput = document.createElement("input"); boxInput.type = "number"; boxInput.min = "0"; boxInput.step = "1";
      boxInput.inputMode = "numeric"; boxInput.className = "po-box-input barcode-box-input"; boxInput.dataset.barcodeBox = item.id;
      boxInput.value = data.barcodeReady?.[item.id] ?? item.boxes; boxInput.setAttribute("aria-label", `BOX BARCODE READY ${item.product}`);
      boxInput.addEventListener("input", event => updateBarcodeBox(event, item));
      boxCell.append(boxInput);
      const point = document.createElement("td"); point.textContent = fmt(item.point);
      const total = document.createElement("td"); total.className = "po-row-total"; total.dataset.barcodeTotal = item.id;
      total.textContent = fmt((Number(boxInput.value) || 0) * item.point);
      row.append(name, boxCell, point, total); barcodeBody.append(row);
    });
  });
  updatePlanPoTotals();
}

function updatePoBox(event, product) {
  const data = activeRetailer();
  const value = Math.max(0, Math.floor(Number(event.target.value) || 0));
  data.planPO[product.id] = value;
  applyPlanPo(data);
  saveState();
  const rowTotal = document.querySelector(`[data-po-total="${product.id}"]`);
  if (rowTotal) rowTotal.textContent = fmt(value * product.point);
  updatePlanPoTotals();
  renderResults();
}

function updateBarcodeBox(event, product) {
  const data = activeRetailer();
  const value = Math.max(0, Math.floor(Number(event.target.value) || 0));
  data.barcodeReady[product.id] = value;
  saveState();
  const rowTotal = document.querySelector(`[data-barcode-total="${product.id}"]`);
  if (rowTotal) rowTotal.textContent = fmt(value * product.point);
  updatePlanPoTotals();
  renderResults();
}

function updatePlanPoTotals() {
  const data = activeRetailer();
  const total = getPlanPoTotal(data);
  const barcode = getBarcodeTotals(data);
  const barcodeTotal = barcode.focus + barcode.a + barcode.b + barcode.c;
  setText("planPoTotal", fmt(total));
  setText("barcodeReadyTotal", fmt(barcodeTotal));
  setText("combinedPlanPo", fmt(total));
  setText("combinedBarcode", fmt(barcodeTotal));
  setText("combinedQ4Total", fmt(total + barcodeTotal));
  const groupMap = { focus: "GROUP A PRODUK FOKUS", a: "OTHER GROUP A", b: "OTHER GROUP B", c: "OTHER GROUP C" };
  document.querySelectorAll("#planPoRows .po-group-row").forEach(row => {
    const group = Object.keys(groupMap).find(key => groupMap[key] === row.cells[0]?.textContent);
    if (group) row.cells[1].textContent = fmt(planPoProducts.filter(product => product.group === group).reduce((sum, product) => sum + (Number(data.planPO?.[product.id]) || 0) * product.point, 0));
  });
  document.querySelectorAll("[data-barcode-group-total]").forEach(cell => {
    const group = cell.dataset.barcodeGroupTotal;
    cell.textContent = fmt(barcodeReadyProducts.filter(item => item.group === group).reduce((sum, item) => sum + (Number(data.barcodeReady?.[item.id]) || 0) * item.point, 0));
  });
}

function calculate(data) {
  applyPlanPo(data);
  const barcode = getBarcodeTotals(data);
  const focus = [
    (Number(data.qAmbition) || 0) + barcode.ambition,
    Number(data.qCouncil) || 0,
    (Number(data.qNativo) || 0) + barcode.nativo,
    (Number(data.qVayego) || 0) + barcode.vayego,
    Number(data.qPrevicur) || 0
  ];
  const baseline = [
    Number(data.baseAmbition) || 0, Number(data.baseCouncil) || 0, Number(data.baseNativo) || 0,
    Number(data.baseVayego) || 0, Number(data.basePrevicur) || 0
  ];
  const focusTotal = focus.reduce((sum, value) => sum + value, 0);
  const baselineTotal = baseline.reduce((sum, value) => sum + value, 0);
  const baselineCount = baseline.filter(value => value > 0).length;
  const qCount = focus.filter(value => value > 0).length;
  const growth = baselineTotal > 0 ? (focusTotal - baselineTotal) / baselineTotal : null;
  const segment = Number(data.fy25) >= 10000 ? "Large" : "Small-Medium";
  const fourBase = baseline.slice(1).reduce((sum, value) => sum + value, 0);
  const fourCurrent = focus.slice(1).reduce((sum, value) => sum + value, 0);
  const nonMinus = fourBase > 0 ? fourCurrent >= fourBase : true;
  const newProduct = baselineCount === 1 ? qCount >= 2 : true;

  let tier = "Tidak Capai Tier";
  if (baselineTotal > 0) {
    if (!nonMinus || !newProduct) tier = "Tidak Eligible";
    else {
      const thresholds = segment === "Large" ? [0.15, 0.25, 0.35] : [0.20, 0.35, 0.50];
      if (growth >= thresholds[2]) tier = "Tier 3";
      else if (growth >= thresholds[1]) tier = "Tier 2";
      else if (growth >= thresholds[0]) tier = "Tier 1";
    }
  } else {
    if (focusTotal >= 3000) tier = "Tier 3";
    else if (focusTotal >= 2000) tier = "Tier 2";
    else if (focusTotal >= 1000) tier = "Tier 1";
  }

  const multiplier = tier === "Tier 3" ? 5 : tier === "Tier 2" ? 4 : tier === "Tier 1" ? 3 : 1;
  const groupA = focusTotal + (Number(data.groupAOther) || 0) + barcode.a;
  const groupB = (Number(data.groupB) || 0) + barcode.b;
  const groupC = (Number(data.groupC) || 0) + barcode.c;
  const allBrand = groupA + groupB + groupC;
  const target = Number(data.target) || 0;
  const targetAchieved = target > 0 && allBrand >= target;
  const targetRatio = target > 0 ? allBrand / target : null;
  const standardBonus = targetAchieved && Number(data.tm) > 0
    ? (groupA * 0.25 * 1.25 + groupB * 0.25 + groupC * 0.25 * 0.25) * Number(data.tm)
    : 0;
  const finalBonus = standardBonus * multiplier;
  const eligibleTop = ["Tier 1", "Tier 2", "Tier 3"].includes(tier) && allBrand >= 6000;
  const gathering = eligibleTop ? Math.min(Math.floor(allBrand / 6000), 2) : 0;
  const compensation = gathering * 20000000;
  const coupons = eligibleTop ? Math.floor(allBrand / 1000) : 0;
  const rebound = [
    ["rebAmbition", focus[0]], ["rebCouncil", focus[1]], ["rebNativo", focus[2]],
    ["rebVayego", focus[3]], ["rebPrevicur", focus[4]]
  ].reduce((sum, [key, points]) => sum + (data[key] === "Eligible Rebound" ? points : 0), 0);

  const fyBonus = allBrand * 0.5;
  const totalPoint2026 = finalBonus + fyBonus + rebound;

  return {
    focusTotal, baselineTotal, baselineCount, qCount, growth, segment, nonMinus, newProduct,
    tier, multiplier, groupA, groupB, groupC, allBrand, target, targetAchieved, targetRatio,
    standardBonus, finalBonus, extraBonus: finalBonus - standardBonus, eligibleTop, fyBonus, totalPoint2026,
    gathering, compensation, coupons, rebound
  };
}

function setText(id, value) {
  document.getElementById(id).textContent = value;
}

function renderInputs() {
  const data = activeRetailer();
  applyPlanPo(data);
  document.querySelectorAll("[data-field]").forEach(input => {
    const key = input.dataset.field;
    if (document.activeElement === input) return;
    input.value = data[key] ?? "";
  });
}

function renderSelector() {
  const select = document.getElementById("retailerSelect");
  select.replaceChildren();
  state.retailers.forEach(item => {
    const option = document.createElement("option");
    option.value = item.key;
    option.textContent = item.name.trim() || item.id.trim() || "Skenario tanpa nama";
    option.selected = item.key === activeId;
    select.append(option);
  });
  document.getElementById("deleteButton").disabled = state.retailers.length <= 1;
}

function renderResults() {
  const data = activeRetailer();
  const result = calculate(data);
  setText("allBrandTotal", fmt(result.allBrand));
  setText("targetStatus", result.target <= 0 ? "Target kosong" : result.targetAchieved ? "Achieve" : "Belum");
  setText("targetPercent", result.targetRatio === null ? "Target belum diisi" : `${fmt(result.targetRatio * 100, 1)}% dari target`);
  setText("targetGap", result.target <= 0 ? "Isi target Q4" : result.targetAchieved ? `Lebih ${fmt(result.allBrand - result.target)} poin` : `Kurang ${fmt(result.target - result.allBrand)} poin`);
  document.getElementById("targetProgress").style.width = `${Math.min(100, Math.max(0, (result.targetRatio || 0) * 100))}%`;
  setText("focusTotal", fmt(result.focusTotal));
  setText("growth", result.growth === null ? "Tanpa baseline" : `${result.growth >= 0 ? "+" : ""}${fmt(result.growth * 100, 1)}%`);
  setText("tier", result.tier);
  setText("tierMultiplier", `${result.multiplier}×`);
  setText("nonMinus", result.nonMinus ? "Memenuhi" : "Minus Growth");
  setText("newProduct", result.newProduct ? "Memenuhi" : "Wajib tambah produk");
  setText("standardBonus", `${fmt(result.standardBonus, 2)} poin`);
  setText("finalBonus", `${fmt(result.finalBonus, 2)} poin`);
  setText("extraBonus", `${fmt(result.extraBonus, 2)} poin`);
  const topStatus = document.getElementById("topStatus");
  topStatus.textContent = result.eligibleTop ? "Eligible" : "Tidak eligible";
  topStatus.classList.toggle("eligible", result.eligibleTop);
  setText("topThreshold", `Ambang 6.000 poin · ${fmt(result.allBrand)} saat ini`);
  setText("gathering", `${fmt(result.gathering)} orang`);
  setText("compensation", rupiah(result.compensation));
  setText("coupons", `${fmt(result.coupons)} lembar`);
  setText("reboundTotal", `${fmt(result.rebound)} poin`);
  setText("bonusPointQ4", `${fmt(result.finalBonus, 2)} poin`);
  setText("fyAllBrand", fmt(result.allBrand));
  setText("fyBonus", `${fmt(result.fyBonus)} poin`);
  setText("fyRebound", `${fmt(result.rebound)} poin`);
  setText("totalPoint2026", `${fmt(result.totalPoint2026)} poin`);
  renderSummary();
}

function renderSummary() {
  const results = state.retailers.map(data => ({ data, result: calculate(data) }));
  const totalAllBrand = results.reduce((sum, item) => sum + item.result.allBrand, 0);
  const totalBonus = results.reduce((sum, item) => sum + item.result.totalPoint2026, 0);
  const eligible = results.filter(item => item.result.eligibleTop).length;
  setText("summaryCount", fmt(results.length));
  setText("summaryAllBrand", fmt(totalAllBrand));
  setText("summaryBonus", `${fmt(totalBonus, 2)} poin`);
  setText("summaryEligible", fmt(eligible));
  const body = document.getElementById("summaryRows");
  body.replaceChildren();
  results.forEach(({ data, result }) => {
    const row = document.createElement("tr");
    const values = [
      data.name || data.id || "Nama belum diisi",
      fmt(result.target),
      fmt(result.allBrand),
      result.target > 0 ? `${fmt((result.targetRatio || 0) * 100, 1)}%` : "Tanpa target",
      result.tier,
      `${fmt(result.totalPoint2026, 2)} poin`,
      result.eligibleTop ? "Eligible" : "Tidak"
    ];
    values.forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });
    body.append(row);
  });
}

function updateField(event) {
  const input = event.target;
  const key = input.dataset.field;
  if (!key) return;
  const data = activeRetailer();
  data[key] = numberFields.has(key) ? Math.max(0, Number(input.value) || 0) : input.value;
  saveState();
  renderSelector();
  renderResults();
}

function downloadCsv(filename, rows) {
  const csv = rows.map(row => row.map(value => `"${String(value ?? "").replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function exportCurrent() {
  const data = activeRetailer();
  const r = calculate(data);
  const rows = [
    ["Metrik", "Nilai"],
    ["ID pelanggan", data.id], ["Nama toko", data.name], ["Squad", data.squad], ["Teritori", data.territory],
    ["Target Q4", r.target], ["Total poin fokus", r.focusTotal], ["Growth fokus", r.growth === null ? "Tanpa baseline" : r.growth],
    ["Segmen", r.segment], ["Non-minus", r.nonMinus ? "Memenuhi" : "Minus Growth"],
    ["Tambah produk", r.newProduct ? "Memenuhi" : "Wajib tambah produk"], ["Tier", r.tier], ["Multiplier", r.multiplier],
    ["Group A", r.groupA], ["Group B", r.groupB], ["Group C", r.groupC], ["All-brand Q4 (PLAN PO + BARCODE READY)", r.allBrand], ["PLAN PO total", getPlanPoTotal(data)], ["BARCODE READY total (editable)", (() => { const b = getBarcodeTotals(data); return b.focus + b.a + b.b + b.c; })()],
    ["Status target", r.targetAchieved ? "Achieve" : "Belum"], ["Bonus standar", r.standardBonus],
    ["Bonus akhir", r.finalBonus], ["Tambahan multiplier", r.extraBonus], ["Top Retailer", r.eligibleTop ? "Eligible" : "Tidak"],
    ["Perwakilan gathering", r.gathering], ["Kompensasi gathering batal", r.compensation],
    ["Kupon undian", r.coupons], ["Total Rebound Point", r.rebound], ["Bonus Point FY 2026", r.fyBonus], ["Total point 2026", r.totalPoint2026],
    ["PLAN PO - Ambition 1 LT (BOX)", data.planPO.ambition1], ["PLAN PO - Ambition 500 ML (BOX)", data.planPO.ambition500],
    ["PLAN PO - Folicur WP 250 GR (BOX)", data.planPO.folicur250], ["PLAN PO - Antracol 1 KG (BOX)", data.planPO.antracol1k],
    ["PLAN PO - Antracol 500 GR (BOX)", data.planPO.antracol500], ["PLAN PO - Antracol 250 GR (BOX)", data.planPO.antracol250],
    ...barcodeReadyProducts.map(item => [`BARCODE READY - ${item.product} (BOX)`, data.barcodeReady[item.id]])
  ];
  downloadCsv("simulasi-retailer-q4-2026.csv", rows);
  setText("feedback", "Hasil skenario berhasil diekspor.");
}

function exportSummary() {
  const rows = [["Nama retailer", "ID", "Target Q4", "All-brand Q4", "Ach. target", "Tier fokus", "Bonus Point Q4", "Bonus FY 2026", "Rebound", "Total point 2026", "Top Retailer"]];
  state.retailers.forEach(data => {
    const r = calculate(data);
    rows.push([data.name, data.id, r.target, r.allBrand, r.targetRatio ?? "", r.tier, r.finalBonus, r.fyBonus, r.rebound, r.totalPoint2026, r.eligibleTop ? "Eligible" : "Tidak"]);
  });
  downloadCsv("ringkasan-retailer-q4-2026.csv", rows);
}

function switchView(name) {
  document.querySelectorAll(".view").forEach(view => view.hidden = view.id !== `view-${name}`);
  document.querySelectorAll(".tab").forEach(tab => {
    const active = tab.dataset.view === name;
    tab.classList.toggle("is-active", active);
    if (active) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });
}

function init() {
  if (!activeId || !state.retailers.some(item => item.key === activeId)) activeId = state.retailers[0].key;
  state.activeId = activeId;
  saveState();
  renderSelector();
  renderInputs();
  renderPoTables();
  renderResults();

  document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => switchView(tab.dataset.view)));
  document.getElementById("retailerSelect").addEventListener("change", event => {
    activeId = event.target.value;
    state.activeId = activeId;
    saveState();
    renderInputs();
    renderPoTables();
    renderResults();
  });
  document.getElementById("renameButton").addEventListener("click", () => {
    const item = activeRetailer();
    const nextName = prompt("Nama skenario:", item.name || item.id || "");
    if (nextName === null) return;
    item.name = nextName.trim();
    saveState();
    renderSelector();
    renderSummary();
  });
  document.getElementById("deleteButton").addEventListener("click", () => {
    if (state.retailers.length <= 1) return;
    if (!confirm("Hapus skenario retailer yang sedang dipilih?")) return;
    state.retailers = state.retailers.filter(item => item.key !== activeId);
    activeId = state.retailers[0].key;
    state.activeId = activeId;
    saveState();
    renderSelector();
    renderInputs();
    renderResults();
  });
  document.getElementById("exportButton").addEventListener("click", exportCurrent);
  document.getElementById("summaryExportButton").addEventListener("click", exportSummary);
}

init();
