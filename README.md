# Music project – Escape Room »Nacht im Impressionismus«

Ein kleines Browser-Spiel zu Musik und Kunst im Impressionismus: vier Stationen und ein Finale,
15 Minuten Zeit, komplett auf Deutsch und für Tablets mit Touch-Bedienung gebaut.

| Station | Inhalt |
|---|---|
| Start | Regeln, kurzes Einstimmungs-Video (YouTube), Timer startet erst per Tippen |
| 1 | Van Gogh, *Die Sternennacht* (Bild von Wikimedia Commons): Pinselstrich, Turm und Zypresse, Stimmung |
| 2 | Max Dauthendey, *Die Sommernacht* (aus *Reliquien*, 1897): Zeilen dem Bild zuordnen, Wechsel im Ton |
| 3 | Debussy, *Clair de lune* (YouTube): Anfang, Mitte, Merkmale impressionistischer Musik |
| 4 | Vergleich von Bild, Gedicht und Lied: Gemeinsamkeiten und ein echter Unterschied |
| 5 | Restzeit, Schlüsselwort und Zusammenfassung (Industrialisierung, Urbanisierung, Wunsch nach Ruhe) |

**Spielregeln im Code:** Falsche Einzelantworten und falsche Zuordnungen kosten 10 Sekunden, eine falsch
abgegebene Mehrfachauswahl 15 Sekunden. Jede geschaffte Station liefert einen Buchstaben von »RUHE«.
Die Werte stehen oben in `public/script.js`.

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
2. Framework wird als Flask erkannt. Build- und Output-Einstellungen unverändert lassen.
3. Deploy. Fertig.

## Medien austauschen

In `app.py` im Block `MEDIEN`:

- `einfuehrung_video` / `lied_video`: die YouTube-ID ist der Teil nach `v=` in der Adresse.
- `bild`: Adresse der Bilddatei. Es gibt eine Reserve-Adresse, falls die erste nicht lädt.

## Quellen

- Gedicht: Max Dauthendey (1867–1918), *Die Sommernacht*, aus *Reliquien* (1897). Textfassung nach
  Hans Bethge, *Deutsche Lyrik seit Liliencron*, Projekt Gutenberg. In anderen Ausgaben weicht einzelner
  Wortlaut leicht ab.
- Bild: Vincent van Gogh, *Die Sternennacht* (1889), Wikimedia Commons, gemeinfrei.
- Lied: Debussy, *Clair de lune*, Aufnahme der Chamber Music Society of Lincoln Center auf YouTube.
- Video: »Kunst des Impressionismus – Claude Monet« (Lars Reimers) auf YouTube.
