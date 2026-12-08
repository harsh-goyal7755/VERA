import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Volume2, 
  Trash2, 
  Delete, 
  Copy, 
  Check, 
  Sparkles, 
  Plus 
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { useAccessibility } from '../../context/AccessibilityContext';
import { sound } from '../../utils/soundEffects';
import { ISL_SUPPORTED_GESTURES } from './SignGestureData';

interface SentenceBuilderProps {
  currentSentence: string[];
  onAddWord: (word: string) => void;
  onRemoveLastWord: () => void;
  onClear: () => void;
}

export const SentenceBuilder: React.FC<SentenceBuilderProps> = ({
  currentSentence,
  onAddWord,
  onRemoveLastWord,
  onClear,
}) => {
  const { speakText } = useAccessibility();
  const [copied, setCopied] = useState(false);

  const fullPhrase = currentSentence.join(' ');

  const handleSpeak = () => {
    if (!fullPhrase.trim()) return;
    speakText(fullPhrase);
    sound.playActivate();
  };

  const handleCopy = () => {
    if (!fullPhrase.trim()) return;
    navigator.clipboard.writeText(fullPhrase);
    setCopied(true);
    sound.playClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#7C3AED', '#A855F7', '#C4B5FD', '#FFFFFF'],
    });
  };

  const handleQuickAdd = (name: string) => {
    onAddWord(name);
    sound.playClick();
    if (currentSentence.length >= 2) {
      triggerConfetti();
    }
  };

  return (
    <div className="p-5 rounded-2xl glass-panel-glow border border-[#A855F7]/30 bg-[#0D1020]/90 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#C4B5FD]" />
          <h4 className="text-sm font-bold text-white font-display">
            ISL Sign-to-Sentence Accumulator
          </h4>
        </div>
        <span className="text-xs text-[#9CA3AF]">
          {currentSentence.length} {currentSentence.length === 1 ? 'sign' : 'signs'} captured
        </span>
      </div>

      {/* Main Accumulated Sentence Box */}
      <div className="min-h-[72px] p-4 rounded-xl bg-[#090817] border border-[#A855F7]/25 flex flex-wrap items-center gap-2">
        {currentSentence.length > 0 ? (
          currentSentence.map((word, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#7C3AED]/25 border border-[#A855F7]/40 text-white font-semibold text-sm shadow-glow-sm animate-scaleIn"
            >
              <span>{word}</span>
            </span>
          ))
        ) : (
          <span className="text-xs text-[#9CA3AF] italic">
            Recognized ISL signs will append here as stable gestures are held in front of the camera...
          </span>
        )}
      </div>

      {/* Quick Word Palette for ISL */}
      <div>
        <div className="text-[11px] text-[#9CA3AF] mb-2 font-medium">Supported ISL Sign Palette:</div>
        <div className="flex flex-wrap gap-1.5">
          {ISL_SUPPORTED_GESTURES.map((gesture) => (
            <button
              key={gesture.id}
              onClick={() => handleQuickAdd(gesture.name.split('(')[0].trim())}
              className="px-2.5 py-1 rounded-lg text-xs bg-[#15172B] hover:bg-[#7C3AED]/30 text-[#C4B5FD] hover:text-white border border-[#A855F7]/20 transition-all flex items-center gap-1"
            >
              <Plus className="w-3 h-3 text-[#A855F7]" />
              <span>{gesture.name.split('(')[0].trim()}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Control Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#A855F7]/20">
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="primary"
            icon={<Volume2 className="w-3.5 h-3.5" />}
            onClick={handleSpeak}
            disabled={currentSentence.length === 0}
          >
            Speak Phrase
          </Button>

          <Button
            size="sm"
            variant="secondary"
            icon={copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            onClick={handleCopy}
            disabled={currentSentence.length === 0}
          >
            {copied ? 'Copied' : 'Copy'}
          </Button>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            size="sm"
            variant="ghost"
            icon={<Delete className="w-3.5 h-3.5" />}
            onClick={onRemoveLastWord}
            disabled={currentSentence.length === 0}
            title="Delete last sign"
          >
            Undo
          </Button>

          <Button
            size="sm"
            variant="ghost"
            icon={<Trash2 className="w-3.5 h-3.5" />}
            onClick={onClear}
            disabled={currentSentence.length === 0}
            title="Clear all signs"
          >
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
};
