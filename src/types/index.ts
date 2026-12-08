// Global Type Definitions for VERA Platform

export type ActiveModule = 'dashboard' | 'vision' | 'sign' | 'comms' | 'chatbot';

export interface AccessibilitySettings {
  highContrast: boolean;
  fontSize: 'normal' | 'large' | 'extra-large';
  dyslexicFont: boolean;
  voiceFeedback: boolean;
  speechRate: number; // 0.5 to 2.0
  speechPitch: number; // 0.5 to 1.5
  selectedVoice: string | null;
  reducedMotion: boolean;
  screenReaderAnnouncement: string;
}

// AI Vision Types
export interface DetectedObject {
  id: string;
  label: string;
  confidence: number; // 0 to 100 percentage from genuine model output
  rawScore?: number; // 0.0 to 1.0 from model
  bbox: { x: number; y: number; width: number; height: number }; // Relative coordinates [0, 1]
  pixelBbox?: [number, number, number, number]; // [x, y, width, height] in pixel coordinates
  category: string;
  description?: string;
}

export interface OCRResult {
  text: string;
  confidence: number;
  lines: string[];
  timestamp: number;
}

export type VisionFilter = 'none' | 'high-contrast' | 'invert' | 'edges' | 'brightness' | 'grayscale';

export interface VisionDebugInfo {
  modelName: string;
  backend: string;
  modelLoaded: boolean;
  modelLoading: boolean;
  modelError: string | null;
  inferenceStatus: 'idle' | 'running' | 'success' | 'empty' | 'error';
  inferenceTimeMs: number;
  rawPredictionsCount: number;
  confidenceThreshold: number;
  rawPredictions: Array<{ class: string; score: number; bbox: number[] }>;
  cameraStatus: 'streaming' | 'paused' | 'error' | 'denied';
  inputResolution: { width: number; height: number };
}

// Sign Language Types (Indian Sign Language - ISL)
export interface SignGesture {
  id: string;
  name: string;
  islCode: string;
  category: 'Number' | 'Letter' | 'Greeting' | 'Response' | 'Expression' | 'Urgent' | 'Action';
  description: string;
  handShape: string;
  requiredFingers: {
    thumb: 'extended' | 'curled' | 'upright' | 'downward' | 'any';
    index: 'extended' | 'curled' | 'any';
    middle: 'extended' | 'curled' | 'any';
    ring: 'extended' | 'curled' | 'any';
    pinky: 'extended' | 'curled' | 'any';
  };
  palmOrientation?: 'camera' | 'side' | 'up' | 'down' | 'any';
  examplePhrase: string;
}

export interface DetectedSign {
  gesture: SignGesture;
  confidence: number; // Genuine calculated match percentage (0 to 100)
  matchDistance: number;
  timestamp: number;
  isStable: boolean;
}

export interface SignDebugInfo {
  engineName: string;
  engineStatus: 'initializing' | 'ready' | 'running' | 'paused' | 'error';
  engineError: string | null;
  handDetected: boolean;
  handsCount: number;
  handedness: string | null;
  fps: number;
  inferenceTimeMs: number;
  fingerStates: {
    thumb: string;
    index: string;
    middle: string;
    ring: string;
    pinky: string;
  } | null;
  rawCandidate: string | null;
  rawCandidateConfidence: number;
  stabilityProgress: number; // e.g. 3 / 5
  stabilityTarget: number;
  statusMessage: string;
}

// Unified Communication Types
export type CallStatus = 'idle' | 'calling' | 'connected' | 'ended';

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  isSelf: boolean;
  text: string;
  imageUrl?: string;
  timestamp: number;
  type?: 'text' | 'image' | 'system' | 'sign-caption';
}

export interface Contact {
  id: string;
  name: string;
  avatar: string;
  role: string;
  status: 'online' | 'busy' | 'offline';
  lastSeen?: string;
  unreadCount?: number;
}

export interface CallParticipant {
  id: string;
  name: string;
  avatar: string;
  isMuted: boolean;
  isVideoOff: boolean;
  isScreenSharing: boolean;
}

// AI Chatbot Types
export interface BotMessage {
  id: string;
  sender: 'user' | 'vera';
  text: string;
  timestamp: number;
  category?: 'general' | 'vision' | 'sign' | 'summary' | 'accessibility';
  isStreaming?: boolean;
  codeSnippet?: string;
}

export type ChatbotPersona = 'vera-core' | 'visual-expert' | 'accessibility-guide' | 'sign-tutor' | 'summarizer';

export interface PromptPreset {
  id: string;
  title: string;
  description: string;
  icon: string;
  prompt: string;
  persona: ChatbotPersona;
}
