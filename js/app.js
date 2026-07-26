// js/app.js — Main Application Controller for GlycoDobble

const _VALID_LANGS = ["cs", "en", "de", "fr"];

function getLanguageFromURL() {
  const hashRaw = window.location.hash || "";
  if (hashRaw) {
    let hashClean = hashRaw.replace(/^#\/?/, '').split('?')[0].split('/')[0].trim().toLowerCase();
    if (hashClean.startsWith("lang=")) {
      hashClean = hashClean.replace("lang=", "");
    }
    if (hashClean === "cz") hashClean = "cs";
    if (_VALID_LANGS.includes(hashClean)) {
      return hashClean;
    }
  }

  const searchParams = new URLSearchParams(window.location.search);
  let urlLang = searchParams.get("lang");
  if (!urlLang) {
    for (const lang of ["cs", "cz", "en", "de", "fr"]) {
      if (searchParams.has(lang)) {
        urlLang = lang;
        break;
      }
    }
  }
  if (urlLang) {
    urlLang = urlLang.trim().toLowerCase();
    if (urlLang === "cz") urlLang = "cs";
    if (_VALID_LANGS.includes(urlLang)) {
      return urlLang;
    }
  }

  const path = window.location.pathname.toLowerCase();
  for (const lang of ["en", "de", "fr", "cs", "cz"]) {
    if (path.includes("/" + lang + "/") || path.endsWith("/" + lang)) {
      return lang === "cz" ? "cs" : lang;
    }
  }

  return null;
}

function resolveInitialLanguage(storageKey) {
  const urlLang = getLanguageFromURL();
  if (urlLang) {
    localStorage.setItem(storageKey, urlLang);
    return urlLang;
  }
  const storedLang = localStorage.getItem(storageKey);
  if (storedLang && _VALID_LANGS.includes(storedLang)) {
    return storedLang;
  }
  return "cs";
}

window.currentLang = resolveInitialLanguage("glyco_dobble_lang");
window.currentGlycoVersion = localStorage.getItem("glyco_dobble_version") || "extended"; // basic (q=3), extended (q=4), complete (q=7)
const TRANSLATIONS = {
  cs: {
    tab_home: "Úvod", tab_encyclopedia: "Encyklopedie", tab_game: "Tréninková Hra", tab_generator: "Generátor Karet",
    hero_title: "Glyco-Dobble se sacharidy",
    hero_desc: "Interaktivní trenažér a generátor karet hry Dobble pro glykonomiku. Poznávejte monosacharidy, disacharidy a oficiální barevné <strong>SNFG symboly</strong>!",
    hero_btn_play: "Hrát Hru", hero_btn_print: "Tisknout Karty",
    datasets_title: "Dostupné verze balíčků a datasetů",
    ds_g3_tag: "q = 3 (13 sacharidů)", ds_g3_title: "1. Základní sada", ds_g3_desc: "Úvodní výuková sada pro seznámení se základními hexosami, pentosami, aminocukry a běžnými disacharidy.",
    ds_g4_tag: "q = 4 (21 sacharidů)", ds_g4_title: "2. Rozšířená sada", ds_g4_desc: "Rozšířený výukový balíček doplňující N-acetylované deriváty, sialovou kyselinu Neu5Ac a deoxy-cukry.",
    ds_g5_tag: "q = 5 (31 sacharidů)", ds_g5_title: "3. Pokročilá sada", ds_g5_desc: "Pokročilý trenažér glykobiologie pokrývající vzácné sialové kyseliny, iduronové kyseliny a stereoisomery hexos.",
    ds_g7_tag: "q = 7 (57 sacharidů)", ds_g7_title: "4. SNFG Atlas", ds_g7_desc: "Kompletní oficiální konsenzuální standard SNFG (Symbol Nomenclature for Glycans) s 57 barevnými geometrickými symboly.",
    ds_includes: "Klíčové cukry:",
    deck_version_label: "Verze balíčku",
    gen_ver_q3: "Základní (q=3)", gen_ver_q4: "Rozšířený (q=4)", gen_ver_q5: "Pokročilý (q=5)", gen_ver_q7: "SNFG Atlas (q=7)",
    ver_basic: "Základní (q=3, 13 cukrů)", ver_extended: "Rozšířený (q=4, 21 cukrů)", ver_complete: "SNFG Atlas (q=7, 57 cukrů)",
    feat_math_title: "Dobble",
    feat_math_desc: "Základním principem hry je, že libovolné dvě karty v balíčku sdílejí <strong>přesně jeden</strong> společný prvek. Úkolem hráčů je tuto shodu najít a pojmenovat dříve než soupeři!",
    search_placeholder: "Hledat podle názvu, zkratky nebo vzorce...", filter_all: "Všechny",
    btn_print: "Tisknout sadu karet", preview_title: "Náhled karet", btn_regenerate: "Přegenerovat sady",
    footer_text: "<p>&copy; 2026 Glyco-Dobble. Součást <a href=\"https://karelberka.github.io/bio-dobble/\" style=\"color: var(--primary); font-weight: 700;\">BioDobble Portal</a>. Autor: <a href=\"https://karelberka.github.io\" target=\"_blank\" rel=\"noopener\" style=\"color: var(--primary); font-weight: 700; text-decoration: none;\">Karel Berka</a>. <a href=\"https://github.com/KarelBerka/glyco-dobble\" target=\"_blank\" rel=\"noopener\" style=\"color: var(--primary); font-weight: 700; text-decoration: none;\">GitHub</a>.</p>"
  },
  en: {
    tab_home: "Home", tab_encyclopedia: "Encyclopedia", tab_game: "Training Game", tab_generator: "Card Generator",
    hero_title: "Glyco-Dobble with Sugars",
    hero_desc: "Interactive card generator and training deck simulator for glycomics. Practice recognizing monosaccharides, disaccharides, and official colorful <strong>SNFG symbols</strong>!",
    hero_btn_play: "Play Game", hero_btn_print: "Print Cards",
    datasets_title: "Available Decks & Datasets",
    ds_g3_tag: "q = 3 (13 sugars)", ds_g3_title: "1. Basic Deck", ds_g3_desc: "Entry-level training deck covering primary hexoses, pentoses, amino sugars, and common disaccharides.",
    ds_g4_tag: "q = 4 (21 sugars)", ds_g4_title: "2. Extended Deck", ds_g4_desc: "Expanded learning deck adding N-acetylated derivatives, sialic acid Neu5Ac, and deoxy-sugars.",
    ds_g5_tag: "q = 5 (31 sugars)", ds_g5_title: "3. Advanced Deck", ds_g5_desc: "Advanced glycobiology deck featuring rare sialic acids, iduronic acids, and hexose stereoisomers.",
    ds_g7_tag: "q = 7 (57 sugars)", ds_g7_title: "4. SNFG Atlas", ds_g7_desc: "Full official SNFG consensus standard (Symbol Nomenclature for Glycans) with 57 geometric colored symbols.",
    ds_includes: "Key sugars:",
    deck_version_label: "Deck Version",
    gen_ver_q3: "Basic (q=3)", gen_ver_q4: "Extended (q=4)", gen_ver_q5: "Advanced (q=5)", gen_ver_q7: "SNFG Atlas (q=7)",
    ver_basic: "Basic (q=3, 13 sugars)", ver_extended: "Extended (q=4, 21 sugars)", ver_complete: "SNFG Atlas (q=7, 57 sugars)",
    feat_math_title: "Dobble",
    feat_math_desc: "The core principle of Dobble is that any two cards in the deck share <strong>exactly one</strong> matching item. Players race to find and name the matching symbol faster than opponents!",
    search_placeholder: "Search by name, code, or formula...", filter_all: "All",
    btn_print: "Print Card Deck", preview_title: "Card Preview", btn_regenerate: "Regenerate Decks",
    footer_text: "<p>&copy; 2026 Glyco-Dobble. Part of <a href=\"https://karelberka.github.io/bio-dobble/\" style=\"color: var(--primary); font-weight: 700;\">BioDobble Portal</a>. Author: <a href=\"https://karelberka.github.io\" target=\"_blank\" rel=\"noopener\" style=\"color: var(--primary); font-weight: 700; text-decoration: none;\">Karel Berka</a>. <a href=\"https://github.com/KarelBerka/glyco-dobble\" target=\"_blank\" rel=\"noopener\" style=\"color: var(--primary); font-weight: 700; text-decoration: none;\">GitHub</a>.</p>"
  },
  de: {
    tab_home: "Startseite", tab_encyclopedia: "Enzyklopädie", tab_game: "Trainingsspiel", tab_generator: "Kartengenerator",
    hero_title: "Glyco-Dobble mit Zuckern",
    hero_desc: "Interaktiver Kartengenerator und Trainingssimulator für die Glykomik.",
    hero_btn_play: "Spiel starten", hero_btn_print: "Karten drucken",
    datasets_title: "Verfügbare Decks & Datensätze",
    ds_g3_tag: "q = 3 (13 Zucker)", ds_g3_title: "1. Basis-Deck", ds_g3_desc: "Einsteigerdeck für wichtige Hexosen, Pentosen, Aminozucker und Disaccharide.",
    ds_g4_tag: "q = 4 (21 Zucker)", ds_g4_title: "2. Erweitertes Deck", ds_g4_desc: "Erweitertes Lern-Deck mit N-acetylierten Derivaten und Sialinsäure Neu5Ac.",
    ds_g5_tag: "q = 5 (31 Zucker)", ds_g5_title: "3. Fortgeschrittenes Deck", ds_g5_desc: "Fortgeschrittenes Deck mit seltenen Sialinsäuren und Hexose-Stereoisomeren.",
    ds_g7_tag: "q = 7 (57 Zucker)", ds_g7_title: "4. SNFG Atlas", ds_g7_desc: "Vollständiger offizieller SNFG-Standard mit 57 farbigen geometrischen Symbolen.",
    ds_includes: "Wichtige Zucker:",
    deck_version_label: "Deck-Version",
    gen_ver_q3: "Basis (q=3)", gen_ver_q4: "Erweitert (q=4)", gen_ver_q5: "Fortgeschritten (q=5)", gen_ver_q7: "SNFG Atlas (q=7)",
    ver_basic: "Basis (q=3, 13 Zucker)", ver_extended: "Erweitert (q=4, 21 Zucker)", ver_complete: "SNFG Atlas (q=7, 57 Zucker)",
    feat_math_title: "Dobble",
    feat_math_desc: "Das Grundprinzip des Spiels ist, dass zwei beliebige Karten im Deck <strong>genau ein</strong> gemeinsames Symbol teilen. Wer die Übereinstimmung zuerst findet, gewinnt!",
    search_placeholder: "Suchen nach Name, Code oder Formel...", filter_all: "Alle",
    btn_print: "Kartensatz drucken", preview_title: "Kartenvorschau", btn_regenerate: "Decks neu generieren",
    footer_text: "<p>&copy; 2026 Glyco-Dobble. Teil von <a href=\"https://karelberka.github.io/bio-dobble/\" style=\"color: var(--primary); font-weight: 700;\">BioDobble Portal</a>. Autor: <a href=\"https://karelberka.github.io\" target=\"_blank\" rel=\"noopener\" style=\"color: var(--primary); font-weight: 700; text-decoration: none;\">Karel Berka</a>. <a href=\"https://github.com/KarelBerka/glyco-dobble\" target=\"_blank\" rel=\"noopener\" style=\"color: var(--primary); font-weight: 700; text-decoration: none;\">GitHub</a>.</p>"
  },
  fr: {
    tab_home: "Accueil", tab_encyclopedia: "Encyclopédie", tab_game: "Jeu d'entraînement", tab_generator: "Générateur de cartes",
    hero_title: "Glyco-Dobble avec les glucides",
    hero_desc: "Générateur de cartes interactif et entraîneur pour la glycobiologie.",
    hero_btn_play: "Jouer", hero_btn_print: "Imprimer les cartes",
    datasets_title: "Jeux de données disponibles",
    ds_g3_tag: "q = 3 (13 sucres)", ds_g3_title: "1. Jeu de base", ds_g3_desc: "Jeu d'initiation couvrant les hexoses, pentoses et disaccharides principaux.",
    ds_g4_tag: "q = 4 (21 sucres)", ds_g4_title: "2. Jeu étendu", ds_g4_desc: "Jeu étendu ajoutant les dérivés N-acétylés et l'acide sialique Neu5Ac.",
    ds_g5_tag: "q = 5 (31 sucres)", ds_g5_title: "3. Jeu avancé", ds_g5_desc: "Jeu avancé avec acides sialiques rares et stéréoisomères d'hexoses.",
    ds_g7_tag: "q = 7 (57 sucres)", ds_g7_title: "4. SNFG Atlas", ds_g7_desc: "Standard officiel SNFG complet avec 57 symboles géométriques colorés.",
    ds_includes: "Sucres clés :",
    deck_version_label: "Version du jeu",
    gen_ver_q3: "De base (q=3)", gen_ver_q4: "Étendu (q=4)", gen_ver_q5: "Avancé (q=5)", gen_ver_q7: "SNFG Atlas (q=7)",
    ver_basic: "De base (q=3, 13 sucres)", ver_extended: "Étendu (q=4, 21 sucres)", ver_complete: "SNFG Atlas (q=7, 57 sucres)",
    feat_math_title: "Dobble",
    feat_math_desc: "Le principe fondamental du jeu est que deux cartes quelconques du paquet partagent <strong>exactement un</strong> symbole commun. Trouvez la correspondance avant vos adversaires !",
    search_placeholder: "Rechercher par nom, code...", filter_all: "Tous",
    btn_print: "Imprimer le jeu", preview_title: "Aperçu des cartes", btn_regenerate: "Régénérer",
    footer_text: "<p>&copy; 2026 Glyco-Dobble. Fait partie de <a href=\"https://karelberka.github.io/bio-dobble/\" style=\"color: var(--primary); font-weight: 700;\">BioDobble Portal</a>. Auteur: <a href=\"https://karelberka.github.io\" target=\"_blank\" rel=\"noopener\" style=\"color: var(--primary); font-weight: 700; text-decoration: none;\">Karel Berka</a>. <a href=\"https://github.com/KarelBerka/glyco-dobble\" target=\"_blank\" rel=\"noopener\" style=\"color: var(--primary); font-weight: 700; text-decoration: none;\">GitHub</a>.</p>"
  }
};

let activeGameInstance = null;
let generatedDeck = [];

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initVersionSelector();
  initTabs();
  initLanguage();
  initEncyclopedia();
  initGenerator();
  renderHeroCards();

  activeGameInstance = new window.GlycoDobbleGame("game-container");
  activeGameInstance.init();
});

