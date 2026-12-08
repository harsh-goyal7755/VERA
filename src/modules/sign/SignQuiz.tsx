import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  RotateCw, 
  CheckCircle, 
  Volume2, 
  HelpCircle 
} from 'lucide-react';
import { ISL_SUPPORTED_GESTURES } from './SignGestureData';
import { DetectedSign } from '../../types';
import { Button } from '../../components/common/Button';
import { sound } from '../../utils/soundEffects';
import { useAccessibility } from '../../context/AccessibilityContext';

interface SignQuizProps {
  detectedSign: DetectedSign | null;
}

export const SignQuiz: React.FC<SignQuizProps> = ({ detectedSign }) => {
  const { speakText } = useAccessibility();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [hasCompletedCurrent, setHasCompletedCurrent] = useState(false);

  const targetGesture = ISL_SUPPORTED_GESTURES[currentIdx % ISL_SUPPORTED_GESTURES.length];

  // Check if genuine detected sign matches current quiz target
  useEffect(() => {
    if (
      detectedSign &&
      detectedSign.isStable &&
      detectedSign.gesture.id === targetGesture.id &&
      !hasCompletedCurrent
    ) {
      setHasCompletedCurrent(true);
      setScore((s) => s + 10);
      sound.playRecognized();

      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#7C3AED', '#A855F7', '#C4B5FD', '#10B981'],
      });

      speakText(`Correct! You successfully formed ${targetGesture.name}.`);
    }
  }, [detectedSign, targetGesture, hasCompletedCurrent]);

  const handleNext = () => {
    setCurrentIdx((prev) => prev + 1);
    setHasCompletedCurrent(false);
    sound.playClick();
  };

  return (
    <div className="p-6 rounded-2xl glass-panel-glow border border-[#A855F7]/30 bg-[#0D1020]/90 space-y-5">
      {/* Quiz Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-300">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-white font-display">ISL Practice & Challenge Studio</h4>
            <p className="text-xs text-[#9CA3AF]">Hold the requested ISL sign steadily in front of your camera</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#7C3AED]/20 border border-[#A855F7]/40 text-sm font-bold text-[#C4B5FD]">
            {score} pts
          </span>
        </div>
      </div>

      {/* Target Challenge Card */}
      <div className="p-6 rounded-2xl bg-[#090817] border-2 border-dashed border-[#A855F7]/40 text-center space-y-3 relative overflow-hidden">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
          Current Challenge #{currentIdx + 1}
        </span>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
          Form the Sign: <span className="text-[#C4B5FD] underline decoration-[#A855F7]">{targetGesture.name}</span>
        </h3>

        <p className="text-xs text-[#9CA3AF] max-w-md mx-auto">
          Required Configuration: {targetGesture.handShape}
        </p>

        {hasCompletedCurrent ? (
          <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold text-sm flex items-center justify-center gap-2 animate-scaleIn">
            <CheckCircle className="w-4 h-4" />
            <span>Success! Gesture Verified by Hand Model (+10 pts)</span>
          </div>
        ) : (
          <div className="text-xs text-[#C4B5FD] animate-pulse">
            Hold sign steadily in front of webcam... (requires 5 stable frames)
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3">
        <Button
          size="sm"
          variant="primary"
          icon={<RotateCw className="w-3.5 h-3.5" />}
          onClick={handleNext}
        >
          Next ISL Challenge &rarr;
        </Button>
      </div>
    </div>
  );
};
