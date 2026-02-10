const MENU = [
  { name: "김치찌개", mood: ["comfort", "spicy"], price: 9000, desc: "얼큰하고 든든한 국물 한 그릇." },
  { name: "비빔밥", mood: ["light", "fresh"], price: 9500, desc: "채소 듬뿍, 산뜻하게 비벼 먹기." },
  { name: "제육볶음", mood: ["hearty", "spicy"], price: 11000, desc: "매콤달콤한 밥도둑." },
  { name: "된장찌개", mood: ["comfort", "light"], price: 8500, desc: "구수한 집밥 느낌의 정석." },
  { name: "순두부찌개", mood: ["spicy", "comfort"], price: 9500, desc: "부드럽고 칼칼한 밸런스." },
  { name: "돈까스", mood: ["hearty", "fun"], price: 12000, desc: "바삭함이 필요한 날." },
  { name: "칼국수", mood: ["comfort", "light"], price: 9000, desc: "따끈한 면으로 속을 달래요." },
  { name: "냉면", mood: ["fresh", "light"], price: 11000, desc: "시원하고 깔끔한 마무리." },
  { name: "부대찌개", mood: ["hearty", "fun"], price: 12000, desc: "친구와 같이 먹기 좋은 메뉴." },
  { name: "국밥", mood: ["hearty", "comfort"], price: 10000, desc: "빠르고 든든한 국밥 한 그릇." },
  { name: "닭갈비", mood: ["spicy", "fun"], price: 13000, desc: "매콤하게 볶아 에너지 충전." },
  { name: "샤브샤브", mood: ["fresh", "hearty"], price: 15000, desc: "가볍지만 만족감 큰 선택." }
];

const MOODS = [
  { key: "light", label: "가볍게" },
  { key: "hearty", label: "든든하게" },
  { key: "spicy", label: "매콤하게" },
  { key: "comfort", label: "위로 한끼" },
  { key: "fresh", label: "산뜻하게" },
  { key: "fun", label: "재밌게" }
];

const state = { budgetMax: 12000, selectedMoods: new Set(), spinCount: 0, spinning: false, rotation: 0, lastPick: null };

const els = {
  moodChips: document.getElementById("mood-chips"),
  budgetRange: document.getElementById("budget-range"),
  budgetValue: document.getElementById("budget-value"),
  filterCount: document.getElementById("filter-count"),
  wheel: document.getElementById("wheel"),
  rotor: document.getElementById("wheel-rotor"),
  spinBtn: document.getElementById("spin-button"),
  spinAgain: document.getElementById("spin-again"),
  resultCard: document.getElementById("result-card")
};

const money = (n) => `₩${n.toLocaleString("ko-KR")}`;

function filteredMenu() {
  return MENU.filter((item) => {
    const byBudget = item.price <= state.budgetMax;
    const byMood = state.selectedMoods.size === 0 || item.mood.some((m) => state.selectedMoods.has(m));
    return byBudget && byMood;
  });
}

function hashSeed(items) {
  const basis = `${state.budgetMax}|${[...state.selectedMoods].sort().join(",")}|${items.map((i) => i.name).join("|")}|${state.spinCount}`;
  let h = 2166136261;
  for (let i = 0; i < basis.length; i++) h = (h ^ basis.charCodeAt(i)) * 16777619;
  return Math.abs(h >>> 0);
}

function pickDeterministic(items) {
  if (!items.length) return { index: -1, item: null };
  const index = hashSeed(items) % items.length;
  return { index, item: items[index] };
}

function renderMoods() {
  els.moodChips.innerHTML = "";
  MOODS.forEach((m) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = m.label;
    b.dataset.mood = m.key;
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      if (state.selectedMoods.has(m.key)) state.selectedMoods.delete(m.key);
      else state.selectedMoods.add(m.key);
      update();
    });
    els.moodChips.appendChild(b);
  });
}

function renderWheel(items) {
  if (!items.length) {
    els.wheel.style.background = "#f0e8dc";
    els.rotor.innerHTML = `<span class="wheel-label" style="transform:translate(-50%, -50%);left:50%;top:50%;">조건에 맞는 메뉴 없음</span>`;
    return;
  }
  const colors = ["#f6c667", "#f2a65a", "#ef6f43", "#d65d4a", "#8cb369", "#69a297", "#73a9ad", "#b7a6d9"];
  const angle = 360 / items.length;
  const segments = items.map((_, i) => `${colors[i % colors.length]} ${i * angle}deg ${(i + 1) * angle}deg`).join(",");
  els.wheel.style.background = `conic-gradient(${segments})`;
  els.rotor.innerHTML = "";
  items.forEach((item, i) => {
    const label = document.createElement("span");
    label.className = "wheel-label";
    label.textContent = item.name;
    const deg = i * angle + angle / 2;
    label.style.transform = `translateX(-50%) rotate(${deg}deg) translateY(calc(var(--wheel-size) / -2 + 32px)) rotate(${-deg}deg)`;
    label.style.left = "50%";
    label.style.top = "50%";
    els.rotor.appendChild(label);
  });
}

function renderResult(item) {
  if (!item) {
    els.resultCard.innerHTML = '<p class="result-empty">Spin the wheel to see your lunch pick.</p>';
    return;
  }
  els.resultCard.innerHTML = `
    <h3>${item.name}</h3>
    <p>${item.desc}</p>
    <p><strong>예상 가격:</strong> ${money(item.price)}</p>
    <p><strong>무드 태그:</strong> ${item.mood.join(", ")}</p>
  `;
}

function syncControls(items) {
  els.budgetValue.textContent = money(state.budgetMax);
  document.querySelectorAll(".chip").forEach((chip) => {
    const on = state.selectedMoods.has(chip.dataset.mood);
    chip.classList.toggle("active", on);
    chip.setAttribute("aria-pressed", String(on));
  });
  els.filterCount.textContent = `${items.length}개 메뉴가 현재 조건에 맞아요.`;
  els.spinBtn.disabled = state.spinning || items.length === 0;
  els.spinAgain.disabled = state.spinning || items.length === 0;
}

function spin() {
  const items = filteredMenu();
  if (!items.length || state.spinning) return;
  state.spinCount += 1;
  const { index, item } = pickDeterministic(items);
  const angle = 360 / items.length;
  const target = 360 - (index * angle + angle / 2);
  const extra = 360 * (4 + (state.spinCount % 3));
  state.rotation += extra + target;
  state.spinning = true;
  els.wheel.style.transition = "transform 2.2s cubic-bezier(0.15, 0.9, 0.16, 1)";
  els.wheel.style.transform = `rotate(${state.rotation}deg)`;
  window.setTimeout(() => {
    state.spinning = false;
    state.lastPick = item;
    renderResult(item);
    syncControls(items);
  }, 2250);
  syncControls(items);
}

function update() {
  const items = filteredMenu();
  renderWheel(items);
  syncControls(items);
  if (!items.length) renderResult(null);
}

function init() {
  renderMoods();
  els.budgetRange.value = String(state.budgetMax);
  els.budgetRange.addEventListener("input", (e) => {
    state.budgetMax = Number(e.target.value);
    update();
  });
  els.spinBtn.addEventListener("click", spin);
  els.spinAgain.addEventListener("click", spin);
  update();
}

init();