function initTheme() {
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("glyco_dobble_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", newTheme);
      localStorage.setItem("glyco_dobble_theme", newTheme);
    });
  }
}

function initVersionSelector() {
  document.querySelectorAll(".version-btn").forEach(btn => {
    if (btn.getAttribute("data-version") === window.currentGlycoVersion) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
    btn.addEventListener("click", () => {
      document.querySelectorAll(".version-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      window.currentGlycoVersion = btn.getAttribute("data-version");
      localStorage.setItem("glyco_dobble_version", window.currentGlycoVersion);

      renderEncyclopedia("all", "");
      renderHeroCards();
      if (document.getElementById("generator-tab").classList.contains("active")) {
        renderGeneratorPreview(true);
      }
      if (activeGameInstance) activeGameInstance.updateLang();
    });
  });
}

function applyLanguageChange(newLang) {
  if (!_VALID_LANGS.includes(newLang)) return;
  window.currentLang = newLang;
  localStorage.setItem("glyco_dobble_lang", window.currentLang);
  document.documentElement.setAttribute("lang", window.currentLang);

  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) langToggle.value = window.currentLang;

  translatePage();
  renderEncyclopedia("all", "");
  renderHeroCards();
  updateGenVersionDetails();
  if (activeGameInstance) activeGameInstance.updateLang();
}

