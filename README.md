# Music project — Escape Room „Nacht im Impressionismus“

Interaktives, minimalistisches Browser-basiertes Escape-Room-Spiel zum Thema
**Musik und Kunst im Impressionismus**. Für Tablets optimiert (Touch), auf
Deutsch, mit 15-Minuten-Countdown und fünf Stationen:

1. **Start & Regeln**
2. **Bildbeschreibung** — Van Goghs „Die Sternennacht“ (1889)
3. **Gedicht-Vergleich** — Textzeilen aus Max Dauthendeys „Die Sommernacht“ zuordnen
4. **Lied-Analyse** — Debussys „Clair de Lune“
5. **Vergleich Musik & Bild** — Multiple-Choice
6. **Finale** — Restzeit + Zusammenfassung der Impressionismus-Merkmale
   (Industrialisierung, Urbanisierung, Wunsch nach Ruhe und Natur)

## Projektstruktur

    app.py               Flask-App (Vercel-tauglich)
    requirements.txt     Abhängigkeiten (nur Flask)
    vercel.json          Deployment-Konfiguration für Vercel
    templates/index.html
    static/style.css
    static/script.js

## Lokal testen

    python3 -m venv .venv && source .venv/bin/activate
    pip install -r requirements.txt
    python app.py          # -> http://127.0.0.1:5000

Am Tablet im selben WLAN: `http://<deine-PC-IP>:5000` (dazu in app.py
`app.run(debug=True, host="0.0.0.0")` setzen).

## Auf GitHub pushen

    git init && git add . && git commit -m "Escape-Room: Nacht im Impressionismus"
    git branch -M main
    git remote add origin https://github.com/Evodragon976/Music-project.git
    git push -u origin main

## Auf Vercel deployen

Repo bei Vercel importieren (Framework: Other). `vercel.json` leitet alle
Anfragen an `app.py`. Keine Variablen, keine Datenbank nötig.
