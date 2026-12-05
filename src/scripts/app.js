const $ = (id) => document.getElementById(id);
const CFG = $("typing-app").dataset;
const UI = JSON.parse($("ui-strings").textContent);
const CACHE_KEY = CFG.cache;

/* Theme */
const themeIcon = $("theme-icon");
const metaTheme = $("meta-theme-color");
const SUN = `<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>`;
const MOON = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;

function updateThemeUI(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#0b101b" : "#f4f6fb");
  themeIcon.innerHTML = theme === "dark" ? MOON : SUN;
}
updateThemeUI(document.documentElement.getAttribute("data-theme") || "light");

$("theme-btn").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  try { localStorage.setItem("softhindi_theme", next); } catch (e) {}
  updateThemeUI(next);
  showToast(next === "dark" ? UI.dark : UI.light);
});

/* Toast */
let toastTimer;
function showToast(msg) {
  const toast = $("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* Drawer */
const drawer = $("mobile-menu");
const drawerOverlay = $("drawer-overlay");
const openDrawer = () => { drawer.classList.add("open"); drawerOverlay.classList.add("open"); };
const closeDrawer = () => { drawer.classList.remove("open"); drawerOverlay.classList.remove("open"); };
$("menu-btn").addEventListener("click", openDrawer);
$("close-menu").addEventListener("click", closeDrawer);
drawerOverlay.addEventListener("click", closeDrawer);

/* Editor */
const editor = $("main-editor");
const wordCount = $("word-count");
const charCount = $("char-count");
const suggestionBar = $("suggestion-bar");
const langToggle = $("lang-toggle");

let isTransliterationEnabled = true;
let debounceTimer;
let currentSuggestions = [];
let currentWordContext = null;
let activeSuggestionIndex = 0;

function getCaretCoordinates(element, position) {
  const div = document.createElement("div");
  const style = window.getComputedStyle(element);
  div.style.whiteSpace = "pre-wrap";
  div.style.wordWrap = "break-word";
  div.style.position = "absolute";
  div.style.visibility = "hidden";
  ["boxSizing","width","height","paddingTop","paddingRight","paddingBottom","paddingLeft","fontStyle","fontWeight","fontSize","lineHeight","fontFamily","letterSpacing","wordSpacing","direction"]
    .forEach((p) => { div.style[p] = style[p]; });
  div.textContent = element.value.substring(0, position);
  const span = document.createElement("span");
  span.textContent = element.value.substring(position) || ".";
  div.appendChild(span);
  document.body.appendChild(div);
  const coords = {
    top: span.offsetTop - element.scrollTop,
    left: span.offsetLeft - element.scrollLeft,
    height: parseInt(style.lineHeight || style.fontSize),
  };
  document.body.removeChild(div);
  return coords;
}

function updateStats() {
  const val = editor.value;
  charCount.textContent = val.length;
  wordCount.textContent = val.trim().split(/\s+/).filter((x) => x.length > 0).length;
  try { localStorage.setItem(CACHE_KEY, val); } catch (e) {}
}

langToggle.addEventListener("change", (e) => {
  isTransliterationEnabled = e.target.checked;
  const apiStatus = $("api-status");
  const statusIcon = $("status-icon");
  const statusText = $("status-text");
  const lblEn = $("lbl-en");
  const lblHi = $("lbl-hi");

  if (isTransliterationEnabled) {
    apiStatus.className = "status-badge status-ready";
    statusIcon.innerHTML = `<polyline points="20 6 9 17 4 12"></polyline>`;
    statusText.textContent = CFG.activeText;
    lblEn.style.color = "var(--text-muted)";
    lblHi.style.color = "var(--accent)";
  } else {
    apiStatus.className = "status-badge status-en";
    statusIcon.innerHTML = `<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>`;
    statusText.textContent = "ENGLISH MODE";
    lblEn.style.color = "var(--accent)";
    lblHi.style.color = "var(--text-muted)";
    hideSuggestions();
  }
  editor.focus();
});

function getActiveWordContext() {
  const text = editor.value;
  const pos = editor.selectionStart;
  const delimiters = /[\s\n\.,\?!;:'"()[\]{}]/;
  let start = pos - 1;
  while (start >= 0 && !delimiters.test(text[start])) start--;
  start++;
  let end = pos;
  while (end < text.length && !delimiters.test(text[end])) end++;
  return { start, end, word: text.substring(start, end) };
}

function handleCursorMove() {
  if (!isTransliterationEnabled) return;
  const ctx = getActiveWordContext();
  if (ctx.word && /^[a-zA-Z]+$/.test(ctx.word)) {
    if (!currentWordContext || currentWordContext.word !== ctx.word || currentWordContext.start !== ctx.start) {
      currentWordContext = ctx;
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => fetchSuggestions(ctx.word, ctx), 45);
    }
  } else {
    hideSuggestions();
    currentWordContext = null;
  }
}

async function fetchSuggestions(word, ctxAtRequest) {
  try {
    const res = await fetch(`https://inputtools.google.com/request?text=${encodeURIComponent(word)}&itc=${CFG.itc}&num=5&cp=0&cs=1&ie=utf-8&oe=utf-8&app=demopage`);
    const data = await res.json();
    if (currentWordContext && currentWordContext.start !== ctxAtRequest.start) return;
    if (data[0] === "SUCCESS" && data[1] && data[1][0] && data[1][0][1]) {
      currentSuggestions = data[1][0][1];
      activeSuggestionIndex = 0;
      renderSuggestions(currentSuggestions);
    } else {
      hideSuggestions();
    }
  } catch (e) {
    hideSuggestions();
  }
}

function renderSuggestions(suggestions) {
  if (!suggestions || !suggestions.length) return hideSuggestions();
  suggestionBar.innerHTML = "";
  suggestions.forEach((sug, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sugg-item" + (i === 0 ? " active" : "");
    const label = document.createElement("span");
    label.textContent = sug;
    const num = document.createElement("span");
    num.className = "key-num";
    num.textContent = i + 1;
    btn.append(label, num);
    btn.addEventListener("mousedown", (e) => {
      e.preventDefault();
      replaceWord(sug, " ");
    });
    suggestionBar.appendChild(btn);
  });

  if (currentWordContext) {
    const coords = getCaretCoordinates(editor, currentWordContext.end);
    let left = coords.left + 16;
    let top = coords.top + coords.height + 22;
    if (left > editor.clientWidth - 220) left = Math.max(10, editor.clientWidth - 220);
    if (top > editor.clientHeight - 180) top = coords.top - 180;
    suggestionBar.style.left = `${left}px`;
    suggestionBar.style.top = `${top}px`;
  }
  suggestionBar.style.display = "flex";
}

function updateSuggestionHighlight() {
  suggestionBar.querySelectorAll(".sugg-item").forEach((item, i) => {
    item.classList.toggle("active", i === activeSuggestionIndex);
    if (i === activeSuggestionIndex) item.scrollIntoView({ block: "nearest" });
  });
}

function hideSuggestions() {
  suggestionBar.style.display = "none";
  currentSuggestions = [];
  activeSuggestionIndex = 0;
}

function replaceWord(newWord, trailingChar = "") {
  if (!currentWordContext) return;
  const t = editor.value, s = currentWordContext.start, e = currentWordContext.end;
  const replacement = newWord + trailingChar;
  editor.value = t.substring(0, s) + replacement + t.substring(e);
  editor.selectionStart = editor.selectionEnd = s + replacement.length;
  hideSuggestions();
  currentWordContext = null;
  updateStats();
}

editor.addEventListener("input", () => { handleCursorMove(); updateStats(); });
editor.addEventListener("click", handleCursorMove);

editor.addEventListener("keydown", (e) => {
  if (!isTransliterationEnabled || !currentSuggestions.length || !currentWordContext) return;

  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
    e.preventDefault();
    activeSuggestionIndex = (activeSuggestionIndex + 1) % currentSuggestions.length;
    updateSuggestionHighlight();
    return;
  }
  if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
    e.preventDefault();
    activeSuggestionIndex = (activeSuggestionIndex - 1 + currentSuggestions.length) % currentSuggestions.length;
    updateSuggestionHighlight();
    return;
  }
  if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    replaceWord(currentSuggestions[activeSuggestionIndex], " ");
    return;
  }
  const num = parseInt(e.key);
  if (num >= 1 && num <= currentSuggestions.length) {
    e.preventDefault();
    replaceWord(currentSuggestions[num - 1], " ");
    return;
  }
  if (e.key === "Escape") hideSuggestions();
});