function initLanguage() {
  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.value = window.currentLang;
    langToggle.addEventListener("change", () => {
      applyLanguageChange(langToggle.value);
    });
  }

  translatePage();

  window.addEventListener("hashchange", () => {
    const urlLang = getLanguageFromURL();
    if (urlLang && urlLang !== window.currentLang) {
      applyLanguageChange(urlLang);
    }
  });
}

function translatePage() {
  const lang = window.currentLang;
  const dict = TRANSLATIONS[lang] || TRANSLATIONS["en"];
  document.querySelectorAll("[data-translate]").forEach(el => {
    const key = el.getAttribute("data-translate");
    if (dict[key]) el.innerHTML = dict[key];
  });
}

function initTabs() {
  window.switchTab = function(tabId) {
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    const activeBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
    if (activeBtn) activeBtn.classList.add("active");
    const activeContent = document.getElementById(tabId);
    if (activeContent) activeContent.classList.add("active");

    if (tabId === "generator-tab") renderGeneratorPreview(true);
  };

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
  });
}

function initEncyclopedia() {
  const searchInput = document.getElementById("ref-search");
  const filterBtns = document.querySelectorAll("#ref-filters .filter-btn");

  renderEncyclopedia("all", "");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      const activeFilter = document.querySelector("#ref-filters .filter-btn.active")?.getAttribute("data-filter") || "all";
      renderEncyclopedia(activeFilter, query);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
      renderEncyclopedia(filter, query);
    });
  });
}

