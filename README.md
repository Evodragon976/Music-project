# Music project – Escape Room »Nacht im Impressionismus«

Ein kleines Browser-Spiel zu Musik und Kunst im Impressionismus: vier Stationen mit je vier Aufgaben und ein Finale,
15 Minuten Zeit, komplett auf Deutsch und für Tablets mit Touch-Bedienung gebaut.

| Station | Inhalt |
|---|---|
| Start | Regeln, kurzes Erklärvideo zum Impressionismus (YouTube, laut Titel »Art in a Minute«), die Uhr startet erst per Tippen |
| 1 | Van Gogh, *Die Sternennacht* (Bild von Wikimedia Commons): Pinselstrich, Turm und Zypresse, Stimmung, Entstehung |
| 2 | Max Dauthendey, *Die Sommernacht* (aus *Reliquien*, 1897): Zeilen dem Bild zuordnen, Ton, Mond und Mensch, Sinneseindruck |
| 3 | Debussy, *Clair de lune* (YouTube): Anfang, Mitte, Herkunft des Titels, Merkmale impressionistischer Musik |
| 4 | Vergleich von Bild, Gedicht und Lied: Gemeinsamkeiten, Mittel zuordnen, historischer Hintergrund, Unterschied |
| 5 | Restzeit, Schlüsselwort und Zusammenfassung (Industrialisierung, Urbanisierung, Wunsch nach Ruhe) |

**Spielregeln im Code:** Falsche Einzelantworten und falsche Zuordnungen kosten 10 Sekunden, eine falsch
abgegebene Mehrfachauswahl 15 Sekunden. Jede geschaffte Station liefert einen Buchstaben von »RUHE«.
Die Werte stehen oben in `public/script.js`.

## Gestaltung

Helle Kacheln auf hellgrauem Grund, Systemschrift (auf Apple-Geräten die dort eingebaute Schrift), große und eng gesetzte
Überschriften, runde Buttons und Dunkelgrün als einzige Akzentfarbe. Bewusst weggelassen: Verläufe, Schatten auf Kacheln,
Einblend-Animationen, Icons und externe Schriften. Die Farben stehen als Variablen oben in `public/style.css`.

## Projektstruktur

```
app.py              Flask-App, hier stehen auch Bild und YouTube-IDs (MEDIEN)
requirements.txt    nur Flask
templates/
  index.html        die ganze Seite
public/
  style.css         Gestaltung
  script.js         Aufgaben, Timer, Spiellogik
```

`public/` ist Absicht: Vercel liefert diesen Ordner direkt aus. Eine `vercel.json` ist nicht nötig,
Vercel erkennt `app.py` mit der Variable `app` von selbst.

## Lokal testen

```bash
git clone https://github.com/Evodragon976/Music-project.git
cd Music-project
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python app.py                    # -> http://127.0.0.1:5000
```

Auf dem Tablet im selben WLAN: `http://<IP-des-Rechners>:5000` öffnen.
Bild und Videos kommen aus dem Netz (Wikimedia, YouTube), du brauchst also Internet.

## Auf GitHub pushen

```bash
git add .
git commit -m "Escape Room überarbeitet"
git push origin <dein-branch>
```

## Auf Vercel veröffentlichen

1. Auf vercel.com das GitHub-Repository **Music-project** importieren.
2. Als Framework **Flask** wählen bzw. prüfen (steht es auf »Other«, wird nichts gebaut und die Seite zeigt 404). Build- und Output-Einstellungen unverändert lassen.
3. Deploy. Fertig.

## Medien austauschen

In `app.py` im Block `MEDIEN`:

- `einfuehrung_video` / `lied_video`: die YouTube-ID ist der Teil nach `v=` in der Adresse.
- `bild`: Liste von Quellen, die der Browser der Reihe nach probiert. Am zuverlässigsten ist eine eigene Datei:
  Lege das Gemälde als `public/img/sternennacht.jpg` ab, dann wird immer sie benutzt. Fehlt sie, holt der Server
  das Bild über `/bild` bei Wikimedia, danach greift der Browser direkt auf Wikimedia zu.

## Quellen

- Gedicht: Max Dauthendey (1867–1918), *Die Sommernacht*, aus *Reliquien* (1897). Textfassung nach
  Hans Bethge, *Deutsche Lyrik seit Liliencron*, Projekt Gutenberg. In anderen Ausgaben weicht einzelner
  Wortlaut leicht ab.
- Bild: Vincent van Gogh, *Die Sternennacht* (1889), Wikimedia Commons, gemeinfrei.
- Lied: Debussy, *Clair de lune*, Aufnahme der Chamber Music Society of Lincoln Center auf YouTube.
- Einführungsvideo: »Art in a Minute: Impressionismus« (Belvedere Museum Wien) auf YouTube. Die genaue Länge wurde nicht geprüft; gedacht ist etwa eine Minute.
