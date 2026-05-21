import { DATA, IMGS, COLORS, LABELS, SECTIONS } from "./data.js";

// ─── CARD BUILDER ─────────────────────────────────────────────────────────────
function buildCard(ex, index, group) {
  const key  = `${group}-${index}`;
  const url  = IMGS[key] || "";
  const lv   = ex.tags.find(t => ["beginner","intermediate","advanced"].includes(t));
  const rest = ex.tags.filter(t => t !== lv);

  const imgHTML = url
    ? `<div class="shimmer" id="sk-${key}"></div>
       <img src="${url}" alt="${ex.name}" loading="lazy"
            onload="this.nextElementSibling.style.display='none';document.getElementById('sk-${key}').classList.add('gone')"
            onerror="this.remove();document.getElementById('sk-${key}').classList.add('gone');document.getElementById('ni-${key}').classList.add('show')">
       <div class="img-credit" style="display:none">© yuhonas/free-exercise-db · Public Domain</div>`
    : "";

  return `
<article class="card" data-group="${group}" data-key="${key}"
         data-name="${ex.name.toLowerCase()}" data-desc="${ex.desc.toLowerCase()}"
         style="transition-delay:${(index % 12) * 35}ms">
  <div class="card-accent" style="background:${COLORS[group]}"></div>
  <div class="card-img">
    ${imgHTML}
    <div class="no-img${url ? "" : " show"}" id="ni-${key}">
      <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="10" stroke="currentColor" stroke-width="2"/>
      <path d="M4 24h6M38 24h6M24 4v6M24 38v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <circle cx="24" cy="24" r="4" fill="currentColor"/></svg>
    </div>
  </div>
  <div class="card-body">
    <div class="card-num">${String(index + 1).padStart(2, "0")}</div>
    <div class="card-name">${ex.name}</div>
    <div class="card-desc">${ex.desc}</div>
    <div class="card-tags">
      ${lv ? `<span class="tag level-${lv}">${lv}</span>` : ""}
      ${rest.map(t => `<span class="tag">${t}</span>`).join("")}
    </div>
  </div>
</article>`;
}

// ─── RENDER GRIDS ─────────────────────────────────────────────────────────────
function renderAll() {
  // Individual group tabs
  Object.entries(DATA).forEach(([group, exercises]) => {
    const grid = document.getElementById(`grid-${group}`);
    if (grid) grid.innerHTML = exercises.map((ex, i) => buildCard(ex, i, group)).join("");
  });

  // "All" tab
  const allEl = document.getElementById("allContent");
  if (allEl) {
    allEl.innerHTML = Object.entries(DATA).map(([group, exercises]) => `
      <div class="group-label">
        <span class="ndot" style="background:${COLORS[group]}"></span>${LABELS[group]}
      </div>
      <div class="grid">${exercises.map((ex, i) => buildCard(ex, i, group)).join("")}</div>
    `).join("");
  }
}

// ─── TABS ─────────────────────────────────────────────────────────────────────
function initTabs() {
  document.querySelectorAll(".nav-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".nav-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
      document.getElementById("searchInput").value = "";
      showAllCards();
      setTimeout(revealVisible, 50);
    });
  });
}

// ─── SCROLL REVEAL ────────────────────────────────────────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.05 });

function observeCards() {
  document.querySelectorAll(".card").forEach(c => observer.observe(c));
}

function revealVisible() {
  document.querySelectorAll(".card").forEach(c => {
    if (c.getBoundingClientRect().top < window.innerHeight + 100) c.classList.add("visible");
  });
}

// ─── SEARCH ───────────────────────────────────────────────────────────────────
const searchInput = document.getElementById("searchInput");
const searchHint  = document.getElementById("searchHint");

function showAllCards() {
  document.querySelectorAll(".card").forEach(c => (c.style.display = ""));
  searchHint.textContent = "Filter across all muscle groups";
}

function initSearch() {
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) { showAllCards(); return; }

    // Switch to "all" tab for searching across groups
    const allTab = document.querySelector('[data-tab="all"]');
    if (!allTab.classList.contains("active")) allTab.click();

    let count = 0;
    document.querySelectorAll(".card").forEach(c => {
      const match = c.dataset.name.includes(q) || c.dataset.desc.includes(q) || c.dataset.group.includes(q);
      c.style.display = match ? "" : "none";
      if (match) { count++; c.classList.add("visible"); }
    });
    searchHint.textContent = `${count} exercise${count !== 1 ? "s" : ""} found`;
  });
}

// ─── BOOT ─────────────────────────────────────────────────────────────────────
renderAll();
initTabs();
initSearch();
observeCards();
setTimeout(revealVisible, 80);