function renderEncyclopedia(filter, query) {
  const grid = document.getElementById("ref-grid");
  if (!grid) return;
  grid.innerHTML = "";
  const lang = window.currentLang;
  const sugars = getSugarsForVersion(window.currentGlycoVersion);

  const filtered = sugars.filter(s => {
    if (filter !== "all" && s.group !== filter) return false;
    if (query) {
      return (
        s.name.toLowerCase().includes(query) ||
        s.engName.toLowerCase().includes(query) ||
        s.code3.toLowerCase().includes(query) ||
        s.formula.toLowerCase().includes(query)
      );
    }
    return true;
  });

  filtered.forEach(s => {
    const clean_code = s.code3.toLowerCase().replace("(", "_").replace(")", "_").replace(":", "_").replace("/", "_");
    const card = document.createElement("div");
    card.className = "sugar-card";
    card.innerHTML = `
      <div class="sugar-header">
        <div class="sugar-title">
          <span class="sugar-cz-name">${getSugarName(s, lang)}</span>
          <span class="sugar-eng-name">${s.engName}</span>
        </div>
        <span class="sugar-badge">${s.code3}</span>
      </div>
      <div class="sugar-previews">
        <div class="snfg-icon" title="SNFG barevný symbol">${renderSNFGToSVG(s.snfg, 44, 44)}</div>
        <div title="2D Haworthova projekce">${renderStructureToSVG(s.structure, 80, 80)}</div>
        <div title="3D PyMOL model"><img src="assets/structures/${clean_code}.png" style="width:80px;height:80px;object-fit:contain;" onerror="this.style.display='none'"></div>
      </div>
      <div style="font-size: 0.85rem; color: var(--text-muted);">
        <strong>Vzorec:</strong> ${s.formula}<br>
        <strong>SMILES:</strong> <span style="font-family: monospace; font-size: 0.75rem;">${s.smiles}</span>
      </div>
      <p style="font-size: 0.85rem; line-height: 1.4;">${s.desc}</p>
    `;
    grid.appendChild(card);
  });
}

