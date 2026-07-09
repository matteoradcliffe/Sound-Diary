# Speech-to-Emotion Diary

A voice diary prototype that transcribes a WAV audio entry with Whisper, classifies the transcript's emotions, and displays the results in a React dashboard.

## Project Structure

- `app.py` - Flask API for audio upload, transcription, and emotion classification.
- `Main.py` - Standalone script for testing transcription and classification from `test.wav`.
- `Diary-AI-Client/` - Vite + React frontend.

## Backend Setup

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

The API runs at `http://127.0.0.1:5000`.

## Frontend Setup

```bash
npm install
npm run dev
```

The frontend runs with Vite and expects the Flask backend to be available at `http://127.0.0.1:5000`.

## Build

```bash
npm run build
```
