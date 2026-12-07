/* =====================================================================
   Escape Room "Nacht im Impressionismus" — Spiellogik
   Vanilla ES2017+, keine Abhängigkeiten.
   Touch-first, keine Hover-Abhängigkeit, State nur im Speicher.
   ===================================================================== */
"use strict";

// ----------------------------- Konfiguration -----------------------------
const SPIELDAUER_SEKUNDEN = 15 * 60; // 15 Minuten

// ----------------------------- Rätsel-Daten -----------------------------
// Station 1: Multiple Choice zum Bild "Die Sternennacht"
const fragenStation1 = [
  {
    frage: "Was erzeugt in Van Goghs »Sternennacht« vor allem die unruhige, fast lebendige Atmosphäre des Nachthimmels?",
    optionen: [
      "Scharfe, starre Konturen aller Formen",
      "Wirbelnde, wallende Pinselstriche, die Sterne und Wolken in Bewegung versetzen",
      "Kühle Blau-Grau-Töne ohne jeden warmen Kontrast"
    ],
    richtig: 1,
    erklaerung: "Genau — die rollenden Wirbel sind das Herzstück: sie machen den Himmel atmend, fast organisch."
  },
  {
    frage: "Was ragt dunkel und flammenartig im Vordergrund auf — und welche Wirkung hat es?",
    optionen: [
      "Ein Kirchturm — ruhig und tröstlich wie ein sicherer Hafen",
      "Eine Zypresse (oder als Kirchturm gedeuteter Baum) — unheimlich, fast bedrohlich, teilt die Nacht",
      "Ein Mühlrad — es deutet auf Industrie und Arbeitswelt"
    ],
    richtig: 1,
    erklaerung: "Richtig: der dunkle, flammenartige Aufbau schiebt sich wie ein schwarzer Vorhang ins Bild und wirkt fremd, fast furchteinflößend."
  },
  {
    frage: "Wie ist die Gesamtstimmung des Bildes — was fühlt man hinein?",
    optionen: [
      "Heiter und sonnig, wie ein Nachmittag im Frühling",
      "Dunkel und furchteinflößend, trotzdem lebendig und bewegt",
      "Gänzlich leer und unbewegt"
    ],
    richtig: 1,
    erklaerung: "Ja — Furcht und Leben liegen hier dicht beieinander. Die Nacht ist nicht tot, sie pulsiert."
  }
];

// Station 2: Zuordnung Gedichtzeilen -> Bildelemente
const zuordnungenStation2 = [
  { zeile: "andachtvoll der dunkle Garten", element: "ruhige, dämmrige Umgebung" },
  { zeile: "furchteinflößend in der Stille", element: "dunkle, geheimnisvolle Atmosphäre" },
  { zeile: "das Rauschen der Blätter im Wind", element: "Wind- und Bewegungselemente" }
];

// Station 3: Multiple Choice zu Debussy "Clair de Lune"
const fragenStation3 = [
  {
    frage: "Wie bewegen sich Melodie und Begleitung in »Clair de Lune«?",
    optionen: [
      "Die Töne wechseln hoch und runter, in wellenartigen Bögen — nie hart, immer fließend",
      "Sie bleiben fast die ganze Zeit auf einer Note",
      "Sie schnellen nur in harten, sprunghaften Intervallen umher"
    ],
    richtig: 0,
    erklaerung: "Genau — die auf- und absteigenden Linien wirken wie Mondlicht, das auf Wasser zittert."
  },
  {
    frage: "Welches Wortpaar trifft den Charakter des Stücks am besten?",
    optionen: [
      "laut und feierlich",
      "ruhig und gedämpft — aber emotional intensiv",
      "fröhlich und tanzbar"
    ],
    richtig: 1,
    erklaerung: "Ja: leise gespielt (pianissimo), aber tief gefühlt — eine Intimität, die atmet."
  },
  {
    frage: "Debussy gilt als Meister flüchtiger Momentaufnahmen. Was hörst du in »Clair de Lune« hinein?",
    optionen: [
      "Eine festgelegte, starre Marsch-Rhythmik",
      "Einen flüchtigen Stimmungsmoment, der sofort wieder verhallt — wie ein Atemzug",
      "Eine exakte Naturbeschreibung mit Vogelstimmen"
    ],
    richtig: 1,
    erklaerung: "Richtig — das Stück fängt einen einzigen, schwebenden Augenblick ein und lässt ihn verklingen."
  }
];