function updateGenVersionDetails() {
  const genQSelect = document.getElementById("gen-q-select");
  const detailsEl = document.getElementById("gen-q-details");
  if (!genQSelect || !detailsEl) return;

  const val = genQSelect.value;
  const lang = window.currentLang || "cs";

  const detailsMap = {
    "3": {
      cs: "13 sacharidů • 13 karet • 4 symboly na kartě",
      en: "13 sugars • 13 cards • 4 items per card",
      de: "13 Zucker • 13 Karten • 4 Symbole pro Karte",
      fr: "13 sucres • 13 cartes • 4 symboles par carte"
    },
    "4": {
      cs: "21 sacharidů • 21 karet • 5 symbolů na kartě",
      en: "21 sugars • 21 cards • 5 items per card",
      de: "21 Zucker • 21 Karten • 5 Symbole pro Karte",
      fr: "21 sucres • 21 cartes • 5 symboles par carte"
    },
    "5": {
      cs: "31 sacharidů • 31 karet • 6 symbolů na kartě",
      en: "31 sugars • 31 cards • 6 items per card",
      de: "31 Zucker • 31 Karten • 6 Symbole pro Karte",
      fr: "31 sucres • 31 cartes • 6 symboles par carte"
    },
    "7": {
      cs: "57 sacharidů • 57 karet • 8 symbolů na kartě",
      en: "57 sugars • 57 cards • 8 items per card",
      de: "57 Zucker • 57 Karten • 8 Symbole pro Karte",
      fr: "57 sucres • 57 cartes • 8 symboles par carte"
    }
  };

  const info = detailsMap[val] || detailsMap["4"];
  detailsEl.textContent = info[lang] || info["cs"];
}

