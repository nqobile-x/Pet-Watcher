# Pet Watcher

An AI pet care companion: describe your pet's symptoms by voice or text, get a structured analysis, and find the nearest vet, all in one app.

<!-- SCREENSHOT PLACEHOLDER: add a screenshot of the dashboard or symptom checker here -->

## Overview

When a pet suddenly seems off, most owners end up panic-googling symptoms and getting either nothing useful or the worst case scenario. Pet Watcher gives that moment some structure. You describe what you are seeing, speaking or typing, and Gemini produces a considered symptom analysis. If it looks serious, the vet finder uses your actual location and Google Search grounding to list nearby veterinarians you can go to right now.

## Key features

- **Symptom checker** with voice input: record a description of your pet's behaviour, have it transcribed automatically, and get an in-depth AI analysis plus a quick summary title
- **Vet finder** that uses browser geolocation and Gemini's search grounding to find real veterinarians, emergency clinics, and pet stores near you
- **Chat assistant** for general pet care questions
- **Pet news feed** that pulls current pet health news through search grounding, with source links
- **Dashboard** tying the tools together

## Tech stack

- React 19 + TypeScript
- Vite 6
- `@google/genai` (Gemini analysis, audio transcription, search grounding)
- MediaRecorder and Geolocation browser APIs

## How it works

The app is a single-page React app with view switching from a responsive navigation bar (sidebar on desktop, bottom bar on mobile). All AI calls live in `services/gemini.ts`. Voice input is captured with the MediaRecorder API, sent to Gemini for transcription, and fed into the same analysis pipeline as typed input. Search-grounded features (vet finder, news) return grounding chunks alongside the text so results can link back to their sources.

## Setup

Prerequisites: Node.js and a Gemini API key.

1. `npm install`
2. Create `.env.local` containing:
   ```
   GEMINI_API_KEY=your_key_here
   ```
3. `npm run dev`, then open http://localhost:3000

## Usage

From the dashboard, open the Symptom Checker, hit the microphone button, and describe what is going on ("my dog has been scratching his left ear all day and shaking his head"). Review the analysis, then if needed jump to Vet Finder and allow location access to see nearby options.

## What I learned

This project was my first time chaining browser media APIs into an AI pipeline: MediaRecorder produces audio chunks, those become a blob, the blob goes to Gemini for transcription, and the transcript flows straight into analysis. Handling the in-between states properly (recording, transcribing, analyzing) mattered more for the user experience than the AI calls themselves.

## Contact

Portfolio: [nqobile-x.github.io/Nqobille](https://nqobile-x.github.io/Nqobille/)
