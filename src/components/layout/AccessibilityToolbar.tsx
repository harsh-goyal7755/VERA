import React, { useState } from 'react';
import { 
  X, 
  Volume2, 
  Sliders, 
  Eye, 
  Type, 
  Sparkles, 
  Play, 
  Square,
  Check
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { speechService } from '../../utils/speech';
import { Button } from '../common/Button';

interface AccessibilityToolbarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccessibilityToolbar: React.FC<AccessibilityToolbarProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    settings,
    toggleHighContrast,
    setFontSize,
    toggleDyslexicFont,
    toggleVoiceFeedback,
    setSpeechRate,
    setSpeechPitch,
    setSelectedVoice,
    speakText,
    stopSpeaking,
  } = useAccessibility();

  const [testSpeechText, setTestSpeechText] = useState('Welcome to VERA accessibility suite.');
  const [isPlayingTest, setIsPlayingTest] = useState(false);

  if (!isOpen) return null;

  const voices = speechService.getVoices();

  const handleTestSpeech = () => {
    if (isPlayingTest) {
      stopSpeaking();
      setIsPlayingTest(false);
    } else {
      setIsPlayingTest(true);
      speakText(testSpeechText);
      setTimeout(() => setIsPlayingTest(false), 2800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div 
        className="w-full max-w-lg glass-panel-glow bg-[#0D1020]/95 rounded-2xl border border-[#A855F7]/40 shadow-glow-lg overflow-hidden flex flex-col max-h-[90vh]"
        role="dialog"
        aria-labelledby="accessibility-modal-title"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#A855F7]/20 bg-[#15172B]/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#7C3AED]/20 border border-[#A855F7]/30 text-[#C4B5FD]">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 id="accessibility-modal-title" className="text-lg font-bold text-white font-display">
                Accessibility & Voice Suite
              </h2>
              <p className="text-xs text-[#9CA3AF]">
                Personalize contrast, typography, and assistive speech
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close accessibility modal"
            className="p-2 rounded-xl text-[#9CA3AF] hover:text-white hover:bg-[#15172B] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          
          {/* Visual Preferences */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C4B5FD] flex items-center gap-2">
              <Eye className="w-4 h-4" /> Visual Adjustments
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* High Contrast */}
              <button
                onClick={toggleHighContrast}
                className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                  settings.highContrast
                    ? 'bg-[#7C3AED]/30 border-[#C4B5FD] text-white shadow-glow-sm'
                    : 'bg-[#15172B]/60 border-[#A855F7]/20 text-[#D1D5DB] hover:border-[#A855F7]/50'
                }`}
              >
                <div>
                  <div className="font-semibold text-sm">High Contrast</div>
                  <div className="text-xs text-[#9CA3AF]">Alt + H shortcut</div>
                </div>
                {settings.highContrast && <Check className="w-4 h-4 text-[#C4B5FD]" />}
              </button>

              {/* Dyslexia Friendly */}
              <button
                onClick={toggleDyslexicFont}
                className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                  settings.dyslexicFont
                    ? 'bg-[#7C3AED]/30 border-[#C4B5FD] text-white shadow-glow-sm'
                    : 'bg-[#15172B]/60 border-[#A855F7]/20 text-[#D1D5DB] hover:border-[#A855F7]/50'
                }`}
              >
                <div>
                  <div className="font-semibold text-sm">Dyslexic Font</div>
                  <div className="text-xs text-[#9CA3AF]">Alt + D shortcut</div>
                </div>
                {settings.dyslexicFont && <Check className="w-4 h-4 text-[#C4B5FD]" />}
              </button>
            </div>

            {/* Font Size Selector */}
            <div className="bg-[#15172B]/40 p-3.5 rounded-xl border border-[#A855F7]/20">
              <label className="text-xs text-[#9CA3AF] mb-2 block font-medium flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5 text-[#C4B5FD]" /> Reading Text Size
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['normal', 'large', 'extra-large'] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => setFontSize(size)}
                    className={`py-2 px-3 rounded-lg text-xs font-medium border transition-all ${
                      settings.fontSize === size
                        ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] border-[#C4B5FD]/40 text-white shadow-glow-sm'
                        : 'bg-[#0D1020] border-[#A855F7]/20 text-[#9CA3AF] hover:text-white'
                    }`}
                  >
                    {size === 'normal' ? 'Standard' : size === 'large' ? 'Large' : 'Extra Large'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Voice & Speech Synthesis */}
          <div className="space-y-3 pt-2 border-t border-[#A855F7]/20">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C4B5FD] flex items-center gap-2">
              <Volume2 className="w-4 h-4" /> Text-to-Speech Engine
            </h3>

            {/* Voice Feedback Toggle */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#15172B]/60 border border-[#A855F7]/20">
              <div>
                <div className="text-sm font-semibold text-white">Audio & Sound Cues</div>
                <div className="text-xs text-[#9CA3AF]">Synthesized audio confirmation for actions</div>
              </div>
              <button
                onClick={toggleVoiceFeedback}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.voiceFeedback ? 'bg-[#7C3AED]' : 'bg-gray-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.voiceFeedback ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Voice Selector */}
            {voices.length > 0 && (
              <div className="space-y-1">
                <label className="text-xs text-[#9CA3AF]">Synthesizer Voice</label>
                <select
                  value={settings.selectedVoice || ''}
                  onChange={(e) => setSelectedVoice(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#0D1020] border border-[#A855F7]/30 text-sm text-[#F3F4F6] focus:border-[#A855F7] focus:outline-none"
                >
                  <option value="">Default System Voice</option>
                  {voices.map((v) => (
                    <option key={v.name} value={v.name}>
                      {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Speech Rate & Pitch sliders */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-[#9CA3AF]">
                  <span>Speed</span>
                  <span className="text-[#C4B5FD]">{settings.speechRate.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.1"
                  value={settings.speechRate}
                  onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                  className="w-full accent-[#A855F7]"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs text-[#9CA3AF]">
                  <span>Pitch</span>
                  <span className="text-[#C4B5FD]">{settings.speechPitch.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="1.5"
                  step="0.1"
                  value={settings.speechPitch}
                  onChange={(e) => setSpeechPitch(parseFloat(e.target.value))}
                  className="w-full accent-[#A855F7]"
                />
              </div>
            </div>

            {/* Test Voice Control */}
            <div className="flex items-center gap-2 pt-2">
              <input
                type="text"
                value={testSpeechText}
                onChange={(e) => setTestSpeechText(e.target.value)}
                placeholder="Test utterance..."
                className="flex-1 px-3 py-2 rounded-xl bg-[#0D1020] border border-[#A855F7]/30 text-xs text-white"
              />
              <Button
                size="sm"
                variant={isPlayingTest ? 'danger' : 'secondary'}
                icon={isPlayingTest ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                onClick={handleTestSpeech}
              >
                {isPlayingTest ? 'Stop' : 'Test Voice'}
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-[#A855F7]/20 bg-[#15172B]/60 flex items-center justify-between">
          <span className="text-[11px] text-[#9CA3AF] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#A855F7]" /> Alt + S to stop any speech
          </span>
          <Button size="sm" onClick={onClose}>
            Apply Settings
          </Button>
        </div>
      </div>
    </div>
  );
};
