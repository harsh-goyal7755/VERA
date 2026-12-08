# VERA – Visual, Expressive & Real-time Assistant

VERA is an AI-powered accessibility and unified communication web application designed to bring together visual assistance, hand gesture recognition, optical character recognition (OCR), speech assistance and conversational AI in one integrated interface.

Built using **React 18, TypeScript, Vite and Tailwind CSS**, VERA combines browser-based machine learning and accessibility technologies to support more inclusive digital interaction.

---

## 🎨 Design System & Colour Palette

VERA features a futuristic dark interface with purple and lavender accents, designed to provide a consistent visual identity and clear interface hierarchy.

| Colour | Hex Code | Purpose |
|---|---|---|
| Deep Navy/Black | `#090817` | Root background and dark canvas |
| Deep Surface | `#0D1020` | Secondary containers and panel backgrounds |
| Dark Violet Card | `#15172B` | Interactive card surfaces and panels |
| Violet Glow | `#7C3AED` | Primary gradient anchor and active states |
| Bright Purple | `#A855F7` | Accents, borders, badges and visual highlights |
| Soft Lavender | `#C4B5FD` | Text highlights, links and visual reticles |
| Light Lavender | `#DDD6FE` | Heading typography accents |

---

# 🚀 The Four Core Modules

## 1. 👁️ AI Vision Assistant

The AI Vision module combines webcam input, object detection, image processing, OCR and speech synthesis to provide visual assistance.

### Key Features

- **Live Webcam Stream:** Accesses the device camera for real-time visual input.
- **Camera Controls:** Includes camera access, zoom controls and image capture.
- **Real-Time Object Detection:** Uses TensorFlow.js and the COCO-SSD model to identify supported objects from camera frames or captured images.
- **Object Classification:** Displays detected object labels, bounding boxes and confidence scores.
- **Confidence Threshold:** Provides an adjustable confidence threshold for filtering detection results.
- **Assistive Vision Filters:** Includes image-processing filters:
  - High Contrast
  - Colour Inversion
  - Sobel Edge Detection
  - Brightness Adjustment
  - Grayscale
- **Optical Character Recognition (OCR):** Uses Tesseract.js to extract printed English text from images within the browser.
- **Text-to-Speech (TTS):** Uses the browser's Web Speech API to convert text into spoken output.
- **Speech Customisation:** Provides voice selection and adjustable speech rate and pitch.
- **Visual Feedback:** Displays object detection results and processing information in the interface.

### Technologies Used

- TensorFlow.js
- COCO-SSD (MobileNet V2 base model)
- Tesseract.js
- HTML5 Camera and Canvas APIs
- Web Speech API

---

## 2. 🤟 Sign Language Assistance & Gesture Recognition

The Sign Language Assistance module uses computer vision and custom geometric rules to recognise a limited vocabulary of predefined hand gestures.

### Key Features

- **Live Hand Tracking:** Uses MediaPipe Hand Landmarker to detect hands through the webcam.
- **21 Hand Landmarks:** Processes the 21 landmark points returned by the hand-tracking model.
- **Custom Gesture Recognition:** Evaluates finger positions, extension states and hand configurations using geometric rules.
- **Gesture Stability:** Uses consecutive-frame stability checks to reduce inconsistent recognition.
- **Visual Hand Tracking:** Displays detected hand landmarks and gesture recognition feedback.
- **Gesture Recognition Results:** Displays the recognised gesture and corresponding description.

### Supported Predefined Gesture Patterns

VERA currently contains ten code-defined gesture patterns:

| No. | Gesture | Description |
|---|---|---|
| 1 | ISL Number 1 | Index finger extended |
| 2 | ISL Number 2 | Index and middle fingers extended |
| 3 | ISL Number 3 | Three fingers extended |
| 4 | ISL Number 4 | Four fingers extended |
| 5 | ISL Number 5 | Open palm |
| 6 | ISL Letter L | Thumb and index form an L-shape |
| 7 | ISL Good | Thumbs-up |
| 8 | ISL Bad | Thumbs-down |
| 9 | ISL Call Me | Thumb and little finger extended |
| 10 | ISL Letter O / Zero | Curved O-shaped hand configuration |

### Additional Components

- **Sentence Builder:** Accumulates recognised gesture outputs into phrases and supports speech output and copying.
- **Gesture Dictionary:** Provides gesture descriptions, categories and hand-configuration guidance.
- **Practice and Quiz Studio:** Provides gesture-based practice activities using the predefined gesture vocabulary.

**Important Limitation:** Gesture recognition is restricted to the ten predefined patterns implemented in the application. VERA does not currently provide complete Indian Sign Language (ISL) translation, continuous sign-language interpretation or recognition of arbitrary signs.

### Technologies Used

- MediaPipe Tasks Vision
- MediaPipe Hand Landmarker
- Custom geometric and finger-position rules
- React and TypeScript
- Web Speech API

---

## 3. 📞 Unified Accessible Communication

The Unified Communication module provides a communication interface combining messaging, calling-related components and audio accessibility features.

### Key Features

- **Messaging Interface:** Provides contact and conversation interfaces with predefined channels.
- **Communication Channels:** Includes channels such as:
  - `#general-accessibility`
  - `#asl-community`
  - `#vision-support`
