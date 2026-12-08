import React, { useState, useRef, useEffect } from 'react';
import { 
  BotMessageSquare, 
  Send, 
  Mic, 
  Volume2, 
  VolumeX, 
  Key, 
  Download, 
  Trash2, 
  Sparkles, 
  Lightbulb, 
  ShieldCheck, 
  CornerDownLeft 
} from 'lucide-react';
import { BotMessage, PromptPreset } from '../../types';
import { AIService } from './aiService';
import { PROMPT_PRESETS } from './PromptPresets';
import { ChatMessageItem } from './ChatMessageItem';
import { APIKeyModal } from './APIKeyModal';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { sound } from '../../utils/soundEffects';
import { speechService } from '../../utils/speech';
import { useAccessibility } from '../../context/AccessibilityContext';

interface AIChatbotViewProps {
  initialPrompt?: string;
}

export const AIChatbotView: React.FC<AIChatbotViewProps> = ({ initialPrompt }) => {
  const { speakText } = useAccessibility();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<BotMessage[]>([
    {
      id: 'init-1',
      sender: 'vera',
      text: '### Hello! I am VERA, your AI Accessibility & Communication Copilot. 🔮\n\nI can assist you with:\n- **Accessibility Audits & WCAG 2.2 Compliance**\n- **Sign Language Grammar & Vocabulary Questions**\n- **Summarizing Complex Text & Articles**\n- **Empathetic Writing & Readability Editing**\n\nHow may I support your communication today?',
      timestamp: Date.now(),
    },
  ]);

  const [inputPrompt, setInputPrompt] = useState(initialPrompt || '');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [apiKeyModalOpen, setApiKeyModalOpen] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(AIService.hasApiKey());

  useEffect(() => {
    if (initialPrompt) {
      setInputPrompt(initialPrompt);
    }
  }, [initialPrompt]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || inputPrompt).trim();
    if (!text || isLoading) return;

    sound.playClick();

    const userMsg: BotMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsLoading(true);

    try {
      const responseText = await AIService.generateResponse(
        text,
        messages.map((m) => ({ sender: m.sender, text: m.text }))
      );

      const botMsg: BotMessage = {
        id: `v-${Date.now()}`,
        sender: 'vera',
        text: responseText,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, botMsg]);
      sound.playRecognized();

      if (autoSpeak) {
        const clean = responseText.replace(/###|\*\*|__|_/g, '');
        speakText(clean);
      }
    } catch (e) {
      console.error(e);
      const errorMsg: BotMessage = {
        id: `err-${Date.now()}`,
        sender: 'vera',
        text: 'An error occurred while generating the response. Please try again or check your API connection.',
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDictate = () => {
    if (isRecording) {
      speechService.stopListening();
      setIsRecording(false);
      sound.playClick();
    } else {
      if (speechService.isSTTSupported()) {
        sound.playActivate();
        setIsRecording(true);
        speechService.startListening((text, isFinal) => {
          setInputPrompt((prev) => (isFinal ? `${prev} ${text}`.trim() : prev));
          if (isFinal) {
            setIsRecording(false);
          }
        });
      } else {
        alert('Voice dictation is not supported in this browser.');
      }
    }
  };

  const handleApplyPreset = (preset: PromptPreset) => {
    setInputPrompt(preset.prompt);
    sound.playClick();
  };

  const handleExportChat = () => {
    const formatted = messages
      .map(
        (m) =>
          `[${new Date(m.timestamp).toLocaleTimeString()}] ${m.sender.toUpperCase()}:\n${m.text}\n`
      )
      .join('\n---\n\n');

    const blob = new Blob([formatted], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `VERA-Chat-Transcript-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
    sound.playActivate();
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: 'vera',
        text: 'Chat history cleared. How can VERA assist you now?',
        timestamp: Date.now(),
      },
    ]);
    sound.playClick();
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl glass-panel border border-[#A855F7]/30 bg-gradient-to-r from-[#15172B]/90 to-[#0D1020]/90">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm">
            <BotMessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-display">
              AI Copilot & Multi-Modal Chatbot
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              Real AI-powered conversations, writing assistance, summarization & accessibility intelligence
            </p>
          </div>
        </div>

        {/* Action controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            size="sm"
            variant="secondary"
            icon={<Key className="w-3.5 h-3.5 text-[#C4B5FD]" />}
            onClick={() => setApiKeyModalOpen(true)}
          >
            {hasApiKey ? 'Gemini Key Connected' : 'Set Gemini Key'}
          </Button>

          <button
            onClick={() => setAutoSpeak(!autoSpeak)}
            title={autoSpeak ? 'Auto-speak answers is ON' : 'Auto-speak answers is OFF'}
            className={`p-2.5 rounded-xl border transition-all ${
              autoSpeak
                ? 'bg-[#7C3AED]/20 border-[#A855F7] text-[#C4B5FD]'
                : 'bg-[#15172B] border-transparent text-[#9CA3AF] hover:text-white'
            }`}
          >
            {autoSpeak ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={handleExportChat}
            title="Export conversation transcript"
            className="p-2.5 rounded-xl bg-[#15172B] hover:bg-[#7C3AED]/30 text-[#C4B5FD] border border-[#A855F7]/30 transition-all"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={handleClearChat}
            title="Clear chat"
            className="p-2.5 rounded-xl bg-[#15172B] hover:bg-rose-900/30 text-[#9CA3AF] hover:text-rose-400 border border-[#A855F7]/30 transition-all"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Chat Stage */}
      <div className="h-[620px] rounded-2xl glass-panel border border-[#A855F7]/30 flex flex-col justify-between overflow-hidden bg-[#090817]/80">
        
        {/* Messages Stream */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <ChatMessageItem key={msg.id} message={msg} />
          ))}

          {isLoading && (
            <div className="flex items-start gap-3 animate-fadeIn">
              <div className="w-9 h-9 rounded-2xl bg-[#15172B] border border-[#A855F7]/40 flex items-center justify-center text-[#C4B5FD] shadow-glow-sm">
                <Sparkles className="w-4 h-4 animate-spin text-[#A855F7]" />
              </div>
              <div className="p-4 rounded-2xl bg-[#0D1020] border border-[#A855F7]/30 text-xs text-[#C4B5FD] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-ping" />
                <span>VERA AI is generating accessibility response...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Prompt Presets Ribbon */}
        <div className="px-6 py-2 bg-[#0D1020]/90 border-t border-[#A855F7]/20 flex items-center gap-2 overflow-x-auto pb-2">
          <span className="text-[11px] text-[#9CA3AF] flex items-center gap-1 flex-shrink-0">
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Presets:
          </span>
          {PROMPT_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleApplyPreset(preset)}
              className="px-3 py-1 rounded-full text-xs bg-[#15172B] hover:bg-[#7C3AED]/30 text-[#C4B5FD] hover:text-white border border-[#A855F7]/25 transition-all whitespace-nowrap flex-shrink-0"
            >
              {preset.title}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-[#0D1020]/95 border-t border-[#A855F7]/20">
          <div className="flex items-center gap-2.5">
            {/* Dictation Voice Button */}
            <button
              onClick={handleDictate}
              title={isRecording ? 'Listening... click to stop' : 'Voice Dictate'}
              className={`p-3 rounded-xl border transition-all ${
                isRecording
                  ? 'bg-rose-500 text-white animate-pulse border-rose-400'
                  : 'bg-[#15172B] hover:bg-[#7C3AED]/30 text-[#C4B5FD] border-[#A855F7]/30'
              }`}
            >
              <Mic className="w-5 h-5" />
            </button>

            {/* Input field */}
            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isRecording ? 'Listening to your voice...' : 'Ask VERA anything regarding vision, sign language, or writing...'}
              className="flex-1 px-4 py-3 rounded-xl glass-input text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none"
            />

            {/* Send Button */}
            <Button
              size="md"
              variant="primary"
              icon={<Send className="w-4 h-4" />}
              onClick={() => handleSend()}
              disabled={!inputPrompt.trim() || isLoading}
            >
              Send
            </Button>
          </div>
        </div>
      </div>

      {/* API Key Modal */}
      <APIKeyModal
        isOpen={apiKeyModalOpen}
        onClose={() => setApiKeyModalOpen(false)}
        onKeySaved={() => setHasApiKey(AIService.hasApiKey())}
      />
    </div>
  );
};
