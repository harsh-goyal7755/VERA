# VERA – Visual, Expressive & Real-time Assistant

VERA (Visual, Expressive & Real-time Assistant) is an accessibility-focused web application prototype that brings together visual assistance, hand-gesture recognition, optical character recognition (OCR), speech assistance, and conversational AI in one interface.

Built using React, TypeScript, Vite, and Tailwind CSS, VERA integrates browser-based machine-learning technologies and web APIs to explore more accessible digital interaction.

## 🎬 Project Demonstration

[![Watch VERA Project Demonstration](https://img.youtube.com/vi/ZDdtQrB1BCs/maxresdefault.jpg)](https://www.youtube.com/watch?v=ZDdtQrB1BCs)

Click the thumbnail above to watch the complete VERA demonstration.

## 📸 Project Screenshots

### Main Dashboard
![VERA Dashboard](assets/screenshots/dashboard.webp.jpeg)

### Core Modules
![VERA Core Modules](assets/screenshots/core-modules.webp.jpeg)

### AI Vision – Object Detection
![Object Detection Demonstration](assets/screenshots/object-detection-demo.webp.jpeg)

### ISL Gesture Recognition
![ISL Good Gesture](assets/screenshots/isl-gesture-good.webp.jpeg)

![ISL Zero Gesture](assets/screenshots/isl-gesture-zero.webp.jpeg)

![ISL Open Palm Gesture](assets/screenshots/isl-open-palm.webp.jpeg)

### OCR and Visual Analysis
![OCR Analysis](assets/screenshots/ocr-analysis.webp.jpeg)

## 🏆 Research Recognition

**VERA research paper accepted for presentation at ICIDACT 2026**

- Conference: International Conference on Intelligent Data Analytics and Computing Technologies (ICIDACT 2026)
- Paper ID: DACT-179
- Presentation dates: 11–13 December 2026
- Institution: LNCT&S, Bhopal

*Paper: VERA – An Integrated Web-Based Prototype for Visual Assistance, Gesture Support, and Conversational Communication.*

## 🎨 Design System & Colour Palette

VERA uses a dark interface with purple and lavender accents.

| Colour | Hex Code | Purpose |
|---|---|---|
| Deep Navy/Black | `#090817` | Root background |
| Deep Surface | `#0D1020` | Secondary backgrounds |
| Dark Violet Card | `#15172B` | Card and panel surfaces |
| Violet Glow | `#7C3AED` | Primary accent |
| Bright Purple | `#A855F7` | Highlights and visual accents |
| Soft Lavender | `#C4B5FD` | Text highlights |
| Light Lavender | `#DDD6FE` | Heading accents |

## 🚀 Core Modules

### 1. 👁️ AI Vision Assistant

The AI Vision module uses webcam input and browser-based computer vision to provide visual assistance.

**Key capabilities**
- Live webcam access.
- Object detection using TensorFlow.js and COCO-SSD.
- Display of detected object labels, bounding boxes, and confidence scores.
- Image capture and supported camera controls.
- Image-processing options, including contrast, inversion, brightness, grayscale, and edge detection.
- OCR using Tesseract.js to extract printed English text.
- Text-to-speech using the browser's Web Speech API.
- Speech voice and playback settings.

**Technologies**
- TensorFlow.js
- COCO-SSD (MobileNet V2)
- Tesseract.js
- HTML5 Camera and Canvas APIs
- Web Speech API

### 2. 🤟 Sign Language Assistance & Gesture Recognition

This module uses MediaPipe Hand Landmarker to track hand landmarks and custom geometric rules to recognise a limited set of predefined hand configurations.

**Key capabilities**
- Webcam-based hand tracking.
- Processing of 21 hand landmarks.
- Finger-position and hand-configuration analysis.
- Consecutive-frame stability checks.
- Visual hand-tracking and gesture feedback.

**Predefined gesture patterns**

| No. | Gesture | Description |
|---|---|---|
| 1 | Number 1 | Index finger extended |
| 2 | Number 2 | Index and middle fingers extended |
| 3 | Number 3 | Three fingers extended |
| 4 | Number 4 | Four fingers extended |
| 5 | Number 5 | Open palm |
| 6 | Letter L | Thumb and index finger form an L-shape |
| 7 | Good | Thumbs-up |
| 8 | Bad | Thumbs-down |
| 9 | Call Me | Thumb and little finger extended |
| 10 | Letter O / Zero | O-shaped hand configuration |

**Additional components**
- Sentence Builder for combining recognised gesture outputs.
- Gesture Dictionary with gesture descriptions.
- Practice and quiz components based on the predefined gesture vocabulary.

**Important limitation:** Gesture recognition is restricted to the predefined patterns implemented in VERA. It is not a complete Indian Sign Language (ISL) or American Sign Language (ASL) translation system. It does not currently interpret continuous signing or arbitrary signs.

**Technologies**
- MediaPipe Tasks Vision
- MediaPipe Hand Landmarker
- Custom geometric and finger-position rules
- React and TypeScript
- Web Speech API

### 3. 📞 Unified Accessible Communication

This module brings messaging and calling-related interfaces together with browser-based audio and media capabilities.

**Included components**
- Contact and conversation interfaces.
- Predefined communication channels.
- Message composition and display.
- Image attachment interface.
- Text-to-speech support for messages.
- Audio and video calling interface.
- Camera and microphone controls.
- WebRTC-related browser components.
- Screen-capture integration.
- Audio visualisation using the Web Audio API.
- Speech-recognition-based caption functionality.

**Important limitation:** This is a prototype. Some messaging responses and call interactions are simulated. The project does not currently include a complete persistent multi-user messaging backend or production-ready WebRTC signalling infrastructure. Browser support and permissions also affect media and speech features.

**Technologies**
- React and TypeScript
- WebRTC browser APIs
- MediaDevices API
- Screen Capture API
- Web Audio API
- Browser Speech Recognition
- Web Speech API

### 4. 🤖 AI Copilot & Chatbot

The AI Copilot provides a conversational interface using Google's Gemini API, with a local rule-based fallback.

**Key capabilities**
- Gemini API integration.
- User-configurable Gemini API key.
- Conversational prompt and response interface.
- Local rule-based fallback responses.
- Predefined prompt categories for accessibility, summarisation, writing, and related assistance.
- Browser speech-recognition input.
- Text-to-speech output.
- Conversation display.

**Important limitation:** The local fallback is a rule-based response system, not an independently trained language model. Gemini functionality requires a valid API key and internet access.

**Technologies**
- Google Gemini API
- React and TypeScript
- Fetch API
- Web Speech API
- Browser Local Storage

## ⌨️ Accessibility Features

VERA includes interface and speech customisation options.

| Keyboard Shortcut | Function |
|---|---|
| `Alt + H` | Toggle High Contrast Mode |
| `Alt + D` | Toggle Dyslexia-Friendly Typography |
| `Alt + S` | Stop active speech playback |

Other accessibility options include:
- High contrast mode.
- Adjustable font sizes.
- Dyslexia-friendly typography.
- Voice feedback settings.
- Speech rate and pitch controls.
- Screen-reader announcement support.
- Audio interaction cues.

## 🛠️ Technology Stack

| Technology | Application |
|---|---|
| React 18 | Frontend interface |
| TypeScript | Application logic and type safety |
| Vite | Development server and build tool |
| Tailwind CSS | Styling |
| TensorFlow.js | Browser-based machine learning |
| COCO-SSD | Object detection |
| MediaPipe Tasks Vision | Hand landmark detection |
| Tesseract.js | Optical character recognition |
| Google Gemini API | Conversational AI |
| Web Speech API | Speech recognition and synthesis |
| Web Audio API | Audio visualisation and sound effects |
| WebRTC APIs | Communication components |
| HTML5 Canvas | Image processing and visualisation |

## 💻 Running VERA Locally

### Prerequisites
- Node.js
- npm
- A modern web browser
- Webcam access for camera-based features
- Internet connection for model assets and Gemini API access

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/harsh-goyal7755/VERA.git
```

**2. Navigate to the project directory**

```bash
cd VERA
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Create a production build**

```bash
npm run build
```

**6. Preview the production build**

```bash
npm run preview
```

Open the local URL displayed in the terminal.

## 🔐 Privacy & Security

- Camera and microphone access require browser permissions.
- Object detection and OCR use browser-side libraries.
- Gemini prompts are sent to Google's external API.
- Accessibility preferences and the configured Gemini API key are stored in browser Local Storage.
- Local Storage is not secure secret storage. This API-key approach should be replaced with secure server-side handling before production deployment.
- Never commit API keys, passwords, or private user information to GitHub.

## ⚠️ Project Scope & Limitations

VERA is a working web application prototype.

- Gesture recognition is limited to ten predefined patterns.
- Gesture recognition uses geometric rules rather than a general-purpose sign-language translation model.
- Object detection uses the pretrained COCO-SSD model and its supported object classes.
- OCR currently uses English language configuration.
- Chatbot fallback responses are rule-based.
- Messaging and some calling interactions are simulated.
- A complete persistent database and production communication backend are not integrated.
- Speech recognition, speech synthesis, and screen capture depend on browser capabilities and permissions.
- No independently validated overall accuracy or performance benchmark is claimed.

## 🔮 Future Scope

Potential improvements include:

- Expanding the gesture vocabulary and improving recognition reliability.
- Developing continuous sign-language recognition.
- Integrating persistent database storage.
- Implementing a backend for multi-user messaging.
- Completing WebRTC signalling and remote communication functionality.
- Conducting systematic accessibility and performance evaluations.
- Enhancing conversational AI capabilities.

## 👨‍💻 Author

**Harsh Goyal**

B.Tech – Computer Science and Engineering  
Specialisation: Artificial Intelligence and Machine Learning

GitHub: https://github.com/harsh-goyal7755

**Project:** VERA – Visual, Expressive & Real-time Assistant

**Status:** Working Prototype
