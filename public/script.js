/* Nacht im Impressionismus – Spiellogik
   Reines JavaScript, keine Abhängigkeiten. Der Spielstand lebt nur im Browser. */
"use strict";

const DAUER_SEK = 15 * 60;
const STRAFE_FALSCH = 10;   // Sekunden Abzug: falsche Einzelantwort / falsche Zuordnung
const STRAFE_MEHRFACH = 15; // Sekunden Abzug: falsch abgegebene Mehrfachauswahl
const BUCHSTABEN = ["R", "U", "H", "E"];

/* ------------------------------------------------------------------
   Inhalte
   typ "wahl":    genau eine Antwort stimmt (index in "richtig")
   typ "mehrfach": mehrere Aussagen stimmen (r: true)
   typ "paare":   Zeile ↔ Bildelement
   ------------------------------------------------------------------ */
const STATIONEN = {
  1: [
    {
      typ: "wahl",
      frage: "Im Himmel passiert am meisten. Womit macht Van Gogh die Bewegung sichtbar?",
      optionen: [
        "Mit langen, gebogenen Pinselstrichen, die als Wellen und Spiralen über den Himmel laufen und den Wind wie eine Strömung zeigen.",
        "Mit winzigen, gleichmäßig gesetzten Farbpunkten, die sich erst aus der Ferne zu Bewegung mischen.",
        "Mit glatten, kaum sichtbaren Übergängen, die den Himmel ruhig und spiegelglatt wirken lassen.",
        "Mit klar abgegrenzten, flächigen Farbblöcken, in denen man keinen Pinselstrich erkennt."
      ],
      richtig: 0,
      erklaerung: "Richtig. Der dicke, sichtbare Pinselstrich ist hier das Hauptmittel: Den Wind muss man nicht erklären, man sieht ihn. Farbpunkte wären Pointillismus, etwa bei Seurat."
    },
    {
      typ: "wahl",
      frage: "Zwei senkrechte Formen stehen im Bild: der Kirchturm im Dorf und die Zypresse links vorn. Welche Beschreibung trifft ihre Wirkung?",
      optionen: [
        "Beide sind gleich groß und gleich ruhig und halten das Bild im Gleichgewicht.",
        "Der Turm überragt alles und ist das eigentliche Hauptmotiv, die Zypresse ist nur Beiwerk am Rand.",
        "Der Turm ist klein und fest und sitzt ruhig im Tal. Die Zypresse ist riesig, fast schwarz und züngelt wie eine Flamme nach oben: Sie wirkt bedrohlich.",
        "Die Zypresse ist hell und leicht, der Turm dunkel und schwer. So entsteht ein freundlicher Kontrast."
      ],
      richtig: 2,
      erklaerung: "Genau. Zypressen gelten in Südeuropa als Friedhofsbäume. Hier verbindet sie Erde und Himmel und macht die Nacht unheimlich, während der Turm für Geborgenheit steht."
    },
    {
      typ: "wahl",
      frage: "Die Stimmung des Bildes ist widersprüchlich. Welche Beschreibung trifft sie am genauesten?",
      optionen: [
        "Ein heiterer, unbeschwerter Abend, an dem alles gleichmäßig leuchtet.",
        "Eine nüchterne Ansicht des Ortes Saint-Rémy, so genau wie auf einem Foto.",
        "Unten liegt ein stilles Dorf, oben und links wirkt alles aufgewühlt: Geborgenheit und Furcht stehen im selben Bild nebeneinander.",
        "Eine leere, tote Nacht, in der es weder Licht noch Leben gibt."
      ],
      richtig: 2,
      erklaerung: "Ja. Van Gogh malte das Bild im Juni 1889 aus der Erinnerung, mit Blick aus seinem Zimmer in der Heilanstalt von Saint-Rémy. Das Dorf ist zum Teil erfunden: Es geht um das Gefühl, nicht um Genauigkeit."
    }
  ],

  2: [
    {
      typ: "paare",
      frage: "Ordne jeder Gedichtzeile das Bildelement zu, das sie am besten trifft.",
      hinweis: "Tippe zuerst eine Zeile, dann das Element. Achte auf einzelne Wörter: »andachtvoll«, »Atem«, »kommt und geht«, »für immer«.",
      paare: [
        { id: "a", zeile: "Die Sommernacht, und andachtvoll der dunkle Garten", element: "Das schlafende Dorf mit dem Kirchturm" },
        { id: "b", zeile: "Der dunkle Garten, draus ein kalter Atem weht", element: "Die Wirbel am Himmel" },
        { id: "c", zeile: "Und immer kommt und geht darin der Mond", element: "Die Mondsichel mit hellem Hof" },
        { id: "d", zeile: "Doch auszudenken, daß wir müde einst für immer gehn", element: "Die schwarze Zypresse vorn" }
      ],
      erklaerung: "Alles passt. »Andachtvoll« ruft Kirche und Stille auf, der »kalte Atem« ist der Wind, der Mond »kommt und geht« wie das wechselnde Licht. Und die Zypresse steht für das, was im Gedicht am Ende durchbricht: der Gedanke ans Vergehen."
    },
    {
      typ: "wahl",
      frage: "Wie verändert sich der Ton des Gedichts von der ersten zur zweiten Strophe?",
      optionen: [
        "Es bleibt von der ersten bis zur letzten Zeile ein heiteres Naturidyll.",
        "Es beginnt düster und endet mit einem Sonnenaufgang voller Hoffnung.",
        "Es wechselt von der Naturbeschreibung zu einer politischen Anklage gegen die Stadt.",
        "Es beginnt als ruhiges, andächtiges Nachtbild und kippt am Ende in einen beklemmenden, ganz persönlichen Gedanken an die Vergänglichkeit des Menschen."
      ],
      richtig: 3,
      erklaerung: "Ja. Erst schaut der Dichter in den Garten, dann auf sich selbst: Der Mond kommt unermüdlich wieder, die Menschen aber werden müde und vergehen. Aus der Ruhe wird Furcht, wie bei Van Gogh."
    }
  ],

  3: [
    {
      typ: "wahl",
      frage: "Hör dir die ersten ein, zwei Minuten an. Was prägt den Anfang?",
      optionen: [
        "Ein treibender Dreiertakt wie bei einem Walzer.",
        "Ein kurzes, hart angeschlagenes Motiv, das sich ständig wiederholt.",
        "Eine weiche, leise Melodie, die in Bögen steigt und fällt, getragen von gebrochenen Akkorden. Kein Marsch, kein Tanz.",
        "Eine einzelne Melodielinie ganz ohne Begleitung."
      ],
      richtig: 2,
      erklaerung: "Richtig. Die Töne wechseln hoch und runter, aber nie ruckartig. Der Titel (»Mondschein«) passt dazu: Man hört eher Licht auf Wasser als eine Handlung."
    },
    {
      typ: "wahl",
      frage: "In der Mitte wird die Musik bewegter: Die Begleitung rollt in Wellen über die Tasten. Wie geht das Stück weiter?",
      optionen: [
        "Es steigert sich zu einem emotionalen Höhepunkt und kehrt dann in die leise Stimmung des Anfangs zurück.",
        "Es bricht plötzlich ab und endet mit einem lauten Schlussakkord.",
        "Es bleibt von der ersten bis zur letzten Note gleich laut und gleich bewegt.",
        "Es wechselt in ein schnelles, tänzerisches Finale."
      ],
      richtig: 0,
      erklaerung: "Genau. Ruhig, dabei emotional sehr intensiv: Das Stück atmet auf und ab und verklingt am Ende fast unhörbar. Ein flüchtiger Augenblick, kein großes Finale."
    },
    {
      typ: "mehrfach",
      frage: "Warum zählt man »Clair de lune« zur impressionistischen Musik?",
      hinweis: "Mehrere Antworten stimmen. Wähle alle richtigen und tippe dann auf »Prüfen«.",
      optionen: [
        { t: "Klangfarbe und Stimmung zählen mehr als ein klarer, zielstrebiger Handlungsverlauf.", r: true },
        { t: "Die Harmonien wirken schwebend: Akkorde werden eher wie Farben nebeneinandergesetzt als streng aufgelöst.", r: true },
        { t: "Das Stück malt eine Stimmung, die von einem Gedicht über Mondlicht angeregt wurde, und erzählt keine Geschichte.", r: true },
        { t: "Es ist streng nach den Regeln einer Sonatenform gebaut, wie ein klassischer Kopfsatz.", r: false },
        { t: "Ein Held kämpft sich durch Sturm und Gefahr zum triumphalen Sieg.", r: false }
      ],
      erklaerung: "Stimmt. Debussy wollte Eindrücke klanglich einfangen. (Den Begriff »Impressionismus« für seine Musik mochte er selbst übrigens nicht.)"
    }
  ],

  4: [
    {
      typ: "mehrfach",
      frage: "Welche Aussagen gelten für Bild, Gedicht und Klavierstück gemeinsam?",
      hinweis: "Vier Aussagen stimmen. Prüfe sie einzeln, nicht nach Gefühl.",
      optionen: [
        { t: "Sie halten eine Stimmung und einen einzelnen Augenblick fest, statt eine Handlung zu erzählen.", r: true },
        { t: "Sie führen weg von Hektik und Lärm der modernen Stadt, in Nacht, Natur und Stille.", r: true },
        { t: "Sie wollen nichts politisch durchsetzen: Sie wirken über Eindruck und Gefühl, nicht über eine Botschaft.", r: true },
        { t: "Das persönliche Empfinden zählt mehr als eine genaue Abbildung der Wirklichkeit.", r: true },
        { t: "Sie zeigen unmittelbar die Fabriken, Bahnhöfe und Arbeiter der Industrialisierung.", r: false },
        { t: "Sie feiern den hellen, heiteren Sommertag.", r: false },
        { t: "Sie folgen streng den klassischen Formregeln der Akademie.", r: false },
        { t: "Sie dokumentieren ein bestimmtes historisches Ereignis.", r: false }
      ],
      erklaerung: "Richtig. Die Industrialisierung kommt in keinem der drei Werke vor, und doch ist sie der Grund für ihre Sehnsucht: Sie sind eine Flucht aus dem Alltag, ohne ihn anzuklagen."
    },
    {
      typ: "wahl",
      frage: "Bild und Musik teilen die Sehnsucht nach Ruhe. Worin unterscheiden sie sich trotzdem am deutlichsten?",
      optionen: [
        "Van Gogh will politisch überzeugen, Debussy nicht.",
        "Van Goghs Himmel ist aufgewühlt und unruhig. Debussys Stück bleibt im Ganzen sanft und zieht die Hörerin eher in die Stille hinein.",
        "Die Musik erzählt eine Geschichte, das Bild zeigt nur Farben.",
        "Das Bild entstand im Freien vor der Natur, die Musik am Klavier nach einem Gemälde."
      ],
      richtig: 1,
      erklaerung: "Genau. Das Bild hält die innere Unruhe fest, die Musik die Beruhigung. Beide weichen dem Alltag aus, aber Van Gogh in einen Sturm am Himmel, Debussy in den Mondschein."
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
let aktuelleStation = 0;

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
  setTimeout(() => uhr.classList.remove("strafe"), 700); // danach wieder normale Farbe
  zeigeUhr();
}

function zeitAbgelaufen() {
  stoppeUhr();
  beendet = true;
  entladeVideos();
  const geschafft = Object.keys(STATIONEN).filter(n => erledigt[n] && erledigt[n].size === STATIONEN[n].length).length;
  $("#ende-text").textContent = geschafft === 0
    ? "Keine Station geschafft, und trotzdem nicht umsonst: Beim nächsten Mal weißt du, worauf du achten musst."
    : `Du hast ${geschafft} von 4 Stationen geschafft. Noch einmal von vorn, dann reicht die Zeit.`;
  $("#ende").classList.remove("versteckt");
}

/* ------------------------------------------------------------------ Videos */
function ladeVideo(container) {
  $$("iframe[data-src]", container).forEach(f => {
    if (!f.getAttribute("src")) f.setAttribute("src", f.dataset.src);
  });
}

function entladeVideos() {
  // Entfernt die Quelle, dadurch verstummt ein laufendes Video sofort.
  $$("iframe[data-src]").forEach(f => f.removeAttribute("src"));
}

/* ------------------------------------------------------------------ Stationen */
function zeigeStation(nr) {
  aktuelleStation = nr;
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
  p.append("Station geschafft. Dein Buchstabe: ");
  p.append(el("strong", "buchstabe", BUCHSTABEN[nr - 1]));
  weiter.append(p);
  const knopf = el("button", "knopf", nr === 4 ? "Zum Finale" : `Weiter zu Station ${nr + 1}`);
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
  let text = `Du warst in ${gebraucht} Minuten draußen`;
  text += strafSek > 0 ? `, inklusive ${strafSek} Sekunden Zeitstrafe für falsche Antworten.` : ", ohne einen einzigen Fehler.";
  $("#zeit-text").textContent = text;
}

/* ------------------------------------------------------------------ Aufgabentypen */
function aufgabenKopf(box, i, gesamt, def) {
  const wrap = el("div", "aufgabe");
  wrap.append(el("p", "aufgabe-nr", `Aufgabe ${i + 1} von ${gesamt}`));
  wrap.append(el("p", "frage", def.frage));
  if (def.hinweis) wrap.append(el("p", "hinweis", def.hinweis));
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
        sage(m, def.erklaerung, "gut");
        aufgabeFertig(nr, idx);
      } else {
        b.classList.add("falsch");
        b.disabled = true;
        sage(m, `Nicht ganz. −${STRAFE_FALSCH} Sekunden.`, "schlecht");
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
    b.addEventListener("click", () => {
      if (fertig || beendet) return;
      b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
      sage(m, "");
    });
    return b;
  });
  const pruefen = el("button", "knopf", "Prüfen");
  pruefen.type = "button";
  pruefen.addEventListener("click", () => {
    if (fertig || beendet) return;
    const gewaehlt = buttons.filter(b => b.getAttribute("aria-pressed") === "true");
    if (gewaehlt.length === 0) { sage(m, "Wähle zuerst mindestens eine Aussage.", "schlecht"); return; }
    const fehler = buttons.filter(b => (b.getAttribute("aria-pressed") === "true") !== b._richtig).length;
    if (fehler === 0) {
      fertig = true;
      buttons.forEach(b => {
        b.disabled = true;
        b.setAttribute("aria-pressed", "false");
        if (b._richtig) b.classList.add("richtig");
      });
      pruefen.disabled = true;
      sage(m, def.erklaerung, "gut");
      aufgabeFertig(nr, idx);
    } else {
      sage(m, `Bei ${fehler === 1 ? "einer Aussage" : fehler + " Aussagen"} liegst du noch daneben. −${STRAFE_MEHRFACH} Sekunden.`, "schlecht");
      strafe(STRAFE_MEHRFACH);
    }
  });
  buttons.forEach(b => wrap.insertBefore(b, m));
  wrap.insertBefore(pruefen, m);
}

