"""Escape Room »Nacht im Impressionismus« – kleine Flask-App.

Bewusst schlicht gehalten, damit sie ohne Zusatzkonfiguration auf Vercel läuft:
- Vercel erkennt `app.py` mit der Variable `app` von selbst (kein vercel.json nötig).
- Statische Dateien liegen in `public/` und werden auf Vercel direkt vom CDN
  ausgeliefert (dort unter /style.css und /script.js).
- Lokal übernimmt Flask dieselben Dateien aus `public/` – gleiche URLs, gleiches Ergebnis.
- Kein Datenbank- oder Session-Zustand: Das Spiel läuft komplett im Browser.
"""
import urllib.error
import urllib.request

from flask import Flask, Response, render_template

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
        "id": "Sl47pM-xCZE",
        "titel": "Art in a Minute: Impressionismus – Belvedere Museum Wien",
    },
    # Lied in Station 3
    "lied_video": {
        "id": "s36APK5mZ4c",
        "titel": "Debussy: Clair de lune (Suite bergamasque) – Chamber Music Society of Lincoln Center",
    },
    # Gemälde in Station 1: Wikimedia Commons, gemeinfrei.
    # Der Browser probiert die Quellen der Reihe nach (siehe script.js, initBild):
    #   1. /img/sternennacht.jpg   eigene Datei in public/img/ (optional, am zuverlässigsten)
    #   2. /bild                   der Server holt das Bild bei Wikimedia und liefert es aus
    #   3. Wikimedia direkt        1280-Pixel-Vorschau
    #   4. Wikimedia Special:FilePath als Reserve
    "bild": {
        "quellen": [
            "/img/sternennacht.jpg",
            "/bild",
            "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/"
            "Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/"
            "1280px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
            "https://commons.wikimedia.org/wiki/Special:FilePath/"
            "Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg?width=1280",
        ],
        "seite": "https://commons.wikimedia.org/wiki/File:"
                 "Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
    },
}

# Adressen, bei denen der Server das Bild abholt (erste, die klappt, gewinnt).
BILD_ABRUF = [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/"
    "Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1280px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/"
    "Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/960px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
]
# Wikimedia verlangt einen erkennbaren User-Agent mit Kontaktmöglichkeit.
USER_AGENT = "MusicProjectEscapeRoom/1.0 (https://github.com/Evodragon976/Music-project)"
MAX_BILD_BYTES = 8_000_000
_bild_cache = {"daten": None, "typ": None}


def _bild_holen():
    """Holt das Gemälde einmal pro Serverinstanz und merkt es sich."""
    if _bild_cache["daten"] is not None:
        return _bild_cache["daten"], _bild_cache["typ"]
    for url in BILD_ABRUF:
        try:
            anfrage = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(anfrage, timeout=8) as antwort:
                typ = antwort.headers.get_content_type()
                daten = antwort.read(MAX_BILD_BYTES + 1)
        except (urllib.error.URLError, TimeoutError, OSError):
            continue
        if typ.startswith("image/") and 0 < len(daten) <= MAX_BILD_BYTES:
            _bild_cache.update(daten=daten, typ=typ)
            return daten, typ
    return None, None


@app.route("/")
def index():
    return render_template("index.html", medien=MEDIEN)


@app.route("/bild")
def bild():
    daten, typ = _bild_holen()
    if daten is None:
        return Response("Das Bild ist gerade nicht erreichbar.", status=502,
                        headers={"Cache-Control": "no-store"})
    # Einen Monat im CDN und einen Tag im Browser zwischenspeichern.
    return Response(daten, mimetype=typ,
                    headers={"Cache-Control": "public, max-age=86400, s-maxage=2592000"})


@app.route("/health")
def health():
    return {"status": "ok"}


if __name__ == "__main__":
    # Lokal starten:  python app.py  ->  http://127.0.0.1:5000
    app.run(debug=True, host="0.0.0.0", port=5000)
