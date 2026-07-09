# Speech-to-Emotion Diary

A voice diary prototype that transcribes a WAV audio entry with Whisper, classifies the transcript's emotions, and displays the results in a React dashboard.

## Overview

Speech-to-Emotion Diary is an AI-powered journaling application that allows users to upload voice recordings, automatically transcribe speech using OpenAI Whisper, classify the emotional tone of the transcript using Hugging Face Transformers, and visualize the results through a React dashboard.

## Features

- Upload voice recordings for analysis
- Automatic speech-to-text transcription using Whisper
- Emotion classification using Hugging Face Transformers
- Interactive React dashboard
- Flask REST API backend
- Standalone testing script for transcription and emotion classification

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- HTML
- CSS

### Backend
- Flask
- Python

### AI / Machine Learning
- OpenAI Whisper
- Hugging Face Transformers
- PyTorch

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

## Future Improvements

- User authentication
- Secure cloud storage for journal entries
- Additional emotion categories and confidence scoring
- Mood history and long-term trend visualizations
- Support for multiple audio formats
- Mobile-friendly interface