function initGenerator() {
  const regenerateBtn = document.getElementById("btn-regenerate-deck");
  const printBtn = document.getElementById("btn-print-deck");
  const genQSelect = document.getElementById("gen-q-select");
  const shapeSelect = document.getElementById("set-card-shape");
  const rotationCheckbox = document.getElementById("set-random-rotation");
  const diffRepsCheckbox = document.getElementById("set-guarantee-diff-reps");
  const cheatCheckbox = document.getElementById("set-show-cheat");

  if (regenerateBtn) regenerateBtn.addEventListener("click", () => renderGeneratorPreview(true));
  if (printBtn) printBtn.addEventListener("click", () => window.print());
  
  if (genQSelect) {
    updateGenVersionDetails();
    genQSelect.addEventListener("change", () => {
      window.currentGlycoVersion = genQSelect.value === "3" ? "basic" : (genQSelect.value === "7" ? "complete" : "extended");
      updateGenVersionDetails();
      renderGeneratorPreview(true);
    });
  }

  if (shapeSelect) shapeSelect.addEventListener("change", () => renderGeneratorPreview(false));
  if (rotationCheckbox) rotationCheckbox.addEventListener("change", () => renderGeneratorPreview(false));
  if (diffRepsCheckbox) diffRepsCheckbox.addEventListener("change", () => renderGeneratorPreview(true));
  if (cheatCheckbox) cheatCheckbox.addEventListener("change", () => renderGeneratorPreview(false));

  document.querySelectorAll(".set-rep-toggle").forEach(cb => {
    cb.addEventListener("change", () => renderGeneratorPreview(true));
  });
}

function getItemDimensions(k) {
  if (k >= 8) { // q=7 (8 items per card)
    return {
      scale: 0.72,
      snfgSize: 42,
      struct2dSize: 54,
      img3dSize: 60,
      textClass: "item-text item-text-small",
      code3Class: "item-code3 item-code3-small"
    };
  } else if (k === 6) { // q=5 (6 items per card)
    return {
      scale: 0.90,
      snfgSize: 54,
      struct2dSize: 72,
      img3dSize: 80,
      textClass: "item-text",
      code3Class: "item-code3"
    };
  } else { // k <= 5 (q=3, q=4)
    return {
      scale: 1.10,
      snfgSize: 68,
      struct2dSize: 92,
      img3dSize: 105,
      textClass: "item-text",
      code3Class: "item-code3"
    };
  }
}

