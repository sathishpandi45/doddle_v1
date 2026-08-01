

/* =========================================================
   HAND SVG TEMPLATE
   One reusable 2D hand illustration (drawn as a "right hand"
   with the thumb on the right). The LEFT hand is simply this
   same markup mirrored with CSS (scaleX(-1)) — see style.css
   ".mirror .hand-illustration".
   ========================================================= */
const HAND_SVG = `
<svg class="hand-illustration" viewBox="0 0 300 420" xmlns="http://www.w3.org/2000/svg">
  <path class="palm" d="M92,250 C78,300 82,362 104,400 L196,400 C218,362 222,300 208,250 C206,222 94,222 92,250 Z"/>
  <line class="crease" x1="112" y1="330" x2="188" y2="345"/>
  <line class="crease" x1="108" y1="298" x2="192" y2="308"/>
  <line class="crease" x1="120" y1="362" x2="182" y2="372"/>
 
  <g class="finger" data-finger="pinky">
    <rect x="86" y="150" width="26" height="72" rx="13"/>
    <line class="knuckle" x1="86" y1="185" x2="112" y2="185"/>
  </g>
  <g class="finger" data-finger="ring">
    <rect x="119" y="115" width="27" height="107" rx="13.5"/>
    <line class="knuckle" x1="119" y1="150" x2="146" y2="150"/>
    <line class="knuckle" x1="119" y1="185" x2="146" y2="185"/>
  </g>
  <g class="finger" data-finger="middle">
    <rect x="152" y="95" width="27" height="127" rx="13.5"/>
    <line class="knuckle" x1="152" y1="135" x2="179" y2="135"/>
    <line class="knuckle" x1="152" y1="175" x2="179" y2="175"/>
  </g>
  <g class="finger" data-finger="index">
    <rect x="185" y="118" width="27" height="104" rx="13.5"/>
    <line class="knuckle" x1="185" y1="152" x2="212" y2="152"/>
    <line class="knuckle" x1="185" y1="187" x2="212" y2="187"/>
  </g>
  <g class="finger" data-finger="thumb" transform="rotate(48 208 258)">
    <rect x="195" y="190" width="30" height="80" rx="15"/>
    <line class="knuckle" x1="195" y1="228" x2="225" y2="228"/>
  </g>
</svg>
`;
 
const FINGER_LABELS = {
  thumb: "Thumb",
  index: "Index Finger",
  middle: "Middle Finger",
  ring: "Ring Finger",
  pinky: "Pinky Finger"
};
 
/* ---------- inject the hand SVG into every container ---------- */
document.querySelectorAll(".hand-svg-container").forEach(container => {
  container.innerHTML = HAND_SVG;
});
 
/* ---------- state ---------- */
let selectedHand = null;   // "left" | "right"
let selectedFinger = null; // "thumb" | "index" | ...
 
/* ---------- elements ---------- */
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const dots = document.querySelectorAll(".dot");
const handOptions = document.querySelectorAll(".hand-option");
const bigHandContainer = document.getElementById("bigHandContainer");
const backBtn = document.getElementById("backBtn");
const continueBtn = document.getElementById("continueBtn");
 
/* create the floating tooltip + badge once, reused for step 2 */
const tooltip = document.createElement("div");
tooltip.className = "finger-tooltip";
const badge = document.createElement("div");
badge.className = "finger-badge";
badge.textContent = "✓";
document.querySelector(".big-hand-wrap").append(tooltip, badge);
 
/* =========================================================
   STEP 1 -> STEP 2 : choose a hand
   ========================================================= */
handOptions.forEach(option => {
  option.addEventListener("click", () => {
    selectedHand = option.dataset.hand; // "left" or "right"
 
    handOptions.forEach(o => o.classList.remove("selected"));
    option.classList.add("selected");
 
    // small delay so the user sees the highlight/glow before we transition
    setTimeout(() => goToStep2(selectedHand), 350);
  });
});
 
