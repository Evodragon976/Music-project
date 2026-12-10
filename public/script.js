/* Nacht im Impressionismus – Spiellogik
   Reines JavaScript, keine Abhängigkeiten. Der Spielstand lebt nur im Browser. */
"use strict";

const DAUER_SEK = 15 * 60;
const STRAFE_FALSCH = 10;   // Sekunden Abzug: falsche Einzelantwort oder falsche Zuordnung
const STRAFE_MEHRFACH = 15; // Sekunden Abzug: falsch abgegebene Mehrfachauswahl
const BUCHSTABEN = ["R", "U", "H", "E"];

/* ------------------------------------------------------------------
   Inhalte
   typ "wahl":     genau eine Antwort stimmt (index in "richtig")
   typ "mehrfach": mehrere Aussagen stimmen (r: true)
   typ "paare":    links ↔ rechts zuordnen, optional mit Ablenkern auf der rechten Seite
   ------------------------------------------------------------------ */
const STATIONEN = {
  1: [
    {
      typ: "wahl",
      frage: "Der Himmel ist hier das Unruhigste. Wie kriegt Van Gogh die Bewegung hin?",
      optionen: [
        "Mit langen, geschwungenen Pinselstrichen, die wie Wellen und Spiralen durch den Himmel ziehen.",
        "Mit winzigen Farbpunkten, die erst aus der Ferne ein Bild ergeben.",
        "Mit weichen Übergängen, der Himmel wirkt glatt wie Wasser.",
        "Mit flachen Farbflächen ohne sichtbaren Pinselstrich."
      ],
      richtig: 0
    },
    {
      typ: "wahl",
      frage: "Links die dunkle Zypresse, unten der Kirchturm im Dorf. Wie wirken die beiden?",
      optionen: [
        "Beide sind gleich groß und ruhig, das hält das Bild im Gleichgewicht.",
        "Der Turm ist das Hauptmotiv, die Zypresse nur Deko am Rand.",
        "Der Turm steht klein und ruhig im Tal. Die Zypresse ist riesig, fast schwarz und lodert wie eine Flamme nach oben. Ziemlich bedrohlich.",
        "Die Zypresse wirkt hell und leicht, der Turm dunkel und schwer. Alles ganz freundlich."
      ],
      richtig: 2
    },
    {
      typ: "wahl",
      frage: "Wie wirkt das Bild auf dich?",
      optionen: [
        "Ein entspannter, heiterer Abend, alles leuchtet gleichmäßig.",
        "Eine nüchterne Ansicht eines Dorfes, genau wie ein Foto.",
        "Unten ein stilles Dorf, oben ordentlich was los. Geborgenheit und Angst in einem Bild.",
        "Eine leere, tote Nacht ohne Licht."
      ],
      richtig: 2
    },
    {
      typ: "wahl",
      frage: "Wie ist das Bild entstanden?",
      optionen: [
        "Direkt vor Ort in der Nacht, die Staffelei unter freiem Himmel.",
        "Aus dem Gedächtnis, in seinem Zimmer in der Heilanstalt in Südfrankreich. Fensterblick und Fantasie gemischt.",
        "Nach einem Foto vom Dorf.",
        "Als Auftrag für eine Dorfkirche."
      ],
      richtig: 1
    }
  ],

  2: [
    {
      typ: "paare",
      frage: "Welche Zeile passt zu welchem Teil des Bildes?",
      titelLinks: "Gedichtzeile",
      titelRechts: "Bildelement",
      zitat: true,
      paare: [
        { id: "a", links: "Die Sommernacht, und andachtvoll der dunkle Garten", rechts: "Das schlafende Dorf mit dem Kirchturm" },
        { id: "b", links: "Der dunkle Garten, draus ein kalter Atem weht", rechts: "Die Wirbel am Himmel" },
        { id: "c", links: "Und immer kommt und geht darin der Mond", rechts: "Die Mondsichel mit hellem Hof" },
        { id: "d", links: "Doch auszudenken, daß wir müde einst für immer gehn", rechts: "Die schwarze Zypresse vorn" }
      ]
    },
    {
      typ: "wahl",
      frage: "Wie verändert sich die Stimmung im Gedicht?",
      optionen: [
        "Von vorn bis hinten ein heiteres Naturbild.",
        "Erst düster, am Ende ein hoffnungsvoller Sonnenaufgang.",
        "Aus Naturbeschreibung wird plötzlich Kritik an der Stadt.",
        "Erst ein ruhiges, andächtiges Nachtbild, am Ende der beklemmende Gedanke an die eigene Vergänglichkeit."
      ],
      richtig: 3
    },
    {
      typ: "wahl",
      frage: "Der Mond »wird nicht müde«. Wem stellt der Dichter ihn gegenüber?",
      optionen: [
        "Den Sternen, die nach und nach ausgehen.",
        "Dem Garten, der im Herbst verdorrt.",
        "Dem Menschen, der müde wird und irgendwann für immer geht.",
        "Dem Tag, der bald anbricht."
      ],
      richtig: 2
    },
    {
      typ: "wahl",
      frage: "Welche Zeile beschreibt eher etwas, das man spürt, als etwas, das man sieht?",
      optionen: [
        "Derselbe Mond, der all die großen Bäume klein gesehen,",
        "Und immer kommt und geht darin der Mond",
        "Sehr kühl vom kaltgewordnen Schweiß der Erde.",
        "Unwissend stumm gekommen, unwissend stumm vergehen."
      ],
      richtig: 2
    }
  ],

  3: [
    {
      typ: "wahl",
      frage: "Hör mal in die ersten ein, zwei Minuten rein. Was fällt dir auf?",
      optionen: [
        "Ein treibender Dreiertakt, fast wie ein Walzer.",
        "Ein kurzes, hartes Motiv, das ständig wiederkommt.",
        "Eine weiche, leise Melodie in Bögen, darunter sanft fließende Akkorde. Weder Marsch noch Tanz.",
        "Eine einzelne Melodielinie ganz ohne Begleitung."
      ],
      richtig: 2
    },
    {
      typ: "wahl",
      frage: "In der Mitte wird es bewegter, die Begleitung rollt in Wellen über die Tasten. Und dann?",
      optionen: [
        "Es steigert sich bis zu einem Höhepunkt und wird dann wieder leise wie am Anfang.",
        "Es bricht plötzlich ab und endet mit einem lauten Schlussakkord.",
        "Alles bleibt von Anfang bis Ende gleich laut und gleich schnell.",
        "Es wechselt in ein schnelles, tanzbares Finale."
      ],
      richtig: 0
    },
    {
      typ: "wahl",
      frage: "Woher hat das Stück seinen Namen?",
      optionen: [
        "Von einem Gemälde von Claude Monet.",
        "Von einem Gedicht von Paul Verlaine, das »Clair de lune« heißt.",
        "Von einem Vollmond-Spaziergang, den Debussy in einem Brief beschrieben hat.",
        "Von einem französischen Volkslied."
      ],
      richtig: 1
    },
    {
      typ: "mehrfach",
      frage: "Warum gilt das Stück als impressionistisch?",
      optionen: [
        { t: "Klangfarbe und Stimmung sind wichtiger als eine klare Handlung.", r: true },
        { t: "Die Harmonien schweben, Akkorde stehen wie Farben nebeneinander.", r: true },
        { t: "Es malt eine Mondschein-Stimmung, statt eine Geschichte zu erzählen.", r: true },
        { t: "Es ist streng nach der Sonatenform gebaut.", r: false },
        { t: "Ein Held kämpft sich durch einen Sturm und gewinnt.", r: false }
      ]
    }
  ],

  4: [
    {
      typ: "mehrfach",
      frage: "Was trifft auf Bild, Gedicht und Klavierstück zu?",
      optionen: [
        { t: "Alle drei halten einen Augenblick und eine Stimmung fest, statt eine Geschichte zu erzählen.", r: true },
        { t: "Alle drei führen weg von Stadt und Lärm, hin zu Nacht, Natur und Stille.", r: true },
        { t: "Keins will politisch etwas durchsetzen. Sie wirken über Eindruck und Gefühl.", r: true },
        { t: "Das eigene Empfinden zählt mehr als eine genaue Abbildung der Wirklichkeit.", r: true },
        { t: "Sie zeigen Fabriken, Bahnhöfe und Arbeiter.", r: false },
        { t: "Sie feiern einen hellen, fröhlichen Sommertag.", r: false },
        { t: "Sie halten sich streng an die Regeln der Akademie.", r: false },
        { t: "Sie halten ein bestimmtes historisches Ereignis fest.", r: false }
      ]
    },
    {
      typ: "paare",
      frage: "Jedes Werk fängt den Augenblick anders ein. Ordne zu.",
      titelLinks: "Werk",
      titelRechts: "Mittel",
      zitat: false,
      paare: [
        { id: "a", links: "Van Goghs Bild", rechts: "Sichtbare, wirbelnde Pinselstriche und kräftige Farben" },
        { id: "b", links: "Dauthendeys Gedicht", rechts: "Sinneseindrücke und Wiederholung (»kommt und geht«)" },
        { id: "c", links: "Debussys Lied", rechts: "Weiche Klangfarben und schwebende Harmonien" }
      ],
      ablenker: ["Strenger Aufbau nach festen Formregeln"]
    },
    {
      typ: "wahl",
      frage: "Warum sehnten sich die Leute um 1890 nach Ruhe?",
      optionen: [
        "Industrialisierung und Urbanisierung: Fabriken, Eisenbahnen und wachsende Städte machten alles lauter, hektischer und enger.",
        "Es gab keine technischen Neuerungen mehr, den Künstlern war langweilig.",
        "Landschaften zu malen war verboten, also wichen die Künstler in die Nacht aus.",
        "Die Künstler wollten Fabrikarbeiter politisch aufwiegeln."
      ],
      richtig: 0
    },
    {
      typ: "wahl",
      frage: "Bild und Lied suchen beide Ruhe. Was unterscheidet sie am meisten?",
      optionen: [
        "Van Gogh will politisch überzeugen, Debussy nicht.",
        "Van Goghs Himmel ist aufgewühlt, Debussys Stück bleibt sanft und zieht einen in die Stille.",
        "Die Musik erzählt eine Geschichte, das Bild zeigt nur Farben.",
        "Das Bild entstand draußen in der Natur, die Musik am Klavier nach einem Gemälde."
      ],
      richtig: 1
    }
  ]
};

