/* =====================================================================
   Escape-Room "Nacht im Impressionismus"
   Spiellogik: Timer, Stationswechsel, Antwortprüfung.
   Bewusst ohne Frameworks -- nur natives JavaScript (ES2017+),
   damit es auf jedem Tablet ohne Installation läuft.
   ===================================================================== */
"use strict";

// ----------------------------- Spielzustand -----------------------------
const SPIELDAUER_SEKUNDEN = 15 * 60; // 15 Minuten
let verbleibend = SPIELDAUER_SEKUNDEN;
let timerId = null;
let beendet = false;

// Zaehlt korrekt gelöste Aufgaben je Station; eine Station gilt als
// bestanden, wenn alle ihre Aufgaben gelöst sind.
const gelöst = { 1: 0, 2: 0, 3: 0, 4: 0 };

// ----------------------------- Rätsel-Daten -----------------------------

// Station 1: Multiple Choice zum Bild "Die Sternennacht"
const fragenStation1 = [
  {
    frage: "Wodurch entsteht in Van Goghs Bild vor allem die Unruhe der Nacht?",
    optionen: [
      "Durch scharfe, starre Konturen aller Formen",
      "Durch wirbelnde, wallende Pinselstriche in Himmel und Landschaft",
      "Durch kühle Blau-Grau-Töne ohne jeden warmen Kontrast",
    ],
    richtig: 1,
    lob: "Genau -- die rollenden Wirbel sind das Herzstück des Bildes.",
  },
  {
    frage: "Was ragt dunkel und gefürchtet aus der Landschaft auf -- und welche Wirkung hat es?",
    optionen: [
      "Ein Kirchturm -- ruhig und tröstlich wie ein sicherer Hafen",
      "Ein hoher, flammenartig aufragender Zypressen-/Kirchturmbaum -- unheimlich, fast bedrohlich",
      "Ein Mühlrad -- es deutet auf Industrie und Arbeitswelt",
    ],
    richtig: 1,
    lob: "Ja: der dunkle Aufbau teilt die Nacht und wirkt fast wie eine Flamme.",
  },
  {
    frage: "Wie ist die Stimmung des Bildes insgesamt -- was fühlst du hinein?",
    optionen: [
      "Heiter und sonnig, wie ein Nachmittag im Frühling",
      "Dunkel und furchteinflößend, trotzdem lebendig und bewegt",
      "Gänzlich leer und unbewegt",
    ],
    richtig: 1,
    lob: "Richtig -- Furcht und Leben liegen hier dicht beieinander.",
  },
];

// Station 2: Zuordnungsaufgabe. Regel: erst Zeile antippen, dann Merkmal.
const zuordnungenStation2 = [
  { zeile: "andachtvoll der dunkle Garten", merkmal: "ruhige Umgebung" },
  { zeile: "furchteinflößende Stille", merkmal: "dunkle, geheimnisvolle Atmosphäre" },
  { zeile: "das Rauschen der Blätter", merkmal: "Wind- und Bewegungselemente" },
];

// Station 3: Multiple Choice zu Debussys "Clair de Lune"
const fragenStation3 = [
  {
    frage: "Wie bewegen sich Melodie und Begleitung in 'Clair de Lune'?",
    optionen: [
      "Die Töne wechseln hoch und runter, in Wellen -- nie hart, immer fließend",
      "Sie bleiben fast die ganze Zeit auf einer Note",
      "Sie schnellen nur in harten Sprüngen umher",
    ],
    richtig: 0,
    lob: "Genau -- die auf- und absteigenden Linien wirken wie Wasser.",
  },
  {
    frage: "Welches Wortpaar trifft den Charakter des Stückes am besten?",
    optionen: [
      "laut und feierlich",
      "ruhig und gedämpft -- aber emotional intensiv",
      "fröhlich und tanzbar",
    ],
    richtig: 1,
    lob: "Ja: leise gespielt, aber tief gefühlt.",
  },
  {
    frage: "Debussy schreibt gern flüchtige Momentaufnahmen. Was hörst du hinein?",
    optionen: [
      "eine festgelegte, starre Marsch-Rhythmik",
      "einen flüchtigen Stimmungsmoment, der sofort wieder verhallt",
      "eine exakte Naturbeschreibung mit Vogelstimmen",
    ],
    richtig: 1,
    lob: "Richtig -- genau das macht den Reiz des Stückes aus.",
  },
];

// Station 4: Mehrfachauswahl -- WAS passt alles zusammen?
const vergleichOptionen = [
  { text: "Flucht aus dem stressigen Alltag in eine innere Welt", richtig: true },
  { text: "Ruhe und Geborgenheit als Sehnsuchtsort", richtig: true },
  { text: "Eine klare, politische Botschaft", richtig: false },
  { text: "Flüchtige Momentaufnahmen von Stimmung", richtig: true },
  { text: "Agitiierende, aggressive Kraft", richtig: false },
];