function goToStep2(hand) {
  // build the big hand, mirrored if "left"
  bigHandContainer.classList.toggle("mirror", hand === "left");
  bigHandContainer.innerHTML = HAND_SVG;
 
  attachFingerEvents();
 
  step1.classList.add("hidden");
  step2.classList.remove("hidden");
  dots[0].classList.remove("active");
  dots[1].classList.add("active");
 
  selectedFinger = null;
  continueBtn.disabled = true;
  tooltip.classList.remove("visible");
  badge.classList.remove("visible");
}
 
/* =========================================================
   STEP 2 : choose a finger
   ========================================================= */
function attachFingerEvents() {
  const fingers = bigHandContainer.querySelectorAll(".finger");
 
  fingers.forEach(finger => {
    finger.addEventListener("mouseenter", () => showTooltip(finger));
    finger.addEventListener("mouseleave", () => {
      if (!finger.classList.contains("selected")) hideTooltipIfNoSelection();
    });
 
    finger.addEventListener("click", () => {
      fingers.forEach(f => f.classList.remove("selected"));
      finger.classList.add("selected");
      selectedFinger = finger.dataset.finger;
 
      showTooltip(finger);
      showBadge(finger);
 
      continueBtn.disabled = false;
    });
  });
}
 
function showTooltip(fingerEl) {
  const wrapRect = document.querySelector(".big-hand-wrap").getBoundingClientRect();
  const fingerRect = fingerEl.getBoundingClientRect();
 
  const x = fingerRect.left + fingerRect.width / 2 - wrapRect.left;
  const y = fingerRect.top - wrapRect.top;
 
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
  tooltip.textContent = FINGER_LABELS[fingerEl.dataset.finger];
  tooltip.classList.add("visible");
}
 
function hideTooltipIfNoSelection() {
  if (!selectedFinger) tooltip.classList.remove("visible");
  else {
    const selectedEl = bigHandContainer.querySelector(".finger.selected");
    if (selectedEl) showTooltip(selectedEl);
  }
}
 
function showBadge(fingerEl) {
  const wrapRect = document.querySelector(".big-hand-wrap").getBoundingClientRect();
  const fingerRect = fingerEl.getBoundingClientRect();
 
  const x = fingerRect.left + fingerRect.width / 2 - wrapRect.left;
  const y = fingerRect.top - wrapRect.top + 6;
 
  badge.style.left = `${x}px`;
  badge.style.top = `${y}px`;
  badge.classList.add("visible");
}
 
/* =========================================================
   BACK / CONTINUE
   ========================================================= */
backBtn.addEventListener("click", () => {
  step2.classList.add("hidden");
  step1.classList.remove("hidden");
  dots[1].classList.remove("active");
  dots[0].classList.add("active");
 
  handOptions.forEach(o => o.classList.remove("selected"));
  selectedHand = null;
});
 
continueBtn.addEventListener("click", () => {
  goToDashboard();
});
 
/* =========================================================
   ICONS (small inline SVGs, no external libraries needed)
   ========================================================= */
const ICONS = {
  user: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>`,
  back: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
  light: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.3 1 2.5h6c0-1.2.4-1.9 1-2.5A6 6 0 0 0 12 3z"/></svg>`,
  mode: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>`,
  grip: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11V7a2 2 0 0 1 4 0M10 10.5V5a2 2 0 0 1 4 0v5.5M14 10.5V6a2 2 0 0 1 4 0v7"/><path d="M18 13v-1a2 2 0 0 1 4 0v4a6 6 0 0 1-6 6h-2c-2.8 0-4.5-1-6-3l-3-4.5c-.6-1 0-2.3 1.3-2.3.5 0 1 .3 1.3.7L9 15"/></svg>`,
  sensitivity: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h3l2-7 4 14 3-10 2 3h6"/></svg>`,
  connection: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5l11 11L12 22V2l5.5 5.5-11 11"/></svg>`,
  calibration: `<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.5 0 4.7 1 6.3 2.7M21 3v6h-6"/></svg>`
};
 
/* =========================================================
   DASHBOARD STATE
   ========================================================= */