function bauPaare(wrap, def, nr, idx) {
  const m = meldung(wrap);
  const raster = el("div", "paare");
  const linkeSpalte = el("div");
  const rechteSpalte = el("div");
  linkeSpalte.append(el("p", "spalte-titel", "Gedichtzeile"));
  rechteSpalte.append(el("p", "spalte-titel", "Bildelement"));

  let gewaehlt = null;
  let geloest = 0;

  const mache = (text, id, seite) => {
    const b = el("button", "antwort", seite === "links" ? `„${text}“` : text);
    b.type = "button";
    b.dataset.id = id;
    b.dataset.seite = seite;
    return b;
  };
  const links = mischen(def.paare).map(p => mache(p.zeile, p.id, "links"));
  const rechts = mischen(def.paare).map(p => mache(p.element, p.id, "rechts"));

  links.forEach(b => b.addEventListener("click", () => {
    if (beendet || b.disabled) return;
    links.forEach(x => x.setAttribute("aria-pressed", "false"));
    b.setAttribute("aria-pressed", "true");
    gewaehlt = b;
    sage(m, "");
  }));

  rechts.forEach(b => b.addEventListener("click", () => {
    if (beendet || b.disabled) return;
    if (!gewaehlt) { sage(m, "Tippe zuerst eine Gedichtzeile an.", "schlecht"); return; }
    if (gewaehlt.dataset.id === b.dataset.id) {
      [gewaehlt, b].forEach(x => { x.classList.add("richtig"); x.disabled = true; x.setAttribute("aria-pressed", "false"); });
      gewaehlt = null;
      geloest += 1;
      sage(m, `${geloest} von ${def.paare.length} zugeordnet.`, "gut");
      if (geloest === def.paare.length) {
        sage(m, def.erklaerung, "gut");
        aufgabeFertig(nr, idx);
      }
    } else {
      b.classList.add("falsch");
      setTimeout(() => b.classList.remove("falsch"), 500);
      gewaehlt.setAttribute("aria-pressed", "false");
      gewaehlt = null;
      sage(m, `Das passt nicht. −${STRAFE_FALSCH} Sekunden.`, "schlecht");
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
  let reserveVersucht = false;

  const fehlgeschlagen = () => {
    if (!reserveVersucht && bild.dataset.reserve) {
      reserveVersucht = true;
      bild.src = bild.dataset.reserve;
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
