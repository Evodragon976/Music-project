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
      frage: "Der Himmel ist das Unruhigste am Bild. Wie macht Van Gogh die Bewegung sichtbar?",
      optionen: [
        "Mit langen, gebogenen Pinselstrichen. Sie laufen als Wellen und Spiralen über den Himmel und zeigen den Wind.",
        "Mit winzigen Farbpunkten, die sich erst aus der Ferne zu Bewegung mischen.",
        "Mit weichen, kaum sichtbaren Übergängen, die den Himmel glatt wie Wasser wirken lassen.",
        "Mit flachen Farbblöcken, bei denen man keinen Pinselstrich erkennt."
      ],
      richtig: 0,
      erklaerung: "Der dicke, sichtbare Pinselstrich ist das Hauptmittel. Den Wind sieht man, er muss nicht erklärt werden. Farbpunkte wären Pointillismus, wie bei Seurat."
    },
    {
      typ: "wahl",
      frage: "Zwei senkrechte Formen stehen im Bild: der Kirchturm unten im Dorf und die Zypresse links vorn. Wie wirken sie?",
      optionen: [
        "Beide sind gleich groß und gleich ruhig. Sie halten das Bild im Gleichgewicht.",
        "Der Turm überragt alles und ist das Hauptmotiv. Die Zypresse ist nur Beiwerk am Rand.",
        "Der Turm ist klein und sitzt ruhig im Tal. Die Zypresse ist riesig, fast schwarz und züngelt wie eine Flamme nach oben. Sie wirkt bedrohlich.",
        "Die Zypresse ist hell und leicht, der Turm dunkel und schwer. Das wirkt freundlich."
      ],
      richtig: 2,
      erklaerung: "Zypressen gelten in Südeuropa als Friedhofsbäume. Hier verbindet sie Erde und Himmel und macht die Nacht unheimlich. Der Turm steht für Geborgenheit."
    },
    {
      typ: "wahl",
      frage: "Wie lässt sich die Stimmung des Bildes am besten beschreiben?",
      optionen: [
        "Ein heiterer, unbeschwerter Abend, an dem alles gleichmäßig leuchtet.",
        "Eine nüchterne Ansicht eines Dorfes, so genau wie ein Foto.",
        "Unten liegt ein stilles Dorf, oben und links ist alles in Aufruhr. Geborgenheit und Furcht stehen im selben Bild.",
        "Eine leere, tote Nacht ohne Licht und ohne Leben."
      ],
      richtig: 2,
      erklaerung: "Beides gehört zusammen: Das Bild ist dunkel und trotzdem voller Leben."
    },
    {
      typ: "wahl",
      frage: "Wie ist das Bild entstanden?",
      optionen: [
        "Vor Ort bei Nacht, mit der Staffelei im Freien.",
        "Aus dem Gedächtnis, in seinem Zimmer in einer Heilanstalt in Südfrankreich. Der Blick aus dem Fenster mischt sich mit Erfundenem.",
        "Nach einer Fotografie des Dorfes.",
        "Als Auftrag für eine Dorfkirche."
      ],
      richtig: 1,
      erklaerung: "Van Gogh malte es im Juni 1889 in Saint-Rémy, tagsüber und aus der Erinnerung. Die Impressionisten malten meist direkt vor dem Motiv. Deshalb gilt er heute als Postimpressionist."
    }
  ],

  2: [
    {
      typ: "paare",
      frage: "Ordne jeder Zeile das Bildelement zu, das am besten passt.",
      hinweis: "Tippe erst eine Zeile an, dann das Element. Achte auf einzelne Wörter: »andachtvoll«, »Atem«, »kommt und geht«, »für immer«.",
      titelLinks: "Gedichtzeile",
      titelRechts: "Bildelement",
      zitat: true,
      paare: [
        { id: "a", links: "Die Sommernacht, und andachtvoll der dunkle Garten", rechts: "Das schlafende Dorf mit dem Kirchturm" },
        { id: "b", links: "Der dunkle Garten, draus ein kalter Atem weht", rechts: "Die Wirbel am Himmel" },
        { id: "c", links: "Und immer kommt und geht darin der Mond", rechts: "Die Mondsichel mit hellem Hof" },
        { id: "d", links: "Doch auszudenken, daß wir müde einst für immer gehn", rechts: "Die schwarze Zypresse vorn" }
      ],
      erklaerung: "Alles passt. »Andachtvoll« klingt nach Kirche und Stille, der »kalte Atem« ist der Wind, und der Mond »kommt und geht« wie das wechselnde Licht. Die Zypresse steht für den Gedanken ans Vergehen, der im Gedicht zuletzt kommt."
    },
    {
      typ: "wahl",
      frage: "Wie verändert sich der Ton von der ersten zur zweiten Strophe?",
      optionen: [
        "Das Gedicht bleibt von der ersten bis zur letzten Zeile ein heiteres Naturbild.",
        "Es beginnt düster und endet mit einem Sonnenaufgang voller Hoffnung.",
        "Aus der Naturbeschreibung wird eine politische Anklage gegen die Stadt.",
        "Es beginnt als ruhiges, andächtiges Nachtbild. Am Ende kippt es in einen beklemmenden Gedanken an die eigene Vergänglichkeit."
      ],
      richtig: 3,
      erklaerung: "Erst schaut der Dichter in den Garten, dann auf sich selbst. Der Mond kommt immer wieder, die Menschen werden müde und gehen. Aus Ruhe wird Furcht, ähnlich wie bei Van Gogh."
    },
    {
      typ: "wahl",
      frage: "In der zweiten Strophe »wird nicht müde« der Mond. Wem stellt der Dichter ihn gegenüber?",
      optionen: [
        "Den Sternen, die nach und nach erlöschen.",
        "Dem Garten, der im Herbst verdorrt.",
        "Dem Menschen, der müde wird und für immer geht.",
        "Dem Tag, der bald anbricht."
      ],
      richtig: 2,
      erklaerung: "Der Mond kehrt immer wieder, der Mensch nicht. Diese Spannung macht die letzten beiden Zeilen so schwer."
    },
    {
      typ: "wahl",
      frage: "Welche Zeile beschreibt vor allem etwas, das man spürt, und weniger etwas, das man sieht?",
      optionen: [
        "Derselbe Mond, der all die großen Bäume klein gesehen,",
        "Und immer kommt und geht darin der Mond",
        "Sehr kühl vom kaltgewordnen Schweiß der Erde.",
        "Unwissend stumm gekommen, unwissend stumm vergehen."
      ],
      richtig: 2,
      erklaerung: "Hier geht es um Kälte auf der Haut, nicht um ein Bild vor Augen. Solche Sinneseindrücke gehören zu dem, was man impressionistisch nennt."
    }
  ],

  3: [
    {
      typ: "wahl",
      frage: "Hör die ersten ein, zwei Minuten. Was fällt am Anfang auf?",
      optionen: [
        "Ein treibender Dreiertakt wie bei einem Walzer.",
        "Ein kurzes, hart angeschlagenes Motiv, das sich ständig wiederholt.",
        "Eine weiche, leise Melodie, die in Bögen steigt und fällt. Darunter laufen gebrochene Akkorde. Es klingt weder nach Marsch noch nach Tanz.",
        "Eine einzelne Melodielinie ganz ohne Begleitung."
      ],
      richtig: 2,
      erklaerung: "Die Töne gehen hoch und runter, aber nie ruckartig. Man hört eher Licht auf Wasser als eine Handlung."
    },
    {
      typ: "wahl",
      frage: "In der Mitte wird die Musik bewegter. Die Begleitung rollt in Wellen über die Tasten. Wie geht es weiter?",
      optionen: [
        "Sie steigert sich bis zu einem emotionalen Höhepunkt und kehrt dann in die leise Stimmung vom Anfang zurück.",
        "Sie bricht plötzlich ab und endet mit einem lauten Schlussakkord.",
        "Sie bleibt von der ersten bis zur letzten Note gleich laut und gleich schnell.",
        "Sie geht in ein schnelles, tänzerisches Finale über."
      ],
      richtig: 0,
      erklaerung: "Ruhig und trotzdem stark gefühlt. Am Ende verklingt das Stück fast unhörbar. Einen großen Schluss gibt es nicht, der Augenblick geht einfach vorbei."
    },
    {
      typ: "wahl",
      frage: "Woher hat das Stück seinen Namen?",
      optionen: [
        "Von einem Gemälde Claude Monets.",
        "Von einem Gedicht des französischen Dichters Paul Verlaine, das »Clair de lune« heißt.",
        "Von einem Spaziergang Debussys bei Vollmond, den er in einem Brief beschrieb.",
        "Von einem französischen Volkslied."
      ],
      richtig: 1,
      erklaerung: "Verlaines Gedicht erschien 1869 in der Sammlung »Fêtes galantes«. Debussy hat Verlaine mehrfach vertont. »Clair de lune« heißt übersetzt »Mondschein«."
    },
    {
      typ: "mehrfach",
      frage: "Warum zählt man das Stück zur impressionistischen Musik?",
      hinweis: "Mehrere Antworten stimmen. Wähle alle richtigen und tippe dann auf »Prüfen«.",
      optionen: [
        { t: "Klangfarbe und Stimmung sind wichtiger als ein klarer Handlungsverlauf.", r: true },
        { t: "Die Harmonien schweben. Akkorde stehen eher wie Farben nebeneinander, als dass sie streng aufgelöst werden.", r: true },
        { t: "Das Stück malt die Stimmung eines Mondscheins. Eine Geschichte erzählt es nicht.", r: true },
        { t: "Es ist streng nach der Sonatenform gebaut, wie ein klassischer erster Satz.", r: false },
        { t: "Ein Held kämpft sich durch einen Sturm und siegt am Ende.", r: false }
      ],
      erklaerung: "Debussy wollte Eindrücke in Klang fassen. Den Begriff »Impressionismus« für seine Musik mochte er selbst allerdings nicht."
    }
  ],

  4: [
    {
      typ: "mehrfach",
      frage: "Welche Aussagen gelten für Bild, Gedicht und Klavierstück gleichermaßen?",
      hinweis: "Vier Aussagen stimmen. Prüf jede einzeln.",
      optionen: [
        { t: "Sie halten einen Augenblick und eine Stimmung fest. Eine Handlung erzählen sie nicht.", r: true },
        { t: "Sie führen weg von Lärm und Hektik der Stadt, hin zu Nacht, Natur und Stille.", r: true },
        { t: "Sie wollen nichts politisch durchsetzen. Sie wirken über Eindruck und Gefühl.", r: true },
        { t: "Das persönliche Empfinden zählt mehr als eine genaue Abbildung der Wirklichkeit.", r: true },
        { t: "Sie zeigen Fabriken, Bahnhöfe und Arbeiter der Industrialisierung.", r: false },
        { t: "Sie feiern einen hellen, heiteren Sommertag.", r: false },
        { t: "Sie folgen streng den Formregeln der Akademie.", r: false },
        { t: "Sie halten ein bestimmtes historisches Ereignis fest.", r: false }
      ],
      erklaerung: "Die Industrialisierung taucht in keinem der drei Werke auf. Trotzdem ist sie der Grund für die Sehnsucht: Alle drei sind ein Rückzug aus dem Alltag, ohne ihn anzuklagen."
    },
    {
      typ: "paare",
      frage: "Jedes Werk hält den Augenblick mit anderen Mitteln fest. Ordne zu.",
      hinweis: "Tippe erst ein Werk an, dann das passende Mittel. Eines der Mittel gehört zu keinem der drei.",
      titelLinks: "Werk",
      titelRechts: "Mittel",
      zitat: false,
      paare: [
        { id: "a", links: "Van Goghs Bild", rechts: "Sichtbare, wirbelnde Pinselstriche und kräftige Farben" },
        { id: "b", links: "Dauthendeys Gedicht", rechts: "Sinneseindrücke und Wiederholung (»kommt und geht«)" },
        { id: "c", links: "Debussys Lied", rechts: "Weiche Klangfarben und schwebende Harmonien" }
      ],
      ablenker: ["Ein streng gegliederter Aufbau nach festen Formregeln"],
      erklaerung: "Dasselbe Ziel, drei Handwerke: Pinsel, Wörter, Klang. Der strenge Formaufbau gehört zur Tradition, von der sich alle drei abgesetzt haben."
    },
    {
      typ: "wahl",
      frage: "Warum wurde Ruhe um 1890 zur Sehnsucht?",
      optionen: [
        "Industrialisierung und Urbanisierung: Fabriken, Eisenbahnen und schnell wachsende Städte machten das Leben lauter, schneller und enger.",
        "Es gab keine technischen Neuerungen mehr, und den Künstlern wurde langweilig.",
        "Landschaften zu malen war verboten, deshalb wichen die Künstler in die Nacht aus.",
        "Die Künstler wollten Fabrikarbeiter politisch mobilisieren."
      ],
      richtig: 0,
      erklaerung: "Wer es sich leisten konnte, suchte Ausgleich in der Natur. Genau dort standen die Staffeleien der Impressionisten."
    },
    {
      typ: "wahl",
      frage: "Bild und Lied suchen beide Ruhe. Worin unterscheiden sie sich am deutlichsten?",
      optionen: [
        "Van Gogh will politisch überzeugen, Debussy nicht.",
        "Van Goghs Himmel ist aufgewühlt und unruhig. Debussys Stück bleibt im Ganzen sanft und führt eher in die Stille hinein.",
        "Die Musik erzählt eine Geschichte, das Bild zeigt nur Farben.",
        "Das Bild entstand im Freien vor der Natur, die Musik am Klavier nach einem Gemälde."
      ],
      richtig: 1,
      erklaerung: "Das Bild hält die innere Unruhe fest, die Musik die Beruhigung. Beide weichen dem Alltag aus: Van Gogh in einen Sturm am Himmel, Debussy in den Mondschein."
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
    ? "Keine Station geschafft. Versuch es noch einmal, diesmal mit etwas mehr Ruhe."
    : `Du hast ${geschafft} von 4 Stationen geschafft. Versuch es gleich noch einmal.`;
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
  p.append("Station geschafft. Dein Buchstabe:");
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
  $("#zeit-text").textContent = strafSek > 0
    ? `Du warst nach ${gebraucht} draußen. Falsche Antworten haben dich ${strafSek} Sekunden gekostet.`
    : `Du warst nach ${gebraucht} draußen, ohne einen einzigen Fehler.`;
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
        sage(m, `Das stimmt nicht. ${STRAFE_FALSCH} Sekunden Abzug.`, "schlecht");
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
    if (gewaehlt.length === 0) { sage(m, "Wähl zuerst mindestens eine Aussage aus.", "schlecht"); return; }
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
      sage(m, `Bei ${fehler === 1 ? "einer Aussage" : fehler + " Aussagen"} liegst du noch falsch. ${STRAFE_MEHRFACH} Sekunden Abzug.`, "schlecht");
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
    if (!gewaehlt) { sage(m, `Tipp zuerst ${def.zitat ? "eine Zeile" : "ein Werk"} an.`, "schlecht"); return; }
    if (b.dataset.id && gewaehlt.dataset.id === b.dataset.id) {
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
      sage(m, `Das passt nicht. ${STRAFE_FALSCH} Sekunden Abzug.`, "schlecht");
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
