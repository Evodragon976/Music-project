"""Flask App für Escape Room 'Nacht im Impressionismus'.

Struktur so gehalten, dass sie auf Vercel (Python Serverless) ohne Anpassungen läuft:
- Keine DB, keine Sessions, State nur clientseitig.
- Statische Dateien unter /static, Templates unter /templates.
- Einziger Endpunkt '/' rendert das Spiel.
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
    return {"status": "ok"}


if __name__ == "__main__":
    # Lokal: python app.py  -> http://127.0.0.1:5000
    app.run(debug=True, host="0.0.0.0", port=5000)