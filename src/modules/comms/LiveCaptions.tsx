import React, { useState, useEffect } from 'react';
import { Subtitles, Mic, MicOff, Volume2 } from 'lucide-react';
import { speechService } from '../../utils/speech';

interface LiveCaptionsProps {
  isActive: boolean;
}

export const LiveCaptions: React.FC<LiveCaptionsProps> = ({ isActive }) => {
  const [captions, setCaptions] = useState<string>('');
  const [isFinal, setIsFinal] = useState<boolean>(true);

  useEffect(() => {
    if (!isActive) {
      speechService.stopListening();
      setCaptions('');
      return;
    }

    if (speechService.isSTTSupported()) {
      speechService.startListening(
        (text, final) => {
          setCaptions(text);
          setIsFinal(final);
        },
        (err) => {
          console.warn('Live caption error:', err);
        }
      );
    } else {
      setCaptions('Live speech captions are simulated in this browser session.');
    }

    return () => {
      speechService.stopListening();
    };
  }, [isActive]);

  if (!isActive) return null;

  return (
    <div className="absolute bottom-20 left-4 right-4 z-20 flex justify-center pointer-events-none">
      <div className="max-w-2xl px-5 py-2.5 rounded-2xl bg-black/80 backdrop-blur-xl border border-[#A855F7]/40 shadow-glow-md pointer-events-auto flex items-center gap-3 animate-fadeIn">
        <div className="p-1.5 rounded-lg bg-[#7C3AED]/30 text-[#C4B5FD]">
          <Subtitles className="w-4 h-4" />
        </div>
        <div className="text-xs sm:text-sm text-white font-medium">
          <span className="text-[#A855F7] font-bold mr-2">Speaker:</span>
          <span className={isFinal ? 'text-white' : 'text-[#DDD6FE] italic'}>
            {captions || 'Listening for speech in call...'}
          </span>
        </div>
      </div>
    </div>
  );
};
