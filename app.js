const STORAGE_KEY = "retailer-q4-fy26-v1";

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
  groupC: 8950
};

const blankRetailer = () => ({
  id: "", name: "", squad: "", territory: "", fy25: 0, target: 0, tm: 1, ytd: 0,
  baseAmbition: 0, baseCouncil: 0, baseNativo: 0, baseVayego: 0, basePrevicur: 0,
  rebAmbition: "Sudah Transaksi", rebCouncil: "Sudah Transaksi", rebNativo: "Sudah Transaksi",
  rebVayego: "Sudah Transaksi", rebPrevicur: "Sudah Transaksi",
  qAmbition: 0, qCouncil: 0, qNativo: 0, qVayego: 0, qPrevicur: 0,
  groupAOther: 0, groupB: 0, groupC: 0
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
    if (saved && Array.isArray(saved.retailers) && saved.retailers.length) return saved;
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

function calculate(data) {
  const focus = [
    Number(data.qAmbition) || 0, Number(data.qCouncil) || 0, Number(data.qNativo) || 0,
    Number(data.qVayego) || 0, Number(data.qPrevicur) || 0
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
  const groupA = focusTotal + (Number(data.groupAOther) || 0);
  const groupB = Number(data.groupB) || 0;
  const groupC = Number(data.groupC) || 0;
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

  return {
    focusTotal, baselineTotal, baselineCount, qCount, growth, segment, nonMinus, newProduct,
    tier, multiplier, groupA, groupB, groupC, allBrand, target, targetAchieved, targetRatio,
    standardBonus, finalBonus, extraBonus: finalBonus - standardBonus, eligibleTop,
    gathering, compensation, coupons, rebound
  };
}

function setText(id, value) {
  document.getElementById(id).textContent = value;
}

function renderInputs() {
  const data = activeRetailer();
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
  renderSummary();
}

function renderSummary() {
  const results = state.retailers.map(data => ({ data, result: calculate(data) }));
  const totalAllBrand = results.reduce((sum, item) => sum + item.result.allBrand, 0);
  const totalBonus = results.reduce((sum, item) => sum + item.result.finalBonus, 0);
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
      `${fmt(result.finalBonus, 2)} poin`,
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
    ["Group A", r.groupA], ["Group B", r.groupB], ["Group C", r.groupC], ["All-brand Q4", r.allBrand],
    ["Status target", r.targetAchieved ? "Achieve" : "Belum"], ["Bonus standar", r.standardBonus],
    ["Bonus akhir", r.finalBonus], ["Tambahan multiplier", r.extraBonus], ["Top Retailer", r.eligibleTop ? "Eligible" : "Tidak"],
    ["Perwakilan gathering", r.gathering], ["Kompensasi gathering batal", r.compensation],
    ["Kupon undian", r.coupons], ["Poin rebound tambahan", r.rebound]
  ];
  downloadCsv("simulasi-retailer-q4-2026.csv", rows);
  setText("feedback", "Hasil skenario berhasil diekspor.");
}

function exportSummary() {
  const rows = [["Nama retailer", "ID", "Target Q4", "All-brand Q4", "Ach. target", "Tier fokus", "Bonus akhir", "Top Retailer"]];
  state.retailers.forEach(data => {
    const r = calculate(data);
    rows.push([data.name, data.id, r.target, r.allBrand, r.targetRatio ?? "", r.tier, r.finalBonus, r.eligibleTop ? "Eligible" : "Tidak"]);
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
  renderResults();

  document.querySelectorAll("[data-field]").forEach(input => {
    input.addEventListener("input", updateField);
    input.addEventListener("change", updateField);
  });
  document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => switchView(tab.dataset.view)));
  document.getElementById("retailerSelect").addEventListener("change", event => {
    activeId = event.target.value;
    state.activeId = activeId;
    saveState();
    renderInputs();
    renderResults();
  });
  document.getElementById("addButton").addEventListener("click", () => {
    const item = { key: makeId(), ...blankRetailer() };
    state.retailers.push(item);
    activeId = item.key;
    state.activeId = activeId;
    saveState();
    renderSelector();
    renderInputs();
    renderResults();
    switchView("simulasi");
    document.querySelector('[data-field="id"]').focus();
  });
  document.getElementById("resetButton").addEventListener("click", () => {
    if (!confirm("Pulihkan skenario aktif ke nilai contoh workbook?")) return;
    const item = activeRetailer();
    Object.assign(item, workbookExample);
    saveState();
    renderSelector();
    renderInputs();
    renderResults();
    setText("feedback", "Nilai contoh workbook dipulihkan.");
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