// Station 4: Mehrfachauswahl (alle zutreffenden)
const vergleichOptionen = [
  { text: "Flucht aus dem stressigen Alltag in eine innere Welt", richtig: true },
  { text: "Ruhe und Geborgenheit als Sehnsuchtsort", richtig: true },
  { text: "Eine klare, politische Botschaft", richtig: false },
  { text: "Flüchtige Momentaufnahmen von Stimmung und Licht", richtig: true },
  { text: "Agitierende, aggressive Kraft", richtig: false },
  { text: "Unpolitisch, rein ästhetisch — Kunst als Zuflucht", richtig: true }
];

// ----------------------------- State -----------------------------
let verbleibend = SPIELDAUER_SEKUNDEN;
let timerId = null;
let beendet = false;

const geloest = { 1: 0, 2: 0, 3: 0, 4: 0 };
const gesamtFragen = { 1: fragenStation1.length, 2: zuordnungenStation2.length, 3: fragenStation3.length, 4: 1 };

// Station 2 State
let gewaehlteZeile = null;

// ----------------------------- DOM-Helfer -----------------------------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function zeigeStation(nummer) {
  $$(".station").forEach(s => s.classList.remove("aktiv"));
  const ziel = nummer === 0 ? $("#start") : $(`#station${nummer}`);
  if (ziel) ziel.classList.add("aktiv");
  const anzeige = $("#station-anzeige");
  if (anzeige) anzeige.textContent = nummer === 0 ? "Start" : `Station ${nummer} / 5`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function pruefeUndWeiter(stationNummer) {
  if (geloest[stationNummer] >= gesamtFragen[stationNummer] && !beendet) {
    setTimeout(() => {
      if (!beendet) zeigeStation(stationNummer + 1);
    }, 700);
  }
}

// ----------------------------- Timer -----------------------------
function formatiere(sek) {
  const m = String(Math.floor(sek / 60)).padStart(2, "0");
  const s = String(sek % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function starteTimer() {
  verbleibend = SPIELDAUER_SEKUNDEN;
  const timerEl = $("#timer");
  if (timerEl) timerEl.textContent = formatiere(verbleibend);
  $("#timer")?.classList.remove("warnend");
  clearInterval(timerId);
  timerId = setInterval(() => {
    verbleibend -= 1;
    const t = Math.max(verbleibend, 0);
    const timerEl = $("#timer");
    if (timerEl) timerEl.textContent = formatiere(t);
    if (t <= 60) $("#timer")?.classList.add("warnend");
    if (t <= 0) spielBeenden(false);
  }, 1000);
}

function spielBeenden(gewonnen) {
  beendet = true;
  clearInterval(timerId);
  const overlay = $("#endeschleier");
  if (overlay) overlay.classList.remove("versteckt");
  const txt = $("#ende-text");
  if (gewonnen) {
    if (txt) txt.textContent = `Du hast die Nacht geschafft — mit ${formatiere(verbleibend)} Restzeit.`;
    const erg = $("#zeit-ergebnis");
    if (erg) erg.textContent = `Gerettet: du hast dir ${formatiere(verbleibend)} der 15 Minuten gespart.`;
  } else {
    if (txt) txt.textContent = "Mitternacht schlug — die Tür fällt ins Schloss. Aber jede Nacht endet auch mit einem Morgen.";
  }
}

// ----------------------------- UI Builder -----------------------------
function baueMultipleChoice(container, fragen, stationsNummer) {
  if (!container) return;
  container.innerHTML = "";
  fragen.forEach((f, idx) => {
    const block = document.createElement("div");
    block.className = "frage-block";
    block.dataset.geloest = "nein";

    const frageP = document.createElement("p");
    frageP.className = "frage";
    frageP.textContent = `${idx + 1}. ${f.frage}`;
    block.appendChild(frageP);

    const meldung = document.createElement("p");
    meldung.className = "rueckmeldung";

    f.optionen.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "antwort";
      btn.textContent = opt;
      btn.addEventListener("click", () => handleAntwort(btn, block, f, i, meldung, stationsNummer));
      block.appendChild(btn);
    });

    block.appendChild(meldung);
    container.appendChild(block);
  });
}

