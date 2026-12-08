import React, { useState } from 'react';
import { createWorker } from 'tesseract.js';
import { 
  FileText, 
  Volume2, 
  Copy, 
  Check, 
  Sparkles, 
  RotateCw, 
  AlertCircle 
} from 'lucide-react';
import { OCRResult } from '../../types';
import { Button } from '../../components/common/Button';
import { sound } from '../../utils/soundEffects';
import { useAccessibility } from '../../context/AccessibilityContext';

interface OCRExtractorProps {
  imageSource: string | null;
  onTextExtracted?: (text: string) => void;
  onSendToChat?: (text: string) => void;
}

export const OCRExtractor: React.FC<OCRExtractorProps> = ({
  imageSource,
  onTextExtracted,
  onSendToChat,
}) => {
  const { speakText } = useAccessibility();
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ocrResult, setOcrResult] = useState<OCRResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runOCR = async () => {
    if (!imageSource) return;

    setIsProcessing(true);
    setProgress(0);
    setError(null);

    try {
      sound.playClick();
      // Initialize Tesseract worker
      const worker = await createWorker('eng');

      const ret = await worker.recognize(imageSource);
      await worker.terminate();

      const extracted = ret.data.text.trim();
      const lines = extracted.split('\n').filter((l) => l.trim().length > 0);

      const result: OCRResult = {
        text: extracted,
        confidence: Math.round(ret.data.confidence),
        lines,
        timestamp: Date.now(),
      };

      setOcrResult(result);
      onTextExtracted?.(extracted);
      sound.playRecognized();

      if (extracted.length > 0) {
        speakText(`OCR Complete. Detected ${lines.length} lines of text with ${result.confidence}% confidence.`);
      } else {
        speakText('No clear printed text detected in the image.');
      }
    } catch (err: any) {
      console.error('OCR Error:', err);
      setError('Optical Character Recognition encountered an error. Please try another angle or higher contrast.');
    } finally {
      setIsProcessing(false);
      setProgress(100);
    }
  };

  const handleCopy = () => {
    if (!ocrResult?.text) return;
    navigator.clipboard.writeText(ocrResult.text);
    setCopied(true);
    sound.playClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReadAloud = () => {
    if (!ocrResult?.text) return;
    speakText(ocrResult.text);
  };

  return (
    <div className="space-y-4">
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-[#7C3AED]/20 border border-[#A855F7]/30 text-[#C4B5FD]">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-display">Optical Character Recognition (OCR)</h4>
            <p className="text-[11px] text-[#9CA3AF]">Extracts printed text directly using on-device Tesseract</p>
          </div>
        </div>

        <Button
          size="sm"
          variant="primary"
          onClick={runOCR}
          disabled={!imageSource || isProcessing}
          isLoading={isProcessing}
          icon={<RotateCw className={`w-3.5 h-3.5 ${isProcessing ? 'animate-spin' : ''}`} />}
        >
          {isProcessing ? 'Recognizing...' : 'Extract Text'}
        </Button>
      </div>

      {/* Progress status */}
      {isProcessing && (
        <div className="p-4 rounded-xl bg-[#0D1020] border border-[#A855F7]/30 space-y-2">
          <div className="flex justify-between text-xs text-[#C4B5FD]">
            <span>Analyzing image characters...</span>
            <span>Running neural OCR</span>
          </div>
          <div className="w-full bg-[#15172B] rounded-full h-1.5 overflow-hidden">
            <div className="bg-gradient-to-r from-[#7C3AED] to-[#A855F7] h-1.5 rounded-full animate-pulse w-full" />
          </div>
        </div>
      )}

      {/* Error warning */}
      {error && (
        <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Result Display Box */}
      {ocrResult && (
        <div className="p-4 rounded-2xl bg-[#0D1020]/90 border border-[#A855F7]/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#C4B5FD] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#A855F7]" />
              Confidence: {ocrResult.confidence}% &bull; {ocrResult.lines.length} lines detected
            </span>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleReadAloud}
                title="Speak text aloud"
                className="p-1.5 rounded-lg bg-[#15172B] hover:bg-[#7C3AED]/30 text-[#C4B5FD] hover:text-white transition-colors"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={handleCopy}
                title="Copy text"
                className="p-1.5 rounded-lg bg-[#15172B] hover:bg-[#7C3AED]/30 text-[#C4B5FD] hover:text-white transition-colors flex items-center gap-1 text-[11px]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="max-h-56 overflow-y-auto p-3 rounded-xl bg-[#090817] border border-[#A855F7]/15 text-sm text-[#F3F4F6] leading-relaxed whitespace-pre-wrap font-mono selection:bg-[#7C3AED]">
            {ocrResult.text || 'No text extracted. Try capturing a sharper image of the text.'}
          </div>

          {ocrResult.text && onSendToChat && (
            <div className="pt-1 flex justify-end">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onSendToChat(ocrResult.text)}
                icon={<Sparkles className="w-3.5 h-3.5" />}
              >
                Ask AI to Summarize this Text
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