const state = {
  battery: 82,
  lightOn: false,
  mode: "normal",       // normal | typing | food
  grip: 3,               // 1-5
  sensitivity: 3,        // 1-5
  connected: true,
  lastCalibration: "Not yet calibrated"
};
 
const MODES = [
  { id: "normal", label: "Normal Mode", icon: ICONS.mode },
  { id: "typing", label: "Typing Mode", icon: ICONS.mode },
  { id: "food",   label: "Food Mode",   icon: ICONS.mode }
];
 
const CARD_DEFS = [
  { id: "light",       title: "Light",       icon: ICONS.light,       sub: () => (state.lightOn ? "On" : "Off") },
  { id: "mode",        title: "Mode",        icon: ICONS.mode,        sub: () => MODES.find(m => m.id === state.mode).label },
  { id: "grip",        title: "Grip Strength", icon: ICONS.grip,      sub: () => `Level ${state.grip}` },
  { id: "sensitivity", title: "Sensitivity", icon: ICONS.sensitivity, sub: () => `Level ${state.sensitivity}` },
  { id: "connection",  title: "Connection",  icon: ICONS.connection,  sub: () => (state.connected ? "Connected" : "Disconnected") },
  { id: "calibration", title: "Calibration", icon: ICONS.calibration, sub: () => state.lastCalibration }
];
 
/* fill in the profile/back icons */
document.getElementById("userBtn").innerHTML = ICONS.user;
document.getElementById("settingsBackBtn").innerHTML = ICONS.back;
 
const cardsGrid = document.getElementById("cardsGrid");
const sheetOverlay = document.getElementById("sheetOverlay");
const sheetTitle = document.getElementById("sheetTitle");
const sheetBody = document.getElementById("sheetBody");
const sheetClose = document.getElementById("sheetClose");
const batteryFill = document.getElementById("batteryFill");
const batteryPercent = document.getElementById("batteryPercent");
 
function renderCards() {
  cardsGrid.innerHTML = "";
  CARD_DEFS.forEach(def => {
    const card = document.createElement("div");
    card.className = "dash-card" + (def.id === "light" && state.lightOn ? " on" : "");
    card.dataset.card = def.id;
    card.innerHTML = `
      <div class="dash-card-icon">${def.icon}</div>
      <div class="dash-card-title">${def.title}</div>
      <div class="dash-card-sub">${def.sub()}</div>
      ${def.id === "light" ? '<div class="toggle-switch"></div>' : ""}
    `;
    card.addEventListener("click", () => handleCardClick(def.id));
    cardsGrid.appendChild(card);
  });
}
 
function updateBatteryUI() {
  batteryFill.style.width = `${state.battery}%`;
  batteryPercent.textContent = `${state.battery}%`;
  const infoBattery = document.getElementById("infoBattery");
  if (infoBattery) infoBattery.textContent = `${state.battery}%`;
}
 
/* =========================================================
   CARD CLICK ROUTER
   ========================================================= */
function handleCardClick(id) {
  if (id === "light") {
    state.lightOn = !state.lightOn;
    renderCards();
    return;
  }
  if (id === "mode") return openModeSheet();
  if (id === "grip") return openSliderSheet("Grip Strength", "grip", 1, 5);
  if (id === "sensitivity") return openSliderSheet("Sensitivity", "sensitivity", 1, 5);
  if (id === "connection") return openConnectionSheet();
  if (id === "calibration") return openCalibrationSheet();
}
 
/* ---------- generic sheet open/close ---------- */
function openSheet(title, bodyHTML) {
  sheetTitle.textContent = title;
  sheetBody.innerHTML = bodyHTML;
  sheetOverlay.classList.add("visible");
}
 
function closeSheet() {
  sheetOverlay.classList.remove("visible");
}
 
sheetClose.addEventListener("click", closeSheet);
sheetOverlay.addEventListener("click", e => {
  if (e.target === sheetOverlay) closeSheet();
});
 
