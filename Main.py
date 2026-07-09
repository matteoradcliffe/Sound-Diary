import whisper
import json
from transformers import pipeline

model = whisper.load_model("base")
result = model.transcribe("test.wav")

emotion_classifier = pipeline("text-classification", model = "j-hartmann/emotion-english-distilroberta-base", return_all_scores=True)
emotions = emotion_classifier(result["text"])

def get_score(x):
    return x["score"]

top_emotion = max(emotions[0], key = get_score)
print("This is the top emotion")

diary_analyses = {
    "text" : result["text"],
    "emotions":{
        "label": top_emotion["label"],
        "score": top_emotion["score"]
    }
}

print(diary_analyses)

with open("diary_entry.json", "w") as f:
    json.dump(diary_analyses, f, indent=4)