/* Copy / Save / Clear */
function copyFullText() {
  if (!editor.value.trim()) return showToast(UI.empty);
  navigator.clipboard.writeText(editor.value).then(() => {
    showToast(UI.copied);
  }).catch(() => {
    editor.select();
    document.execCommand("copy");
    showToast(UI.copied);
  });
}

function downloadText() {
  if (!editor.value.trim()) return showToast(UI.nothingToSave);
  const blob = new Blob([editor.value], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `HindiText_${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast(UI.downloaded);
}

const confirmModal = $("confirm-modal");
function openClearModal() {
  if (editor.value.trim()) confirmModal.classList.add("open");
}

$("copy-btn").addEventListener("click", copyFullText);
$("download-btn").addEventListener("click", downloadText);
$("clear-btn").addEventListener("click", openClearModal);
$("modal-cancel").addEventListener("click", () => confirmModal.classList.remove("open"));
$("modal-confirm").addEventListener("click", () => {
  editor.value = "";
  updateStats();
  confirmModal.classList.remove("open");
  showToast(UI.cleared);
  editor.focus();
});

/* Language dropdown */
const langNav = $("lang-nav");
const langBtn = $("lang-btn");
function setLangMenu(open) {
  langNav.classList.toggle("open", open);
  langBtn.setAttribute("aria-expanded", String(open));
}
langBtn.addEventListener("click", (e) => { e.stopPropagation(); setLangMenu(!langNav.classList.contains("open")); });
document.addEventListener("click", (e) => { if (!langNav.contains(e.target)) setLangMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setLangMenu(false); });

/* Drawer actions (replaces inline onclick) */
document.querySelectorAll("#mobile-menu .nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    const action = link.dataset.action;
    if (action) e.preventDefault();
    if (action === "download") downloadText();
    if (action === "copy") copyFullText();
    if (action === "clear") openClearModal();
    closeDrawer();
  });
});

/* Restore saved text */
try {
  const saved = localStorage.getItem(CACHE_KEY);
  if (saved) { editor.value = saved; updateStats(); }
} catch (e) {}
