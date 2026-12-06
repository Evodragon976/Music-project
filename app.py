"""Escape-Room-Spiel 'Musik und Kunst im Impressionismus'.

Leichtgewichtiges Flask-Setup, bewusst so geschnitten, dass es ohne
Zusatzkonfiguration auf Vercel (Python-Serverless) läuft:
Die Spiellogik liegt komplett im Frontend, Flask liefert nur die Seite aus.
"""

from flask import Flask, render_template

app = Flask(
    __name__,
    template_folder="templates",
    static_folder="static",
    static_url_path="/static",
)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/health")
def health():
    """Kleiner Endpunkt für Deployment-Checks."""
    return {"status": "läuft"}


if __name__ == "__main__":
    # Nur für lokale Entwicklung; auf Vercel kümmert sich der Server darum.
    app.run(debug=True, port=5000)