/* ---------- Mode sheet ---------- */
function openModeSheet() {
  const bodyHTML = MODES.map(m => `
    <div class="mode-option ${m.id === state.mode ? "selected" : ""}" data-mode="${m.id}">
      <div class="mode-option-icon">${m.icon}</div>
      <div class="mode-option-text">${m.label}</div>
    </div>
  `).join("");
  openSheet("Select Mode", bodyHTML);
 
  sheetBody.querySelectorAll(".mode-option").forEach(opt => {
    opt.addEventListener("click", () => {
      state.mode = opt.dataset.mode;
      sheetBody.querySelectorAll(".mode-option").forEach(o => o.classList.remove("selected"));
      opt.classList.add("selected");
      renderCards();
    });
  });
}
 
/* ---------- Grip / Sensitivity slider sheet ---------- */
function openSliderSheet(title, key, min, max) {
  const bodyHTML = `
    <div class="slider-value" id="sliderValue">${state[key]}</div>
    <div class="slider-row">
      <input type="range" id="sliderInput" min="${min}" max="${max}" step="1" value="${state[key]}">
    </div>
  `;
  openSheet(title, bodyHTML);
 
  const input = document.getElementById("sliderInput");
  const valueEl = document.getElementById("sliderValue");
  input.addEventListener("input", () => {
    valueEl.textContent = input.value;
    state[key] = Number(input.value);
    renderCards();
  });
}
 
/* ---------- Connection sheet ---------- */
function openConnectionSheet() {
  const bodyHTML = `
    <p class="sheet-status-text">Status: <strong>${state.connected ? "Connected" : "Disconnected"}</strong></p>
    <button class="sheet-action-btn" id="reconnectBtn">${state.connected ? "Disconnect" : "Reconnect"}</button>
  `;
  openSheet("Connection", bodyHTML);
 
  document.getElementById("reconnectBtn").addEventListener("click", () => {
    state.connected = !state.connected;
    renderCards();
    openConnectionSheet();
  });
}
 
/* ---------- Calibration sheet ---------- */
function openCalibrationSheet() {
  const bodyHTML = `
    <p class="sheet-status-text">${state.lastCalibration}</p>
    <div class="progress-bar-track"><div class="progress-bar-fill" id="calFill"></div></div>
    <button class="sheet-action-btn" id="calibrateBtn">Start Calibration</button>
  `;
  openSheet("Calibration", bodyHTML);
 
  document.getElementById("calibrateBtn").addEventListener("click", () => {
    const fill = document.getElementById("calFill");
    fill.style.width = "100%";
    setTimeout(() => {
      state.lastCalibration = "Last calibrated: just now";
      renderCards();
      openCalibrationSheet();
    }, 1650);
  });
}
 
/* =========================================================
   NAVIGATION: onboarding -> dashboard -> profile
   ========================================================= */
function goToDashboard() {
  document.getElementById("step2").classList.add("hidden");
  document.getElementById("progress").classList.add("hidden");
  document.getElementById("step3").classList.remove("hidden");
 
  const handLabel = selectedHand === "left" ? "Left Hand" : "Right Hand";
  const fingerLabel = FINGER_LABELS[selectedFinger];
  document.getElementById("topbarHandLabel").textContent = handLabel;
  document.getElementById("topbarFingerLabel").textContent = fingerLabel;
  document.getElementById("profileHandFinger").textContent = `${handLabel} · ${fingerLabel}`;
 
  updateBatteryUI();
  renderCards();
}
 
document.getElementById("userBtn").addEventListener("click", () => {
  document.getElementById("step3").classList.add("hidden");
  document.getElementById("step4").classList.remove("hidden");
});
 
document.getElementById("settingsBackBtn").addEventListener("click", () => {
  document.getElementById("step4").classList.add("hidden");
  document.getElementById("step3").classList.remove("hidden");
});
 
document.getElementById("changeHandBtn").addEventListener("click", () => {
  document.getElementById("step4").classList.add("hidden");
  document.getElementById("step3").classList.add("hidden");
  document.getElementById("step2").classList.add("hidden");
  document.getElementById("step1").classList.remove("hidden");
  document.getElementById("progress").classList.remove("hidden");
 
  handOptions.forEach(o => o.classList.remove("selected"));
  selectedHand = null;
  selectedFinger = null;
});
 