- **Message Interaction:** Supports message composition and display within the application interface.
- **Image Attachments:** Includes image attachment functionality in the messaging interface.
- **Text-to-Speech for Messages:** Supports speech output for message content.
- **Audio and Video Calling Interface:** Includes browser media capture and call-interface controls.
- **Camera and Microphone Controls:** Provides controls for camera and microphone interaction.
- **WebRTC Components:** Includes RTCPeerConnection-related browser functionality.
- **Screen Sharing:** Includes browser screen-capture API integration.
- **Audio Visualizer:** Uses the Web Audio API and AnalyserNode to visualise microphone audio activity.
- **Live Captions Component:** Includes browser speech-recognition integration for speech-to-text captions.

**Important Limitation:** The communication module is a prototype. Messaging responses and some call interactions are simulated. The project does not currently provide a complete production-ready multi-user messaging backend or a fully deployed WebRTC signalling infrastructure.

### Technologies Used

- React and TypeScript
- WebRTC browser APIs
- MediaDevices API
- Screen Capture API
- Web Audio API
- Browser Speech Recognition
- Web Speech API

---

## 4. 🤖 AI Copilot & Chatbot

The AI Chatbot module provides conversational assistance through Google's Gemini API and a local rule-based fallback system.

### Key Features

- **Google Gemini Integration:** Connects to Google's Gemini Generative Language API.
- **Custom API Key Configuration:** Allows the user to configure a Gemini API key through the application interface.
- **Conversational Interface:** Supports user prompts and assistant responses.
- **Local Rule-Based Fallback:** Provides predefined responses for selected topics when Gemini is unavailable or an API key is not configured.
- **Prompt Presets:** Includes predefined prompts for:
  - Accessibility reviews
  - Text summarisation
  - Sign-language learning assistance
  - Writing improvement
  - Visual accessibility guidance
- **Voice Input:** Includes browser speech-recognition functionality for voice-based interaction.
- **Speech Output:** Supports text-to-speech responses.
- **Chat Interface:** Displays conversation messages and response history.

**Important Limitation:** The local fallback is a rule-based response system, not an independently trained large language model. Gemini responses require a valid API key and an internet connection.

### Technologies Used

- Google Gemini API
- React and TypeScript
- Fetch API
- Web Speech API
- Browser Local Storage for API-key configuration

---

# ⌨️ Accessibility Features & Keyboard Shortcuts

VERA includes accessibility controls to customise the interface and speech experience.

| Shortcut | Function |
|---|---|
| `Alt + H` | Toggle High Contrast Mode |
| `Alt + D` | Toggle Dyslexia-Friendly Typography |
| `Alt + S` | Stop active speech playback |

### Additional Accessibility Controls

- High contrast mode
- Adjustable font sizes
- Dyslexia-friendly typography option
- Voice feedback settings
- Speech rate and pitch controls
- Screen-reader announcement support
- Audio interaction cues

### Audio Feedback

VERA uses the browser's Web Audio API to generate interface sound effects, including interaction and recognition feedback.

---

# 🛠️ Technology Stack

| Technology | Application |
|---|---|
| React 18 | Frontend user interface |
| TypeScript | Application logic and type safety |
| Vite | Development server and build tool |
| Tailwind CSS | Styling and responsive interface |
| TensorFlow.js | Browser-based machine learning |
| COCO-SSD | Object detection |
| MediaPipe Tasks Vision | Hand landmark detection |
| Tesseract.js | Optical character recognition |
| Google Gemini API | Conversational AI |
| Web Speech API | Speech recognition and synthesis |
| Web Audio API | Audio visualisation and sound effects |
| WebRTC APIs | Browser-based communication components |
| HTML5 Canvas | Image processing and visualisation |

---

# 💻 Development & Running Locally

## Prerequisites

- Node.js
- npm
- A modern web browser
- Webcam access for camera-based features
- Internet connection for downloading model assets and using the Gemini API

## Installation

**1. Clone the repository**

```bash
git clone https://github.com/harsh-goyal7755/VERA.git
```

**2. Navigate into the project directory**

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

Open the local URL displayed in the terminal to access the application.

---

# 🔐 Privacy & Security Notes

- Camera access requires explicit browser permission.
- OCR and object detection are implemented using browser-side libraries.
- Gemini API requests are sent to Google's external API.
- The current prototype stores accessibility preferences and the configured Gemini API key in browser Local Storage.
- Local Storage is not secure secret storage. Do not use this API-key handling approach for a production deployment.
- Never commit API keys, passwords or private user data to GitHub.

---

# ⚠️ Project Scope & Limitations

VERA is a working web application prototype combining several accessibility-focused technologies.

- Gesture recognition is limited to ten predefined patterns.
- Gesture recognition is based on geometric rules rather than a general-purpose sign-language translation model.
- Object detection is based on the pretrained COCO-SSD model and its supported classes.
- OCR currently uses the English language configuration.
- Chatbot fallback responses are rule-based.
- Messaging and some calling interactions are simulated.
- A complete persistent database and production communication backend are not currently integrated.
- Browser-dependent features such as speech recognition, speech synthesis and screen capture may behave differently across browsers.

---

# 🔮 Future Scope

Potential future improvements include:

- Expanding the gesture vocabulary and improving recognition reliability.
- Developing continuous sign-language recognition.
- Integrating persistent database storage.
- Implementing a backend for multi-user messaging.
- Completing WebRTC signalling and remote communication functionality.
- Improving accessibility testing and performance evaluation.
- Enhancing the chatbot and conversational capabilities.

---

# 👨‍💻 Author

**Harsh Goyal**

B.Tech – Computer Science and Engineering  
Specialisation: Artificial Intelligence and Machine Learning

GitHub: https://github.com/harsh-goyal7755

---

**Project:** VERA – Visual, Expressive & Real-time Assistant

**Status:** Working Prototype
