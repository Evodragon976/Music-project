"""Escape Room »Nacht im Impressionismus« – kleine Flask-App.

Bewusst schlicht gehalten, damit sie ohne Zusatzkonfiguration auf Vercel läuft:
- Vercel erkennt `app.py` mit der Variable `app` von selbst (kein vercel.json nötig).
- Statische Dateien liegen in `public/` und werden auf Vercel direkt vom CDN
  ausgeliefert (dort unter /style.css und /script.js).
- Lokal übernimmt Flask dieselben Dateien aus `public/` – gleiche URLs, gleiches Ergebnis.
- Kein Datenbank- oder Session-Zustand: Das Spiel läuft komplett im Browser.
"""
from flask import Flask, render_template

app = Flask(
    __name__,
    template_folder="templates",
    static_folder="public",
    static_url_path="",
)

# --- Medien -----------------------------------------------------------------
# Hier kannst du Bild und Videos austauschen, ohne den Rest anzufassen.
# YouTube-ID = der Teil nach "v=" in der Adresse (youtube.com/watch?v=<ID>).
MEDIEN = {
    # Einführungsvideo auf der Startseite (läuft vor dem Spielstart, Timer steht noch)
    "einfuehrung_video": {
        "id": "GbXXp8VDRRk",
        "titel": "Kunst des Impressionismus – Claude Monet",
    },
    # Lied in Station 3
    "lied_video": {
        "id": "s36APK5mZ4c",
        "titel": "Debussy: Clair de lune (Suite bergamasque) – Chamber Music Society of Lincoln Center",
    },
    # Gemälde in Station 1: Wikimedia Commons, gemeinfrei.
    "bild": {
        "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/"
               "Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/"
               "1280px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
        "reserve_url": "https://commons.wikimedia.org/wiki/Special:FilePath/"
                       "Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg?width=1280",
        "seite": "https://commons.wikimedia.org/wiki/File:"
                 "Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
    },
}


@app.route("/")
def index():
    return render_template("index.html", medien=MEDIEN)


@app.route("/health")
def health():
    return {"status": "ok"}


if __name__ == "__main__":
    # Lokal starten:  python app.py  ->  http://127.0.0.1:5000
    app.run(debug=True, host="0.0.0.0", port=5000)
