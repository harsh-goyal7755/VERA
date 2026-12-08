import React, { useState } from 'react';
import { 
  Volume2, 
  Square, 
  Play, 
  RotateCcw, 
  Sparkles, 
  Sliders, 
  Copy, 
  Check 
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { speechService } from '../../utils/speech';
import { sound } from '../../utils/soundEffects';

interface TextToSpeechPanelProps {
  initialText?: string;
}

export const TextToSpeechPanel: React.FC<TextToSpeechPanelProps> = ({
  initialText = '',
}) => {
  const [text, setText] = useState(initialText);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [rate, setRate] = useState(1.0);
  const [pitch, setPitch] = useState(1.0);
  const [selectedVoice, setSelectedVoice] = useState('');
  const [highlightIdx, setHighlightIdx] = useState<number | null>(null);

  // Sync if initialText updates from OCR
  React.useEffect(() => {
    if (initialText) {
      setText(initialText);
    }
  }, [initialText]);

  const voices = speechService.getVoices();

  const handleSpeak = () => {
    if (!text.trim()) return;

    sound.playActivate();
    setIsSpeaking(true);

    speechService.speak(text, {
      rate,
      pitch,
      voiceName: selectedVoice || undefined,
      onStart: () => setIsSpeaking(true),
      onEnd: () => {
        setIsSpeaking(false);
        setHighlightIdx(null);
      },
      onError: () => {
        setIsSpeaking(false);
        setHighlightIdx(null);
      },
      onBoundary: (idx) => {
        setHighlightIdx(idx);
      },
    });
  };

  const handleStop = () => {
    speechService.stop();
    setIsSpeaking(false);
    setHighlightIdx(null);
    sound.playClick();
  };

  const loadPreset = (presetText: string) => {
    setText(presetText);
    sound.playClick();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-[#7C3AED]/20 border border-[#A855F7]/30 text-[#C4B5FD]">
            <Volume2 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-display">Accessibility Speech Synthesizer</h4>
            <p className="text-[11px] text-[#9CA3AF]">High-clarity text-to-speech for visually impaired users</p>
          </div>
        </div>

        {isSpeaking && (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold animate-pulse border border-emerald-500/40">
            <span className="w-2 h-2 rounded-full bg-emerald-400" /> Speaking...
          </span>
        )}
      </div>

      {/* Main Text Area with live ticker */}
      <div className="space-y-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste any text to be spoken aloud, or extract text from the camera..."
          rows={4}
          className="w-full p-4 rounded-xl glass-input text-sm text-white placeholder-gray-500 resize-none transition-all"
        />

        {/* Quick presets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] text-[#9CA3AF]">Presets:</span>
          <button
            onClick={() => loadPreset('Warning: Pedestrian crossing ahead. Please proceed carefully with assistance.')}
            className="text-[11px] px-2.5 py-1 rounded-lg bg-[#15172B] hover:bg-[#7C3AED]/30 text-[#C4B5FD] border border-[#A855F7]/20 transition-all"
          >
            Signage Alert
          </button>
          <button
            onClick={() => loadPreset('Prescription: Take one tablet after meals twice daily with water.')}
            className="text-[11px] px-2.5 py-1 rounded-lg bg-[#15172B] hover:bg-[#7C3AED]/30 text-[#C4B5FD] border border-[#A855F7]/20 transition-all"
          >
            Prescription Label
          </button>
          <button
            onClick={() => loadPreset('Emergency exit located 20 feet on the left behind the corridor door.')}
            className="text-[11px] px-2.5 py-1 rounded-lg bg-[#15172B] hover:bg-[#7C3AED]/30 text-[#C4B5FD] border border-[#A855F7]/20 transition-all"
          >
            Navigation Cue
          </button>
        </div>
      </div>

      {/* Voice Parameter Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-[#0D1020]/90 border border-[#A855F7]/20">
        <div>
          <label className="text-[11px] text-[#9CA3AF] block mb-1">Voice Accent</label>
          <select
            value={selectedVoice}
            onChange={(e) => setSelectedVoice(e.target.value)}
            className="w-full text-xs p-2 rounded-lg bg-[#15172B] border border-[#A855F7]/30 text-white focus:outline-none"
          >
            <option value="">Default System</option>
            {voices.map((v) => (
              <option key={v.name} value={v.name}>
                {v.name.slice(0, 22)} ({v.lang})
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex justify-between text-[11px] text-[#9CA3AF] mb-1">
            <span>Speed</span>
            <span className="text-[#C4B5FD]">{rate}x</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="2.0"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(parseFloat(e.target.value))}
            className="w-full accent-[#A855F7]"
          />
        </div>

        <div>
          <div className="flex justify-between text-[11px] text-[#9CA3AF] mb-1">
            <span>Pitch</span>
            <span className="text-[#C4B5FD]">{pitch}</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="1.5"
            step="0.1"
            value={pitch}
            onChange={(e) => setPitch(parseFloat(e.target.value))}
            className="w-full accent-[#A855F7]"
          />
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="flex items-center gap-3">
        <Button
          size="md"
          variant="primary"
          icon={isSpeaking ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          onClick={isSpeaking ? handleStop : handleSpeak}
          disabled={!text.trim()}
          className="flex-1"
        >
          {isSpeaking ? 'Stop Reading' : 'Speak Text Out Loud'}
        </Button>

        {text && (
          <Button
            size="md"
            variant="ghost"
            icon={<RotateCcw className="w-4 h-4" />}
            onClick={() => setText('')}
          >
            Clear
          </Button>
        )}
      </div>
    </div>
  );
};