function handleAntwort(btn, block, frage, index, meldungEl, stationNummer) {
  if (beendet || block.dataset.geloest === "ja") return;
  if (index === frage.richtig) {
    btn.classList.add("richtig");
    meldungEl.textContent = frage.erklaerung;
    block.dataset.geloest = "ja";
    geloest[stationNummer] += 1;
    pruefeUndWeiter(stationNummer);
  } else {
    btn.classList.add("falsch");
    meldungEl.textContent = "Nicht ganz — schau genauer hin / hör genauer hin.";
    setTimeout(() => btn.classList.remove("falsch"), 700);
  }
}

// Station 2: Zuordnung
function baueZuordnung(container, paare) {
  if (!container) return;
  container.innerHTML = "";

  const mische = arr => [...arr].sort(() => Math.random() - 0.5);
  const zeilen = mische(paare.map(p => p.zeile));
  const elemente = mische(paare.map(p => p.element));

  const wrapper = document.createElement("div");
  wrapper.className = "zuordnung-wrapper";

  // Linke Spalte: Zeilen
  const spalteZeilen = document.createElement("div");
  spalteZeilen.className = "zuordnung-spalte";
  zeilen.forEach(z => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "antwort";
    btn.dataset.zeile = z;
    btn.textContent = z;
    btn.addEventListener("click", () => waehleZeile(btn));
    spalteZeilen.appendChild(btn);
  });

  // Rechte Spalte: Elemente
  const spalteElemente = document.createElement("div");
  spalteElemente.className = "zuordnung-spalte";
  elemente.forEach(e => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "antwort";
    btn.dataset.element = e;
    btn.textContent = e;
    btn.addEventListener("click", () => waehleElement(btn));
    spalteElemente.appendChild(btn);
  });

  wrapper.appendChild(spalteZeilen);
  wrapper.appendChild(spalteElemente);

  const meldung = document.createElement("p");
  meldung.className = "rueckmeldung";
  meldung.id = "zuordnung-meldung";

  container.appendChild(wrapper);
  container.appendChild(meldung);

  function waehleZeile(btn) {
    if (beendet || btn.disabled || btn.classList.contains("richtig")) return;
    $$(".zuordnung-spalte .antwort.gewaehlt").forEach(b => b.classList.remove("gewaehlt"));
    btn.classList.add("gewaehlt");
    gewaehlteZeile = btn.dataset.zeile;
    meldung.textContent = "";
  }

  function waehleElement(btn) {
    if (beendet || btn.disabled || btn.classList.contains("richtig")) return;
    if (!gewaehlteZeile) {
      meldung.textContent = "Tippe zuerst eine Textzeile an.";
      return;
    }
    const korrekt = paare.some(p => p.zeile === gewaehlteZeile && p.element === btn.dataset.element);
    const zeilenBtn = $(`.zuordnung-spalte .antwort[data-zeile="${gewaehlteZeile}"]`);
    if (korrekt) {
      zeilenBtn?.classList.remove("gewaehlt");
      zeilenBtn?.classList.add("richtig");
      btn.classList.add("richtig");
      zeilenBtn && (zeilenBtn.disabled = true);
      btn.disabled = true;
      meldung.textContent = "";
      geloest[2] += 1;
      pruefeUndWeiter(2);
    } else {
      btn.classList.add("falsch");
      meldung.textContent = "Das passt nicht — überleg noch einmal.";
      setTimeout(() => btn.classList.remove("falsch"), 700);
    }
    gewaehlteZeile = null;
  }
}