function renderGeneratorPreview(recompute = true) {
  const grid = document.getElementById("generator-cards-grid");
  if (!grid) return;

  const currentVer = window.currentGlycoVersion || "extended";
  const q = currentVer === "basic" ? 3 : (currentVer === "complete" ? 7 : (currentVer === "advanced" || currentVer === "extended" ? 4 : 5));

  // Gather allowed representations
  const checkedBoxes = document.querySelectorAll(".set-rep-toggle:checked");
  let allowedReps = Array.from(checkedBoxes).map(cb => parseInt(cb.value));
  if (allowedReps.length === 0) {
    allowedReps = [0, 1, 2, 3, 4, 5];
    document.querySelectorAll(".set-rep-toggle").forEach((cb, idx) => { if (idx < 6) cb.checked = true; });
  }

  if (recompute || generatedDeck.length === 0) {
    const sugars = getSugarsForVersion(currentVer);
    const guaranteeDiff = document.getElementById("set-guarantee-diff-reps")?.checked !== false;
    generatedDeck = generateDobbleDeck(sugars, q, guaranteeDiff, allowedReps);
  }

  grid.innerHTML = "";
  const lang = window.currentLang;
  const k = q + 1;
  const dims = getItemDimensions(k);

  let positions = [];
  if (k === 4) positions = [{x:30,y:30},{x:70,y:30},{x:30,y:70},{x:70,y:70}];
  else if (k === 5) positions = [{x:50,y:50},{x:27,y:27},{x:73,y:27},{x:27,y:73},{x:73,y:73}];
  else if (k === 6) positions = [{x:50,y:25},{x:75,y:40},{x:75,y:70},{x:50,y:80},{x:25,y:70},{x:25,y:40}];
  else positions = [{x:50,y:50},{x:50,y:18},{x:78,y:30},{x:82,y:62},{x:64,y:82},{x:36,y:82},{x:18,y:62},{x:22,y:30}];

  const printLayoutSelect = document.getElementById("set-print-layout");
  const layoutVal = printLayoutSelect ? printLayoutSelect.value : "6";
  grid.setAttribute("data-layout", layoutVal);

  const isSquare = document.getElementById("set-card-shape") ? document.getElementById("set-card-shape").value === "square" : true;
  const rotateEnabled = document.getElementById("set-random-rotation") ? document.getElementById("set-random-rotation").checked === true : false;
  const showCheat = document.getElementById("set-show-cheat") ? document.getElementById("set-show-cheat").checked === true : false;

  grid.className = isSquare ? "cards-grid shape-square" : "cards-grid shape-circle";

  generatedDeck.forEach((cardData, idx) => {
    const card = document.createElement("div");
    card.className = `dobble-card ${isSquare ? 'square' : ''}`;

    let itemsHTML = "";
    cardData.items.forEach((item, posIdx) => {
      const pos = positions[posIdx] || {x:50,y:50};
      const s = item.symbol;
      const rep = item.repType;
      const rot = rotateEnabled ? Math.floor(Math.random() * 360) : 0;
      const scale = dims.scale;

      let content = "";
      // 0: Local Name, 1: Code3, 2: SNFG, 3: 2D, 4: 3D, 5: Formula, 6: SMILES
      if (rep === 0) content = `<span class="${dims.textClass}">${getSugarName(s, lang)}</span>`;
      else if (rep === 1) content = `<span class="${dims.code3Class}">${s.code3}</span>`;
      else if (rep === 2) content = renderSNFGToSVG(s.snfg, dims.snfgSize, dims.snfgSize);
      else if (rep === 3) content = renderStructureToSVG(s.structure, dims.struct2dSize, dims.struct2dSize);
      else if (rep === 4) {
        // Clean filename
        const clean_code = s.code3.toLowerCase().replace("(", "_").replace(")", "_").replace(":", "_").replace("/", "_");
        content = `<img src="assets/structures/${clean_code}.png" style="width:${dims.img3dSize}px;height:${dims.img3dSize}px;object-fit:contain;" onerror="this.style.display='none'">`;
      }
      else if (rep === 5) content = `<span class="item-condensed">${s.formula}</span>`;
      else content = `<span class="item-smiles">${s.smiles}</span>`;

      itemsHTML += `
        <div class="card-item" style="--x: ${pos.x}%; --y: ${pos.y}%; --scale: ${scale} ; --rot: ${rot}deg;">
          ${content}
        </div>
      `;
    });

    const labelPrefix = lang === "cs" ? "Karta" : (lang === "de" ? "Karte" : (lang === "fr" ? "Carte" : "Card"));
    let labelText = `${labelPrefix} ${idx + 1}`;
    if (showCheat) {
      const listNames = cardData.items.map(it => it.symbol.code3).join(", ");
      labelText += ` • ${listNames}`;
    }

    itemsHTML += `<span style="position: absolute; bottom: 8px; left: 0; right: 0; font-size: 0.6rem; text-align: center; color: var(--text-muted); pointer-events: none; padding: 0 10px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${labelText}</span>`;
    card.innerHTML = itemsHTML;
    grid.appendChild(card);
  });
}