/* ------------------------------------------------------------------ Helfer */
const $ = (sel, wurzel = document) => wurzel.querySelector(sel);
const $$ = (sel, wurzel = document) => [...wurzel.querySelectorAll(sel)];

function mischen(feld) {
  const k = [...feld];
  for (let i = k.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [k[i], k[j]] = [k[j], k[i]];
  }
  return k;
}

function formatiere(sek) {
  const m = String(Math.floor(sek / 60)).padStart(2, "0");
  const s = String(sek % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function el(tag, klasse, text) {
  const e = document.createElement(tag);
  if (klasse) e.className = klasse;
  if (text !== undefined) e.textContent = text;
  return e;
}

/* ------------------------------------------------------------------ Zustand */
let endeZeit = 0;
let tickId = null;
let laeuft = false;
let beendet = false;
let strafSek = 0;
let erledigt = {};          // erledigt[station] = Set der gelösten Aufgaben-Indizes

/* ------------------------------------------------------------------ Uhr */
function restSek() {
  return Math.max(0, Math.ceil((endeZeit - Date.now()) / 1000));
}

function zeigeUhr() {
  const rest = restSek();
  const uhr = $("#uhr");
  uhr.textContent = formatiere(rest);
  uhr.classList.toggle("knapp", rest <= 60);
  if (rest === 0 && laeuft) zeitAbgelaufen();
}

function starteUhr() {
  endeZeit = Date.now() + DAUER_SEK * 1000;
  laeuft = true;
  clearInterval(tickId);
  tickId = setInterval(zeigeUhr, 250);
  zeigeUhr();
}

function stoppeUhr() {
  laeuft = false;
  clearInterval(tickId);
}

function strafe(sek) {
  if (!laeuft) return;
  strafSek += sek;
  endeZeit -= sek * 1000;
  const uhr = $("#uhr");
  uhr.classList.remove("strafe");
  void uhr.offsetWidth; // Animation neu starten
  uhr.classList.add("strafe");
  setTimeout(() => uhr.classList.remove("strafe"), 700);
  zeigeUhr();
}

function zeitAbgelaufen() {
  stoppeUhr();
  beendet = true;
  entladeVideos();
  const geschafft = Object.keys(STATIONEN).filter(n => erledigt[n] && erledigt[n].size === STATIONEN[n].length).length;
  $("#ende-text").textContent = geschafft === 0
    ? "Keine Station geschafft. Probier's nochmal, diesmal mit etwas mehr Ruhe."
    : `Du hast ${geschafft} von 4 Stationen geschafft. Probier's gleich nochmal.`;
  $("#ende").classList.remove("versteckt");
}

/* ------------------------------------------------------------------ Videos */
function ladeVideo(container) {
  $$("iframe[data-src]", container).forEach(f => {
    if (!f.getAttribute("src")) f.setAttribute("src", f.dataset.src);
  });
}

function entladeVideos() {
  // Ohne Quelle verstummt ein laufendes Video sofort.
  $$("iframe[data-src]").forEach(f => f.removeAttribute("src"));
}

/* ------------------------------------------------------------------ Stationen */
function zeigeStation(nr) {
  $$(".station").forEach(s => s.classList.remove("aktiv"));
  const ziel = nr === 0 ? $("#start") : $(`#s${nr}`);
  ziel.classList.add("aktiv");

  entladeVideos();
  ladeVideo(ziel);

  $("#stationsanzeige").textContent = `Station ${nr} von 5`;
  window.scrollTo({ top: 0, behavior: "auto" });
}

function stationFertig(nr) {
  $$("#schluessel .slot")[nr - 1].classList.add("voll");
  const weiter = $(`#weiter-s${nr}`);
  weiter.replaceChildren();
  const p = el("p");
  p.append("Station geknackt. Dein Buchstabe:");
  p.append(el("strong", "buchstabe", BUCHSTABEN[nr - 1]));
  weiter.append(p);
  const knopf = el("button", "knopf", nr === 4 ? "Beenden" : `Weiter zu Station ${nr + 1}`);
  knopf.type = "button";
  knopf.addEventListener("click", () => nr === 4 ? finale() : zeigeStation(nr + 1));
  weiter.append(knopf);
  weiter.classList.remove("versteckt");
  weiter.scrollIntoView({ behavior: "smooth", block: "center" });
}

function aufgabeFertig(nr, idx) {
  erledigt[nr].add(idx);
  if (erledigt[nr].size === STATIONEN[nr].length) stationFertig(nr);
}

function finale() {
  const rest = restSek();
  stoppeUhr();
  $("#uhr").textContent = formatiere(rest);
  zeigeStation(5);
  $("#zeit-gross").textContent = formatiere(rest);
  const gebraucht = formatiere(DAUER_SEK - rest);
  $("#zeit-text").textContent = strafSek > 0
    ? `Du hast ${gebraucht} gebraucht. Durch falsche Antworten sind ${strafSek} Sekunden draufgegangen.`
    : `Du hast ${gebraucht} gebraucht und dich kein einziges Mal geirrt. Stark.`;
}

/* ------------------------------------------------------------------ Aufgabentypen */
function aufgabenKopf(box, i, gesamt, def) {
  const wrap = el("div", "aufgabe");
  wrap.append(el("p", "aufgabe-nr", `Aufgabe ${i + 1} von ${gesamt}`));
  wrap.append(el("p", "frage", def.frage));
  box.append(wrap);
  return wrap;
}

function meldung(wrap) {
  const m = el("p", "rueckmeldung");
  m.setAttribute("aria-live", "polite");
  wrap.append(m);
  return m;
}

function sage(m, text, art) {
  m.textContent = text;
  m.className = "rueckmeldung " + (art || "");
}

function bauWahl(wrap, def, nr, idx) {
  const m = meldung(wrap);
  let fertig = false;
  const buttons = mischen(def.optionen.map((t, i) => ({ t, i }))).map(({ t, i }) => {
    const b = el("button", "antwort", t);
    b.type = "button";
    b.addEventListener("click", () => {
      if (fertig || beendet || b.disabled) return;
      if (i === def.richtig) {
        fertig = true;
        b.classList.add("richtig");
        buttons.forEach(x => x.disabled = true);
        sage(m, "Richtig", "gut");
        aufgabeFertig(nr, idx);
      } else {
        b.classList.add("falsch");
        b.disabled = true;
        sage(m, "Falsch", "schlecht");
        strafe(STRAFE_FALSCH);
      }
    });
    return b;
  });
  buttons.forEach(b => wrap.insertBefore(b, m));
}

function bauMehrfach(wrap, def, nr, idx) {
  const m = meldung(wrap);
  let fertig = false;
  const buttons = mischen(def.optionen).map(o => {
    const b = el("button", "antwort", o.t);
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b._richtig = o.r;
    b._fest = false; // richtig erkannt und gesperrt
    b.addEventListener("click", () => {
      if (fertig || beendet || b._fest) return;
      b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
      sage(m, "");
    });
    return b;
  });
  const gewaehlt = b => b._fest || b.getAttribute("aria-pressed") === "true";
  const pruefen = el("button", "knopf", "Prüfen");
  pruefen.type = "button";
  pruefen.addEventListener("click", () => {
    if (fertig || beendet) return;
    if (!buttons.some(gewaehlt)) { sage(m, "Wähl erstmal etwas aus.", "schlecht"); return; }
    const fehlend = buttons.filter(b => b._richtig && !gewaehlt(b)).length;
    const falsch = buttons.filter(b => !b._richtig && gewaehlt(b));
    if (fehlend === 0 && falsch.length === 0) {
      fertig = true;
      buttons.forEach(b => {
        b.disabled = true;
        b.setAttribute("aria-pressed", "false");
        if (b._richtig) b.classList.add("richtig");
      });
      pruefen.disabled = true;
      sage(m, "Richtig", "gut");
      aufgabeFertig(nr, idx);
      return;
    }
    // Richtige bleiben stehen (grün), falsche springen kurz rot und werden abgewählt.
    buttons.forEach(b => {
      if (b._richtig && gewaehlt(b)) {
        b._fest = true;
        b.disabled = true;
        b.setAttribute("aria-pressed", "false");
        b.classList.add("richtig");
      }
    });
    falsch.forEach(b => {
      b.classList.add("falsch");
      setTimeout(() => { b.classList.remove("falsch"); b.setAttribute("aria-pressed", "false"); }, 700);
    });
    const teile = [];
    if (fehlend > 0) teile.push(`${fehlend} ${fehlend === 1 ? "fehlt" : "fehlen"}`);
    if (falsch.length > 0) teile.push(`${falsch.length} falsch`);
    sage(m, `Falsch: ${teile.join(", ")}`, "schlecht");
    strafe(STRAFE_MEHRFACH);
  });
  buttons.forEach(b => wrap.insertBefore(b, m));
  wrap.insertBefore(pruefen, m);
}

function bauPaare(wrap, def, nr, idx) {
  const m = meldung(wrap);
  const raster = el("div", "paare");
  const linkeSpalte = el("div");
  const rechteSpalte = el("div");
  linkeSpalte.append(el("p", "spalte-titel", def.titelLinks));
  rechteSpalte.append(el("p", "spalte-titel", def.titelRechts));

  let gewaehlt = null;
  let geloest = 0;

  const mache = (text, id, seite) => {
    const b = el("button", "antwort", seite === "links" && def.zitat ? `„${text}“` : text);
    b.type = "button";
    if (id) b.dataset.id = id;
    return b;
  };
  const links = mischen(def.paare).map(p => mache(p.links, p.id, "links"));
  const rechtsDaten = def.paare.map(p => ({ text: p.rechts, id: p.id }))
    .concat((def.ablenker || []).map(t => ({ text: t, id: "" })));
  const rechts = mischen(rechtsDaten).map(r => mache(r.text, r.id, "rechts"));

  links.forEach(b => b.addEventListener("click", () => {
    if (beendet || b.disabled) return;
    links.forEach(x => x.setAttribute("aria-pressed", "false"));
    b.setAttribute("aria-pressed", "true");
    gewaehlt = b;
    sage(m, "");
  }));

  rechts.forEach(b => b.addEventListener("click", () => {
    if (beendet || b.disabled) return;
    if (!gewaehlt) { sage(m, `Tipp erstmal ${def.zitat ? "eine Zeile" : "ein Werk"} an.`, "schlecht"); return; }
    if (b.dataset.id && gewaehlt.dataset.id === b.dataset.id) {
      [gewaehlt, b].forEach(x => { x.classList.add("richtig"); x.disabled = true; x.setAttribute("aria-pressed", "false"); });
      gewaehlt = null;
      geloest += 1;
      sage(m, "Richtig", "gut");
      if (geloest === def.paare.length) {
        sage(m, "Richtig", "gut");
        aufgabeFertig(nr, idx);
      }
    } else {
      b.classList.add("falsch");
      setTimeout(() => b.classList.remove("falsch"), 500);
      gewaehlt.setAttribute("aria-pressed", "false");
      gewaehlt = null;
      sage(m, "Falsch", "schlecht");
      strafe(STRAFE_FALSCH);
    }
  }));

  links.forEach(b => linkeSpalte.append(b));
  rechts.forEach(b => rechteSpalte.append(b));
  raster.append(linkeSpalte, rechteSpalte);
  wrap.insertBefore(raster, m);
}

const BAUER = { wahl: bauWahl, mehrfach: bauMehrfach, paare: bauPaare };

function baueStation(nr) {
  const box = $(`#aufgaben-s${nr}`);
  box.replaceChildren();
  erledigt[nr] = new Set();
  $(`#weiter-s${nr}`).classList.add("versteckt");
  STATIONEN[nr].forEach((def, i) => {
    const wrap = aufgabenKopf(box, i, STATIONEN[nr].length, def);
    BAUER[def.typ](wrap, def, nr, i);
  });
}

/* ------------------------------------------------------------------ Spielablauf */
function zuruecksetzen() {
  stoppeUhr();
  beendet = false;
  strafSek = 0;
  [1, 2, 3, 4].forEach(baueStation);
  $$("#schluessel .slot").forEach(s => s.classList.remove("voll"));
  $("#uhr").textContent = formatiere(DAUER_SEK);
  $("#uhr").classList.remove("knapp", "strafe");
  $("#ende").classList.add("versteckt");
  $("#lupe").classList.add("versteckt");
}

function zumStart() {
  zuruecksetzen();
  $("#kopf").classList.add("versteckt");
  zeigeStation(0);
}

function starteSpiel() {
  zuruecksetzen();
  $("#kopf").classList.remove("versteckt");
  zeigeStation(1);
  starteUhr();
}

/* ------------------------------------------------------------------ Bild */
function initBild() {
  const bild = $("#bild");
  const fehler = $("#bild-fehler");
  let quellen = [];
  try { quellen = JSON.parse(bild.dataset.quellen || "[]"); } catch (e) { quellen = []; }
  let nr = Math.max(0, quellen.indexOf(bild.getAttribute("src")));

  // Jede Quelle der Reihe nach probieren; erst wenn alle scheitern, kommt die Fehlermeldung.
  const fehlgeschlagen = () => {
    nr += 1;
    if (nr < quellen.length) {
      bild.src = quellen[nr];
    } else {
      bild.classList.add("versteckt");
      fehler.classList.remove("versteckt");
      $("#btn-lupe").classList.add("versteckt");
    }
  };
  bild.addEventListener("error", fehlgeschlagen);
  // Falls das Bild schon vor diesem Skript gescheitert ist:
  if (bild.complete && bild.naturalWidth === 0) fehlgeschlagen();

  $("#btn-lupe").addEventListener("click", () => {
    $("#lupe-bild").src = bild.currentSrc || bild.src;
    $("#lupe").classList.remove("versteckt");
  });
  $("#btn-lupe-zu").addEventListener("click", () => $("#lupe").classList.add("versteckt"));
}

/* ------------------------------------------------------------------ Init */
document.addEventListener("DOMContentLoaded", () => {
  $("#btn-start").addEventListener("click", starteSpiel);
  $("#btn-neu").addEventListener("click", zumStart);
  $("#btn-ende-neu").addEventListener("click", zumStart);
  initBild();
  zumStart();
});
