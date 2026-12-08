# VERA - Visual, Expressive & Real-time Assistant

VERA is an AI-powered accessibility and unified communication web application designed to empower individuals with diverse visual, auditory, and motor abilities.

Built with **React 18**, **TypeScript**, **Vite**, and **Tailwind CSS**.

---

## 🎨 Design System & Palette

Designed with a futuristic, polished purple theme inspired by accessibility contrast standards (WCAG AAA):

| Color | Hex | Purpose |
|---|---|---|
| Deep Navy/Black | `#090817` | Root background & dark canvas |
| Deep Surface | `#0D1020` | Secondary container & panel background |
| Dark Violet Card | `#15172B` | Interactive card surfaces & glass panels |
| Violet Glow | `#7C3AED` | Primary gradient anchor & active states |
| Bright Purple | `#A855F7` | Accents, borders, badges & neon glows |
| Soft Lavender | `#C4B5FD` | Key text highlights, links & reticles |
| Light Lavender | `#DDD6FE` | Heading typography accents |

---

## 🚀 The 4 Core Modules

### 1. 👁️ AI Vision Assistant
- **Live Webcam Stream**: Low-latency camera view with zoom controls (1x to 3x) for low-vision reading.
- **Assistive Vision Filters**: Real-time canvas filters including **High Contrast**, **Color Inversion**, **Sobel Edge Detection**, and **Brightness Boost**.
- **On-Device OCR**: Integrated **Tesseract.js** neural OCR extracting printed text directly inside the browser with privacy preservation.
- **Scene & Object Detection**: Identifies environmental objects, text documents, persons, and hands with bounding reticles and auditory scene descriptions.
- **Text-to-Speech (TTS) Studio**: High-clarity speech synthesis with voice accent selector, reading speed (0.5x to 2x), pitch controls, and one-click preset samples.

### 2. 🤟 Sign Language Recognition & Translation
- **Live Hand Tracking**: 60 FPS computer vision hand tracking with glowing neon skeletal landmarks overlay.
- **ASL Supported Vocabulary**:
  - `Hello / Greeting`
  - `Thank You`
  - `I Love You (ASL ILY)`
  - `Yes / Agree`
  - `No / Disagree`
  - `Peace / Victory (V)`
  - `Good / Thumbs Up`
  - `Bad / Thumbs Down`
  - `Stop / Wait`
  - `OK / Perfect`
  - `Help / Assist`
  - `Call Me`
- **Phrase Accumulator (Sentence Builder)**: Accumulates recognized signs into complete spoken sentences with speech synthesis and copy functionality.
- **Interactive ASL Dictionary**: Categorized encyclopedia with step-by-step hand shapes, movements, and practice simulation.
- **Practice & Quiz Studio**: Interactive gamified practice that prompts users to hold specific signs and scores accuracy with celebration effects.

### 3. 📞 Unified Accessible Communication
- **WebRTC Audio & Video Calling**: Real browser P2P video calls with camera flip, mute audio, toggle video, and full media track management.
- **Live Screen Sharing**: `navigator.mediaDevices.getDisplayMedia` support for sharing presentations and documents.
- **Audio Frequency Visualizer**: Web Audio API `AnalyserNode` live audio waveform for hearing-impaired users to verify microphone activity.
- **Live Call Captions**: Real-time Speech-to-Text (`webkitSpeechRecognition`) during video calls with speaker attribution.
- **Multi-Modal Channels**: Channels (`#general-accessibility`, `#asl-community`, `#vision-support`) with instant messaging, image attachments, and text-to-speech reading for incoming chats.

### 4. 🤖 AI Copilot & Chatbot
- **Google Gemini Integration**: Direct connection with Google's official Gemini API with custom API key configuration.
- **Intelligent Local Cognitive Fallback**: Answers accessibility, sign language, and writing questions even without an API key.
- **Prompt Presets**: Accessibility audits (WCAG 2.2), text summarization, sign language grammar tutoring, and readability polishing.
- **Voice Dictation & Auto-Speak**: Hands-free conversation through speech recognition and speech synthesis.
- **Transcript Export**: Save and export complete sessions as Markdown files.

---

## ⌨️ Global Accessibility Shortcuts

- **Alt + H**: Toggle High Contrast Mode
- **Alt + D**: Toggle Dyslexia-Friendly Typography
- **Alt + S**: Emergency stop for any active speech playback
- **Audio Feedback**: Pleasant Web Audio API synthetic chimes and cues for all interactions.

---

## 🛠️ Development & Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server
npm run dev

# 3. Production build
npm run build
```
