import React, { useState } from 'react';
import { Key, Shield, ExternalLink, Check, Trash2, X } from 'lucide-react';
import { AIService } from './aiService';
import { Button } from '../../components/common/Button';
import { sound } from '../../utils/soundEffects';

interface APIKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onKeySaved: () => void;
}

export const APIKeyModal: React.FC<APIKeyModalProps> = ({
  isOpen,
  onClose,
  onKeySaved,
}) => {
  const [apiKey, setApiKey] = useState(AIService.getApiKey());
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    AIService.setApiKey(apiKey);
    setSaved(true);
    sound.playRecognized();
    onKeySaved();
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1200);
  };

  const handleRemove = () => {
    AIService.removeApiKey();
    setApiKey('');
    sound.playClick();
    onKeySaved();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md glass-panel-glow bg-[#0D1020]/95 rounded-2xl border border-[#A855F7]/40 shadow-glow-lg overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#A855F7]/20 bg-[#15172B]/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#7C3AED]/20 border border-[#A855F7]/30 text-[#C4B5FD]">
              <Key className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-display">Gemini AI Configuration</h3>
              <p className="text-[11px] text-[#9CA3AF]">Connect real Google Gemini API key</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#9CA3AF] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <div className="p-3.5 rounded-xl bg-[#090817] border border-[#A855F7]/25 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#C4B5FD]">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Local & Secure Storage</span>
            </div>
            <p className="text-[11px] text-[#9CA3AF] leading-relaxed">
              Your API key is stored securely in your browser's local storage and used exclusively to call Google's official Gemini endpoint.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-[#9CA3AF] font-medium">Google Gemini API Key</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs text-white font-mono"
            />
          </div>

          <div className="flex items-center justify-between text-[11px]">
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C4B5FD] hover:underline flex items-center gap-1"
            >
              Get a free Gemini API key <ExternalLink className="w-3 h-3" />
            </a>
            {apiKey && (
              <button
                onClick={handleRemove}
                className="text-rose-400 hover:text-rose-300 flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" /> Remove key
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#A855F7]/20 bg-[#15172B]/60 flex items-center justify-between">
          <Button size="sm" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            size="sm"
            variant="primary"
            onClick={handleSave}
            disabled={!apiKey.trim()}
            icon={saved ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : undefined}
          >
            {saved ? 'Key Saved!' : 'Save & Connect'}
          </Button>
        </div>
      </div>
    </div>
  );
};