// Station 4: Mehrfachauswahl
function baueMehrfach(container, optionen) {
  if (!container) return;
  container.innerHTML = "";
  container.dataset.geloest = "nein";

  const gewaehlt = new Set();
  const meldung = document.createElement("p");
  meldung.className = "rueckmeldung";

  optionen.forEach(opt => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "antwort";
    btn.textContent = opt.text;
    btn.dataset.richtig = opt.richtig;
    btn.addEventListener("click", () => {
      if (beendet || container.dataset.geloest === "ja") return;
      if (gewaehlt.has(btn)) {
        gewaehlt.delete(btn);
        btn.classList.remove("gewaehlt");
      } else {
        gewaehlt.add(btn);
        btn.classList.add("gewaehlt");
      }
      meldung.textContent = `${gewaehlt.size} Auswahl(en) getroffen.`;
    });
    container.appendChild(btn);
  });

  const pruefBtn = document.createElement("button");
  pruefBtn.type = "button";
  pruefBtn.className = "btn gross";
  pruefBtn.style.maxWidth = "280px";
  pruefBtn.textContent = "Prüfen";
  pruefBtn.addEventListener("click", () => {
    if (beendet || container.dataset.geloest === "ja") return;
    const buttons = $$(".antwort", container);
    let allesRichtig = true;
    buttons.forEach((btn, i) => {
      const soll = optionen[i].richtig;
      const ist = gewaehlt.has(btn);
      if (soll !== ist) allesRichtig = false;
      btn.classList.remove("gewaehlt");
      btn.classList.add(soll ? "richtig" : "falsch");
    });
    if (allesRichtig) {
      meldung.textContent = "Volltreffer. Die Station öffnet sich.";
      container.dataset.geloest = "ja";
      geloest[4] = 1;
      setTimeout(() => { if (!beendet) zeigeStation(5); }, 1000);
    } else {
      meldung.textContent = "Noch nicht — die rot markierten Punkte stimmen so nicht.";
      setTimeout(() => {
        buttons.forEach((btn, i) => {
          if (!optionen[i].richtig && gewaehlt.has(btn)) {
            btn.classList.remove("falsch", "gewaehlt");
            gewaehlt.delete(btn);
          } else if (optionen[i].richtig && gewaehlt.has(btn)) {
            btn.classList.remove("gewaehlt");
            btn.classList.add("richtig");
          }
        });
        meldung.textContent = "";
      }, 1500);
    }
  });

  container.appendChild(pruefBtn);
  container.appendChild(meldung);
}

// ----------------------------- Init -----------------------------
document.addEventListener("DOMContentLoaded", () => {
  // Fragen bauen
  baueMultipleChoice($("#fragen1"), fragenStation1, 1);
  baueZuordnung($("#zuordnung2"), zuordnungenStation2);
  baueMultipleChoice($("#fragen3"), fragenStation3, 3);
  baueMehrfach($("#vergleich4"), vergleichOptionen);

  // Buttons
  $("#btn-start")?.addEventListener("click", starteSpiel);
  $("#btn-neustart")?.addEventListener("click", starteSpiel);
  $("#btn-endeneustart")?.addEventListener("click", starteSpiel);

  // Start-Ansicht
  zeigeStation(0);
});

function starteSpiel() {
  beendet = false;
  Object.keys(geloest).forEach(k => geloest[k] = 0);
  gewaehlteZeile = null;

  $("#endeschleier")?.classList.add("versteckt");
  $("#kopfzeile")?.classList.remove("versteckt");

  // Alle Antwort-Elemente zurücksetzen
  $$(".antwort").forEach(b => {
    b.classList.remove("gewaehlt", "richtig", "falsch");
    b.disabled = false;
  });
  $$(".frage-block").forEach(b => b.dataset.geloest = "nein");
  const v4 = $("#vergleich4");
  if (v4) v4.dataset.geloest = "nein";
  $$(".rueckmeldung").forEach(m => m.textContent = "");

  zeigeStation(1);
  starteTimer();
}