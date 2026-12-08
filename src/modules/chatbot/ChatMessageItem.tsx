import React, { useState } from 'react';
import { Volume2, Copy, Check, Bot, User, Sparkles } from 'lucide-react';
import { BotMessage } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';
import { sound } from '../../utils/soundEffects';

interface ChatMessageItemProps {
  message: BotMessage;
}

export const ChatMessageItem: React.FC<ChatMessageItemProps> = ({ message }) => {
  const { speakText } = useAccessibility();
  const [copied, setCopied] = useState(false);

  const isUser = message.sender === 'user';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    sound.playClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = () => {
    // Strip markdown headers for cleaner speech
    const cleanSpeech = message.text.replace(/###|\*\*|__|_/g, '');
    speakText(cleanSpeech);
  };

  // Simple Markdown Line Formatter
  const renderFormattedText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      if (line.startsWith('### ')) {
        return (
          <h4 key={idx} className="text-base font-bold text-[#DDD6FE] mt-2 mb-1 font-display">
            {line.replace('### ', '')}
          </h4>
        );
      }
      if (line.startsWith('- ') || line.startsWith('* ')) {
        return (
          <li key={idx} className="ml-4 list-disc text-xs sm:text-sm text-[#D1D5DB] my-0.5">
            {renderBold(line.slice(2))}
          </li>
        );
      }
      if (/^\d+\.\s/.test(line)) {
        return (
          <li key={idx} className="ml-4 list-decimal text-xs sm:text-sm text-[#D1D5DB] my-0.5">
            {renderBold(line.replace(/^\d+\.\s/, ''))}
          </li>
        );
      }
      if (line.trim() === '') {
        return <div key={idx} className="h-2" />;
      }
      return (
        <p key={idx} className="text-xs sm:text-sm text-[#F3F4F6] leading-relaxed">
          {renderBold(line)}
        </p>
      );
    });
  };

  const renderBold = (str: string) => {
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="text-white font-semibold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} animate-fadeIn`}>
      {/* Avatar */}
      <div
        className={`w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-glow-sm ${
          isUser
            ? 'bg-gradient-to-tr from-[#7C3AED] to-[#A855F7] text-white'
            : 'bg-[#15172B] border border-[#A855F7]/40 text-[#C4B5FD]'
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-[#C4B5FD]" />}
      </div>

      {/* Message bubble */}
      <div
        className={`max-w-[82%] rounded-2xl p-4 space-y-2 relative group ${
          isUser
            ? 'bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] text-white shadow-glow-sm'
            : 'glass-panel border border-[#A855F7]/30 text-[#F3F4F6] bg-[#0D1020]/90 shadow-glow-sm'
        }`}
      >
        <div className="flex items-center justify-between text-[11px] text-[#DDD6FE]/80 mb-1">
          <span className="font-semibold flex items-center gap-1.5">
            {!isUser && <Sparkles className="w-3 h-3 text-[#A855F7]" />}
            {isUser ? 'You' : 'VERA AI Copilot'}
          </span>
          <span className="text-[10px]">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

        <div className="space-y-1">{renderFormattedText(message.text)}</div>

        {/* Action icons on bot messages */}
        {!isUser && (
          <div className="pt-2 border-t border-[#A855F7]/15 flex items-center justify-end gap-2 text-xs">
            <button
              onClick={handleSpeak}
              title="Read answer aloud"
              className="p-1 rounded-lg text-[#9CA3AF] hover:text-[#C4B5FD] hover:bg-[#15172B] transition-colors"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleCopy}
              title="Copy message"
              className="p-1 rounded-lg text-[#9CA3AF] hover:text-[#C4B5FD] hover:bg-[#15172B] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
