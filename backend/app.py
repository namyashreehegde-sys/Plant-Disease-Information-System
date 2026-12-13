import json
from pathlib import Path
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"
DATA_FILE = Path(__file__).resolve().parent / "data" / "diseases.json"

app = Flask(__name__, static_folder=str(FRONTEND_DIR), static_url_path="")
CORS(app)


def load_diseases():
    with open(DATA_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


@app.route("/")
def serve_index():
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.route("/<path:filename>")
def serve_static(filename):
    return send_from_directory(FRONTEND_DIR, filename)


@app.route("/api/diseases", methods=["GET"])
def get_diseases():
    diseases = load_diseases()
    category = request.args.get("category", "").strip()
    query = request.args.get("q", "").strip().lower()

    if category and category.lower() != "all":
        diseases = [d for d in diseases if d["category"].lower() == category.lower()]

    if query:
        diseases = [
            d for d in diseases
            if query in d["name"].lower()
            or query in d["pathogen"].lower()
            or any(query in crop.lower() for crop in d["crops"])
            or any(query in sym.lower() for sym in d["symptoms"])
        ]

    return jsonify(diseases)


@app.route("/api/diseases/<disease_id>", methods=["GET"])
def get_disease_by_id(disease_id):
    diseases = load_diseases()
    for disease in diseases:
        if disease["id"] == disease_id:
            return jsonify(disease)
    return jsonify({"error": "Disease not found"}), 404


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
