import React from 'react';
import { 
  Eye, 
  HandMetal, 
  PhoneCall, 
  BotMessageSquare, 
  Zap, 
  Accessibility, 
  Sparkles, 
  Activity 
} from 'lucide-react';
import { ActiveModule } from '../../types';
import { WelcomeHero } from './WelcomeHero';
import { ModuleCard } from './ModuleCard';
import { SystemStatus } from './SystemStatus';

interface DashboardViewProps {
  onSelectModule: (mod: ActiveModule) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onSelectModule }) => {
  const modules = [
    {
      id: 'vision' as ActiveModule,
      title: 'AI Vision Assistant',
      subtitle: 'Module 01',
      description: 'Genuine TensorFlow.js COCO-SSD object detection with MobileNet v2, optical character recognition (OCR) via Tesseract.js, and high-clarity voice readouts.',
      icon: Eye,
      badge: 'COCO-SSD Neural ML',
      badgeVariant: 'purple' as const,
      features: [
        'Real pretrained COCO-SSD neural network inference',
        'Genuine model confidence & bounding box overlays',
        'Honest empty state when no objects are detected',
        'Adjustable confidence threshold slider (30% to 85%)',
        'On-device Tesseract.js OCR and speech synthesis',
      ],
      statusText: 'TF.js Engine Ready',
    },
    {
      id: 'sign' as ActiveModule,
      title: 'Indian Sign Language (ISL)',
      subtitle: 'Module 02',
      description: 'Genuine 21-landmark hand kinematic tracking and Indian Sign Language (ISL) vocabulary classification with real-time confidence rating, phrase accumulator, and voice speakout.',
      icon: HandMetal,
      badge: '21-Point ISL Kinematics',
      badgeVariant: 'violet' as const,
      features: [
        'Supported ISL vocabulary (ISL 1 to 5, L, Good, Bad, Call, O)',
        'Genuine 21-landmark skeletal hand tracking',
        'Strict rejection of unsupported hand poses',
        'Temporal stability debounce & phrase accumulator',
        'Diagnostic Developer Mode with live telemetry',
      ],
      statusText: 'ISL Model Active',
    },
    {
      id: 'comms' as ActiveModule,
      title: 'Unified Communication',
      subtitle: 'Module 03',
      description: 'Live WebRTC audio/video calling with screen sharing, Web Audio waveform visualizer, live speech-to-text captions, and channel messaging.',
      icon: PhoneCall,
      badge: 'WebRTC Calls',
      badgeVariant: 'emerald' as const,
      features: [
        'Real WebRTC video & audio call stream',
        'Screen sharing & snapshot capture',
        'Real-time Speech-to-Text call captions',
        'Web Audio mic waveform visualizer',
        'Instant messaging with media file sharing',
      ],
      statusText: 'P2P Ready',
    },
    {
      id: 'chatbot' as ActiveModule,
      title: 'AI Chatbot & Copilot',
      subtitle: 'Module 04',
      description: 'Intelligent conversational assistant with prompt presets for accessibility, writing improvement, meeting summaries, and sign language tutoring.',
      icon: BotMessageSquare,
      badge: 'Multi-Modal AI',
      badgeVariant: 'purple' as const,
      features: [
        'Real Gemini API integration + smart offline fallback',
        'Voice dictation (speech-to-text input)',
        'Spoken answers with instant TTS reading',
        'Accessibility & sign tutor prompt templates',
        'Markdown rendering with copy code snippet',
      ],
      statusText: 'Online',
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Section */}
      <WelcomeHero onSelectModule={onSelectModule} />

      {/* Module Cards Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-display flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#A855F7]" /> Core Accessibility Pillars
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              Select any module below to launch the dedicated live interface
            </p>
          </div>
          <span className="text-xs text-[#C4B5FD] font-medium hidden sm:block">
            4 / 4 Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((mod) => (
            <ModuleCard
              key={mod.id}
              title={mod.title}
              subtitle={mod.subtitle}
              description={mod.description}
              icon={mod.icon}
              badge={mod.badge}
              badgeVariant={mod.badgeVariant}
              features={mod.features}
              statusText={mod.statusText}
              onClick={() => onSelectModule(mod.id)}
            />
          ))}
        </div>
      </div>

      {/* System Hardware & API Status */}
      <SystemStatus />
    </div>
  );
};
