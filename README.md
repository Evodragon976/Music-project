# Music Project — Escape Room "Nacht im Impressionismus"

Interaktives, minimalistisches Browser-basiertes Escape-Room-Spiel zum Thema **Musik und Kunst im Impressionismus**.
Für Tablets optimiert (Touch), auf Deutsch, mit 15-Minuten-Countdown und fünf Stationen.

## Stationen
1. **Start & Regeln** — Willkommen, Spielregeln, Vorschau
2. **Bild** — Van Goghs »Sternennacht« (1889), 3 Multiple-Choice-Fragen
3. **Gedicht** — Max Dauthendeys »Sommernacht« (1902), Zuordnungsaufgabe (Textzeile ↔ Bildelement)
4. **Musik** — Debussys »Clair de Lune« (1905), YouTube-Link zum Anhören, 3 Analyse-Fragen
5. **Vergleich** — Was verbindet Bild, Wort, Klang? (Mehrfachauswahl, 6 Aussagen, 4 richtig)
6. **Finale** — Restzeit + elegante Zusammenfassung der Impressionismus-Merkmale (Industrialisierung, Urbanisierung, Wunsch nach Ruhe/Natur)

## Tech Stack
- **Backend:** Flask 3.x (Python), stateless, keine DB, läuft auf Vercel (Serverless)
- **Frontend:** HTML / CSS / Vanilla JS (ES2017+), Touch-first, keine Frameworks
- **Design:** Dunkler Nacht-Hintergrund, warme Gold-Akzente, Serifen-Schrift (Cormorant Garamond) für Poesie, Grotesk (DM Sans) für UI — bewusst nicht "KI-generiert" aussehend
- **Deployment:** Vercel-ready via `vercel.json`

## Lokal testen
```bash
# 1. Repository klonen
git clone https://github.com/Evodragon976/Music-project.git
cd Music-project

# 2. Virtual Environment & Dependencies
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# 3. Server starten
python app.py
# -> http://127.0.0.1:5000
```

**Auf Tablet im selben WLAN:** Ersetze `127.0.0.1` durch die lokale IP des Rechners (z. B. `http://192.168.1.42:5000`). In `app.py` steht `host="0.0.0.0"`, damit das geht.

## Auf GitHub pushen (Main Branch)
```bash
git add .
git commit -m "Escape Room: Nacht im Impressionismus — komplette Implementierung"
git push origin main
```

## Auf Vercel deployen
1. Repository bei Vercel importieren (Framework: **Other**)
2. Build Command: leer lassen (Vercel erkennt Python über `vercel.json`)
3. Output Directory: leer lassen
4. Environment Variables: keine nötig
5. Deploy — fertig. Die `vercel.json` leitet alle Requests an `app.py` weiter, statische Dateien unter `/static` werden direkt serviert.

## Projektstruktur
```
music-project/
├── app.py                 # Flask App (einziger Endpunkt /)
├── requirements.txt       # Flask, gunicorn
├── vercel.json            # Vercel-Konfiguration
├── .gitignore
├── README.md
├── templates/
│   └── index.html         # Komplettes Spiel-HTML
└── static/
    ├── style.css          # Design-System, Night-Theme, Touch-optimiert
    └── script.js          # Spiellogik (Timer, Stations, Validierung)
```

## Design-Entscheidungen (warum es nicht "KI-generiert" aussieht)
- **Eigene Farbwelt:** Kein Standard-Bootstrap/Tailwind-Look. Tiefe Nacht (`#0b0b0f`), warmes Papier (`#f4f0e6`), handverlesenes Gold (`#c99b4e`).
- **Zwei Schriften mit Zweck:** Cormorant Garamond (Serifen) für literarische Texte — Van Gogh, Debussy, Dauthendey verdienen Poesie. DM Sans (Grotesk) für UI — klar, funktional, modern.
- **Subtile Texturen:** Radiale Gradienten im Hintergrund (Gold-Schimmer, Violett-Dunst) statt flacher Farbe — wirkt wie gealtertes Papier bei Kerzenschein.
- **Micro-Interaktionen:** Buttons haben echte `:active`-Skalierung, Antworten wackeln bei Fehlern, Timer pulsiert bei <60s — kein statischer "Kasten-Look".
- **Asymmetrie & Atem:** Karten haben einen feinen Gold-Akzent oben (`::before`), Zitate bekommen ein riesiges, halbtransparentes Anführungszeichen — menschliche Unvollkommenheit statt Pixel-Perfektion.
- **Touch-first:** Mindesthöhe 52px, `touch-action: manipulation`, keine Hover-Abhängigkeit, große Treffflächen.

## Barrierefreiheit
- Semantisches HTML5 (`header`, `main`, `section`, `figure`, `blockquote`)
- ARIA-Labels & `aria-live` für Timer
- Fokus-Visible-States für Tastatur-Navigation
- Kontraste ≥ 4.5:1 (Gold auf Nacht, Papier auf Dunkel)
- `prefers-reduced-motion` wird respektiert (Animationen deaktivieren sich bei Systemeinstellung)

## Lizenz
MIT — frei nutzbar, anpassbar, teilbar.