from flask import Flask, request, jsonify
from flask_cors import CORS
import whisper
from transformers import pipeline
model = whisper.load_model("base")
emotion_classifier = pipeline("text-classification", model="j-hartmann/emotion-english-distilroberta-base", top_k=None)

app = Flask(__name__)
CORS(app, resources={r"/*":{"origins": "*"}})

@app.route("/", methods=["GET"])
def home():
    return "Dairy AI is up!"

@app.route("/upload", methods=["POST"])
def upload_audio():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400
    
    audio_file = request.files["file"]
    file_path = "temp.wav"
    audio_file.save(file_path)

    result = model.transcribe(file_path)
    emotions = emotion_classifier(result["text"])

    def get_score(x):
        return x["score"]

    top_emotion = max(emotions[0], key = get_score)
    print("This is the top emotion")

    
    print("DEBUG: Transcribed text:", result["text"])
    print("DEBUG: Emotions:", emotions)
    return jsonify({
        "text" : result["text"],
        "top_emotion" : top_emotion,
        "emotions": emotions
    })

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)

    