/* --- Hero Showcase Cards --- */
function renderHeroCards() {
  const container1 = document.getElementById("hero-card-1");
  const container2 = document.getElementById("hero-card-2");
  if (!container1 || !container2) return;

  const currentVer = window.currentGlycoVersion || "extended";
  const pool = getSugarsForVersion(currentVer);
  const q = currentVer === "basic" ? 3 : (currentVer === "complete" ? 7 : 4);
  const tempDeck = generateDobbleDeck(pool, q, true, [0, 1, 2, 3, 4]);

  const cardA = tempDeck[0];
  const cardB = tempDeck[16] || tempDeck[1];
  const lang = window.currentLang || "cs";

  const k = cardA.items.length;
  let positions = [];
  if (k === 4) positions = [{x:30,y:30},{x:70,y:30},{x:30,y:70},{x:70,y:70}];
  else if (k === 5) positions = [{x:50,y:50},{x:27,y:27},{x:73,y:27},{x:27,y:73},{x:73,y:73}];
  else if (k === 6) positions = [{x:50,y:25},{x:75,y:40},{x:75,y:70},{x:50,y:80},{x:25,y:70},{x:25,y:40}];
  else positions = [{x:50,y:50},{x:50,y:20},{x:78,y:32},{x:82,y:62},{x:62,y:82},{x:38,y:82},{x:18,y:62},{x:22,y:32}];

  const buildHeroCardHTML = (cardData) => {
    let html = "";
    cardData.items.forEach((item, idx) => {
      const pos = positions[idx] || { x: 50, y: 50 };
      const s = item.symbol;
      const rep = item.repType;

      let content = "";
      let classes = "card-item";

      if (rep === 0) content = `<span class="item-text">${getSugarName(s, lang)}</span>`;
      else if (rep === 1) content = `<span class="item-code3">${s.code3}</span>`;
      else if (rep === 2) content = renderSNFGToSVG(s.snfg, 64, 64);
      else if (rep === 3) content = renderStructureToSVG(s.structure, 84, 84);
      else if (rep === 4) {
        const clean_code = s.code3.toLowerCase().replace("(", "_").replace(")", "_").replace(":", "_").replace("/", "_");
        content = `<img src="assets/structures/${clean_code}.png" style="width:96px;height:96px;object-fit:contain;" onerror="this.style.display='none'">`;
      } else content = `<span class="item-condensed">${s.formula}</span>`;

      const rot = (idx * 40) % 360;

      html += `
        <div class="${classes}" style="--x: ${pos.x}%; --y: ${pos.y}%; --scale: 1.1; --rot: ${rot}deg;">
          ${content}
        </div>
      `;
    });
    return html;
  };

  container1.innerHTML = buildHeroCardHTML(cardA);
  container2.innerHTML = buildHeroCardHTML(cardB);
}