// ----------------------------- DOM-Helfer -----------------------------
const $ = (selektor, wurzel = document) => wurzel.querySelector(selektor);
const $$ = (selektor, wurzel = document) => [...wurzel.querySelectorAll(selektor)];

function zeigeStation(nummer) {
  $$(".station").forEach((s) => s.classList.remove("aktiv"));
  const ziel = nummer === 0 ? $("#start") : $(`#station${nummer}`);
  ziel.classList.add("aktiv");
  $("#station-anzeige").textContent =
    nummer === 0 ? "Willkommen" : `Station ${nummer} / 5`;
  window.scrollTo(0, 0);
}

function pruefeUndWeiter(stationNummer, gesamt) {
  if (gelöst[stationNummer] >= gesamt && !beendet) {
    // kurze Verschnaufpause, dann weiter zur nächsten Station
    setTimeout(() => {
      if (!beendet) zeigeStation(stationNummer + 1);
    }, 900);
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
  $("#timer").textContent = formatiere(verbleibend);
  $("#timer").classList.remove("warnend");
  clearInterval(timerId);
  timerId = setInterval(() => {
    verbleibend -= 1;
    $("#timer").textContent = formatiere(Math.max(verbleibend, 0));
    if (verbleibend <= 60) $("#timer").classList.add("warnend");
    if (verbleibend <= 0) spielBeenden(false);
  }, 1000);
}

function spielBeenden(gewonnen) {
  beendet = true;
  clearInterval(timerId);
  $("#endeschleier").classList.remove("versteckt");
  if (gewonnen) {
    $("#ende-text").textContent =
      `Du hast die Nacht geschafft -- mit ${formatiere(verbleibend)} Restzeit.`;
    $("#zeit-ergebnis").textContent =
      `Gerettet: du hast dir ${formatiere(verbleibend)} der 15 Minuten gespart.`;
  } else {
    $("#ende-text").textContent =
      "Mitternacht schlug -- die Tür fällt ins Schloss. Aber jede Nacht endet auch mit einem Morgen.";
  }
}

// ----------------------------- Fragen bauen -----------------------------
function baueMultipleChoice(container, frageListe, stationsNummer, gesamt) {
  frageListe.forEach((f, index) => {
    const block = document.createElement("div");
    block.className = "frage-block";
    const frageP = document.createElement("p");
    frageP.className = "frage";
    frageP.textContent = `${index + 1}. ${f.frage}`;
    block.appendChild(frageP);

    const meldung = document.createElement("p");
    meldung.className = "rueckmeldung";

    f.optionen.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "antwort";
      btn.type = "button";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        if (beendet || block.dataset.geloest === "ja") return;
        if (i === f.richtig) {
          btn.classList.add("richtig");
          meldung.textContent = f.lob;
          block.dataset.geloest = "ja";
          gelöst[stationsNummer] += 1;
          pruefeUndWeiter(stationsNummer, gesamt);
        } else {
          btn.classList.add("falsch");
          meldung.textContent = "Versuch es noch einmal -- schau genau hin.";
          setTimeout(() => btn.classList.remove("falsch"), 600);
        }
      });
      block.appendChild(btn);
    });

    block.appendChild(meldung);
    container.appendChild(block);
  });
}

// Zuordnungsaufgabe (Station 2)
function baueZuordnung(container, paare) {
  // beide Spalten mischen, damit die Reihenfolge nichts verrät
  const mische = (arr) => [...arr].sort(() => Math.random() - 0.5);
  const zeilen = mische(paare.map((p) => p.zeile));
  const merkmale = mische(paare.map((p) => p.merkmal));

  const wrapper = document.createElement("div");
  wrapper.className = "zuordnung";

  // Zeilen-Spalte (Dauthendey-Zitate)
  const spalteZeilen = document.createElement("div");
  spalteZeilen.className = "spalte";
  zeilen.forEach((z) => {
    const btn = document.createElement("button");
    btn.className = "antwort zuordnung-zeile";
    btn.type = "button";
    btn.dataset.zeile = z;
    btn.textContent = z;
    btn.addEventListener("click", () => {
      if (beendet || btn.disabled) return;
      $$(".zuordnung-zeile.gewaehlt").forEach((b) => b.classList.remove("gewaehlt"));
      btn.classList.add("gewaehlt");
    });
    spalteZeilen.appendChild(btn);
  });

  // Merkmal-Spalte (Bildattribute)
  const spalteMerkmale = document.createElement("div");
  spalteMerkmale.className = "spalte";
  merkmale.forEach((m) => {
    const btn = document.createElement("button");
    btn.className = "antwort zuordnung-merkmal";
    btn.type = "button";
    btn.dataset.merkmal = m;
    btn.textContent = m;
    btn.addEventListener("click", () => {
      if (beendet || btn.disabled) return;
      const gewaehlt = $(".zuordnung-zeile.gewaehlt");
      if (!gewaehlt) {
        // erst Zeile, dann Merkmal -- sonst sanft erinnern
        meldungZuordnung("Tippe zuerst eine Textzeile an.");
        return;
      }
      const korrekt = paare.some(
        (p) => p.merkmal === m && p.zeile === gewaehlt.dataset.zeile
      );
      if (korrekt) {
        gewaehlt.classList.remove("gewaehlt");
        gewaehlt.classList.add("richtig");
        btn.classList.add("richtig");
        gewaehlt.disabled = true;
        btn.disabled = true;
        meldungZuordnung("");
        gelöst[2] += 1;
        pruefeUndWeiter(2, paare.length);
      } else {
        btn.classList.add("falsch");
        meldungZuordnung("Das passt nicht ganz -- überleg noch einmal.");
        setTimeout(() => btn.classList.remove("falsch"), 600);
      }
    });
    spalteMerkmale.appendChild(btn);
  });

  const meldung = document.createElement("p");
  meldung.className = "rueckmeldung";
  function meldungZuordnung(text) { meldung.textContent = text; }

  wrapper.appendChild(spalteZeilen);
  wrapper.appendChild(spalteMerkmale);
  container.appendChild(wrapper);
  container.appendChild(meldung);
}

