from flask import Flask, request, jsonify
from flask_cors import CORS
import torch
import json

from controllers.audio_controller import AudioController
from controllers.nlp_controller import NLPController
from controllers.animation_controller import AnimationController

from mappings import PHRASES, WORDS, CHARACTERS  # assume separate file

app = Flask(__name__)
CORS(app)

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

audioCtrl = AudioController()
nlpCtrl = NLPController(model_path="isl_t5_final", device=device)
animCtrl = AnimationController(PHRASES, WORDS, CHARACTERS)


@app.route("/api/convert-to-animation", methods=["POST"])
def convert_to_animation():
    try:
        audio = request.files.get("audio")
        if not audio:
            return jsonify({"error": "Audio missing"}), 400

        text = audioCtrl.process_audio(audio)
        gloss = nlpCtrl.generate_gloss(text)
        animations = animCtrl.create_animation_sequence(gloss)

        return jsonify({
            "text": gloss,
            "animations": animations,
            "total_duration": sum(a["duration"] for a in animations)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/health")
def health():
    return jsonify({"status": "healthy"})


if __name__ == "__main__":
    app.run(port=5328, debug=True)
