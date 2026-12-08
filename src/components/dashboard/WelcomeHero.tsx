import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Volume2, 
  ShieldCheck, 
  Zap, 
  Layers 
} from 'lucide-react';
import { ActiveModule } from '../../types';
import { Button } from '../common/Button';
import { useAccessibility } from '../../context/AccessibilityContext';

interface WelcomeHeroProps {
  onSelectModule: (mod: ActiveModule) => void;
}

export const WelcomeHero: React.FC<WelcomeHeroProps> = ({ onSelectModule }) => {
  const { speakText } = useAccessibility();

  const handleReadOverview = () => {
    speakText(
      'Welcome to VERA, your Visual, Expressive and Real-time Assistant. VERA connects AI Vision, Sign Language Recognition, Unified WebRTC Communication, and intelligent AI Chatbot support to make communication seamless for everyone.'
    );
  };

  return (
    <div className="relative overflow-hidden rounded-3xl glass-panel-glow p-6 sm:p-10 border border-[#A855F7]/30 bg-gradient-to-br from-[#15172B]/90 via-[#0D1020]/95 to-[#090817]">
      {/* Background radial orbs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#7C3AED]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#A855F7]/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="max-w-2xl space-y-4">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#7C3AED]/20 border border-[#A855F7]/30 text-xs font-semibold text-[#C4B5FD]">
            <Sparkles className="w-3.5 h-3.5 text-[#C4B5FD] animate-pulse" />
            <span>AI-Powered Multi-Modal Accessibility Platform</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-display leading-tight">
            Empowering Every Voice Through{' '}
            <span className="bg-gradient-to-r from-[#A855F7] via-[#C4B5FD] to-white bg-clip-text text-transparent">
              Vision & Expressive AI
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            VERA unites webcam-driven visual recognition, sign language translation, WebRTC calling with live transcription, and smart conversational assistance into a single futuristic purple workspace.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              size="lg"
              icon={<Zap className="w-4 h-4" />}
              onClick={() => onSelectModule('vision')}
            >
              Start AI Vision
            </Button>
            
            <Button
              variant="secondary"
              size="lg"
              icon={<Volume2 className="w-4 h-4" />}
              onClick={handleReadOverview}
            >
              Listen Overview
            </Button>

            <Button
              variant="ghost"
              size="lg"
              icon={<ArrowRight className="w-4 h-4" />}
              onClick={() => onSelectModule('sign')}
            >
              Sign Detector
            </Button>
          </div>
        </div>

        {/* Highlight Stats Pill Grid */}
        <div className="w-full lg:w-auto grid grid-cols-2 gap-3 sm:gap-4">
          <div className="p-4 rounded-2xl bg-[#0D1020]/80 border border-[#A855F7]/25 shadow-inner-glow">
            <div className="flex items-center gap-2 text-xs text-[#9CA3AF] mb-1">
              <Layers className="w-4 h-4 text-[#A855F7]" /> Modules
            </div>
            <div className="text-2xl font-bold text-white">4 Core</div>
            <div className="text-[11px] text-[#C4B5FD]">Vision, Sign, Comms, AI</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0D1020]/80 border border-[#A855F7]/25 shadow-inner-glow">
            <div className="flex items-center gap-2 text-xs text-[#9CA3AF] mb-1">
              <Zap className="w-4 h-4 text-emerald-400" /> Latency
            </div>
            <div className="text-2xl font-bold text-white">&lt;45 ms</div>
            <div className="text-[11px] text-emerald-300">Client-Side Engine</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0D1020]/80 border border-[#A855F7]/25 shadow-inner-glow">
            <div className="flex items-center gap-2 text-xs text-[#9CA3AF] mb-1">
              <ShieldCheck className="w-4 h-4 text-[#C4B5FD]" /> Privacy
            </div>
            <div className="text-2xl font-bold text-white">On-Device</div>
            <div className="text-[11px] text-[#C4B5FD]">Local video processing</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0D1020]/80 border border-[#A855F7]/25 shadow-inner-glow">
            <div className="flex items-center gap-2 text-xs text-[#9CA3AF] mb-1">
              <Sparkles className="w-4 h-4 text-[#A855F7]" /> Accessibility
            </div>
            <div className="text-2xl font-bold text-white">WCAG AAA</div>
            <div className="text-[11px] text-[#C4B5FD]">TTS, STT & Contrast</div>
          </div>
        </div>
      </div>
    </div>
  );
};