// Mehrfachauswahl (Station 4)
function baueMehrfach(container, optionen) {
  const meldung = document.createElement("p");
  meldung.className = "rueckmeldung";
  const gewaehlt = new Set();

  optionen.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "antwort";
    btn.type = "button";
    btn.textContent = opt.text;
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
  pruefBtn.className = "btn gross";
  pruefBtn.type = "button";
  pruefBtn.textContent = "Prüfen";
  pruefBtn.addEventListener("click", () => {
    if (beendet || container.dataset.geloest === "ja") return;
    const buttons = $$(".antwort", container);
    const markiertFuer = (btn) => optionen.find((o) => o.text === btn.textContent).richtig;
    let allesRichtig = true;
    optionen.forEach((opt, i) => {
      const markiert = gewaehlt.has(buttons[i]);
      if (opt.richtig !== markiert) allesRichtig = false;
      buttons[i].classList.remove("gewaehlt");
      buttons[i].classList.add(opt.richtig ? "richtig" : "falsch");
    });
    if (allesRichtig) {
      meldung.textContent = "Volltreffer. Die Station öffnet sich.";
      container.dataset.geloest = "ja";
      gelöst[4] = 1;
      setTimeout(() => { if (!beendet) zeigeStation(5); }, 1200);
    } else {
      meldung.textContent = "Noch nicht -- die rot markierten Punkte stimmen so nicht.";
      // Falsch markierte Buttons nach kurzer Anzeige zurücknehmen,
      // damit die Runde weitergehen kann.
      setTimeout(() => {
        optionen.forEach((opt, i) => {
          const btn = buttons[i];
          btn.classList.remove("falsch");
          if (!opt.richtig && markiertFuer(btn)) {
            // diese Auswahl war falsch und wird wieder freigegeben
            btn.classList.remove("gewaehlt");
            gewaehlt.delete(btn);
          }
        });
      }, 1500);
    }
  });
  container.appendChild(pruefBtn);
  container.appendChild(meldung);
}

// ----------------------------- Start & Neustart -----------------------------
function starteSpiel() {
  beendet = false;
  Object.keys(gelöst).forEach((k) => (gelöst[k] = 0));
  $("#endeschleier").classList.add("versteckt");
  $("#kopfzeile").classList.remove("versteckt");
  // alle Antwortkarten zurücksetzen
  $$(".antwort").forEach((b) => {
    b.classList.remove("gewaehlt", "richtig", "falsch");
    b.disabled = false;
  });
  $$(".frage-block").forEach((b) => delete b.dataset.geloest);
  const v4 = $("#vergleich4");
  if (v4) delete v4.dataset.geloest;
  $$(".rueckmeldung").forEach((m) => (m.textContent = ""));
  zeigeStation(1);
  starteTimer();
}

document.addEventListener("DOMContentLoaded", () => {
  // Fragen in ihre Container bauen
  baueMultipleChoice($("#fragen1"), fragenStation1, 1, fragenStation1.length);
  baueZuordnung($("#zuordnung2"), zuordnungenStation2);
  baueMultipleChoice($("#fragen3"), fragenStation3, 3, fragenStation3.length);
  baueMehrfach($("#vergleich4"), vergleichOptionen);

  $("#btn-start").addEventListener("click", starteSpiel);
  $("#btn-neustart").addEventListener("click", starteSpiel);
  $("#btn-endeneustart").addEventListener("click", starteSpiel);

  zeigeStation(0);
});
