import React, { useState, useRef } from 'react';
import { 
  Send, 
  Image as ImageIcon, 
  Mic, 
  Volume2, 
  Smile, 
  Paperclip, 
  CheckCheck, 
  X, 
  Sparkles, 
  Users, 
  Hash, 
  Circle 
} from 'lucide-react';
import { ChatMessage, Contact } from '../../types';
import { Button } from '../../components/common/Button';
import { sound } from '../../utils/soundEffects';
import { speechService } from '../../utils/speech';
import { useAccessibility } from '../../context/AccessibilityContext';

export const ChatChannels: React.FC = () => {
  const { speakText } = useAccessibility();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [activeChannel, setActiveChannel] = useState<'general' | 'asl' | 'vision'>('general');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [inputText, setInputText] = useState('');
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [isRecordingDictation, setIsRecordingDictation] = useState(false);

  const contacts: Contact[] = [
    {
      id: 'c-1',
      name: 'Dr. Sarah Lin',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80',
      role: 'ASL Interpreter',
      status: 'online',
    },
    {
      id: 'c-2',
      name: 'Marcus Cole',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      role: 'Vision Tech Specialist',
      status: 'online',
    },
    {
      id: 'c-3',
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80',
      role: 'Accessibility Educator',
      status: 'busy',
    },
  ];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      senderId: 'c-1',
      senderName: 'Dr. Sarah Lin',
      senderAvatar: contacts[0].avatar,
      isSelf: false,
      text: 'Hello! I am ready to assist with sign interpretation and live translation whenever you start a call.',
      timestamp: Date.now() - 3600000,
      type: 'text',
    },
    {
      id: 'm-2',
      senderId: 'self',
      senderName: 'You',
      isSelf: true,
      text: 'Thank you Sarah, testing the new VERA real-time messaging and image share module.',
      timestamp: Date.now() - 1800000,
      type: 'text',
    },
    {
      id: 'm-3',
      senderId: 'c-2',
      senderName: 'Marcus Cole',
      senderAvatar: contacts[1].avatar,
      isSelf: false,
      text: 'The OCR engine and WebRTC low-latency protocol are active and calibrated.',
      imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
      timestamp: Date.now() - 600000,
      type: 'image',
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (!inputText.trim() && !attachedImage) return;

    sound.playClick();
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: 'self',
      senderName: 'You',
      isSelf: true,
      text: inputText.trim(),
      imageUrl: attachedImage || undefined,
      timestamp: Date.now(),
      type: attachedImage ? 'image' : 'text',
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
    setAttachedImage(null);
    setTimeout(scrollToBottom, 100);

    // Simulated Peer reply
    setTimeout(() => {
      const peerReply: ChatMessage = {
        id: `reply-${Date.now()}`,
        senderId: 'c-1',
        senderName: 'Dr. Sarah Lin',
        senderAvatar: contacts[0].avatar,
        isSelf: false,
        text: `Received: "${newMsg.text || 'Image attachment'}". Interpreting in real time.`,
        timestamp: Date.now(),
        type: 'text',
      };
      setMessages((prev) => [...prev, peerReply]);
      sound.playRecognized();
      setTimeout(scrollToBottom, 100);
    }, 1200);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        setAttachedImage(dataUrl);
        sound.playActivate();
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDictate = () => {
    if (isRecordingDictation) {
      speechService.stopListening();
      setIsRecordingDictation(false);
      sound.playClick();
    } else {
      if (speechService.isSTTSupported()) {
        sound.playActivate();
        setIsRecordingDictation(true);
        speechService.startListening((text, isFinal) => {
          setInputText((prev) => (isFinal ? `${prev} ${text}`.trim() : prev));
          if (isFinal) {
            setIsRecordingDictation(false);
          }
        });
      } else {
        alert('Voice dictation is not supported in this browser.');
      }
    }
  };

  const handleSpeakMessage = (msg: ChatMessage) => {
    speakText(`${msg.senderName} said: ${msg.text}`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-[620px] rounded-2xl overflow-hidden glass-panel border border-[#A855F7]/30">
      
      {/* Sidebar: Channels & Contacts */}
      <div className="lg:col-span-4 bg-[#0D1020]/90 border-r border-[#A855F7]/20 p-4 flex flex-col justify-between">
        <div className="space-y-5">
          {/* Channels Header */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#A855F7]">
              Community Channels
            </span>
            <div className="mt-2 space-y-1">
              {[
                { id: 'general', name: 'general-accessibility', desc: 'Main public room' },
                { id: 'asl', name: 'asl-community', desc: 'Sign practice & questions' },
                { id: 'vision', name: 'vision-support', desc: 'OCR & visual assistance' },
              ].map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => setActiveChannel(ch.id as any)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all ${
                    activeChannel === ch.id
                      ? 'bg-[#7C3AED]/25 text-white border border-[#A855F7]/40 shadow-glow-sm'
                      : 'text-[#9CA3AF] hover:text-[#C4B5FD] hover:bg-[#15172B]/50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Hash className="w-4 h-4 text-[#A855F7]" />
                    <span className="text-xs font-semibold">{ch.name}</span>
                  </div>
                  <span className="text-[10px] text-[#A855F7] font-mono">Live</span>
                </button>
              ))}
            </div>
          </div>

          {/* Active Contacts */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#A855F7]">
              Accessible Interpreters & Peers
            </span>
            <div className="mt-2 space-y-2">
              {contacts.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setSelectedContact(c)}
                  className="p-2.5 rounded-xl bg-[#15172B]/60 hover:bg-[#15172B] border border-[#A855F7]/15 cursor-pointer flex items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="relative">
                      <img
                        src={c.avatar}
                        alt={c.name}
                        className="w-8 h-8 rounded-full object-cover border border-[#A855F7]/40"
                      />
                      <span
                        className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border border-black ${
                          c.status === 'online' ? 'bg-emerald-400' : 'bg-amber-400'
                        }`}
                      />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">{c.name}</div>
                      <div className="text-[10px] text-[#9CA3AF]">{c.role}</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-[#C4B5FD] bg-[#7C3AED]/20 px-2 py-0.5 rounded-full">
                    Chat
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Security / Encryption Badge */}
        <div className="p-3 rounded-xl bg-[#090817] border border-[#A855F7]/20 flex items-center gap-2 text-[11px] text-[#9CA3AF]">
          <Circle className="w-2.5 h-2.5 text-emerald-400 fill-emerald-400" />
          <span>Encrypted WebRTC Protocol</span>
        </div>
      </div>

      {/* Main Chat Workspace */}
      <div className="lg:col-span-8 flex flex-col justify-between h-full bg-[#090817]/60">
        
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-[#A855F7]/20 bg-[#0D1020]/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Hash className="w-5 h-5 text-[#A855F7]" />
            <div>
              <h4 className="text-sm font-bold text-white font-display">
                #{activeChannel === 'general' ? 'general-accessibility' : activeChannel === 'asl' ? 'asl-community' : 'vision-support'}
              </h4>
              <p className="text-[11px] text-[#9CA3AF]">Live multi-modal channel &bull; TTS enabled</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> 3 Online
            </span>
          </div>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.isSelf ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {msg.senderAvatar ? (
                <img
                  src={msg.senderAvatar}
                  alt={msg.senderName}
                  className="w-8 h-8 rounded-full object-cover border border-[#A855F7]/40 flex-shrink-0"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#A855F7] flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  You
                </div>
              )}

              <div
                className={`max-w-[78%] rounded-2xl p-4 space-y-2 ${
                  msg.isSelf
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#9333EA] text-white shadow-glow-sm'
                    : 'bg-[#15172B] border border-[#A855F7]/20 text-[#F3F4F6]'
                }`}
              >
                <div className="flex items-center justify-between gap-4 text-[11px] text-[#DDD6FE]/80">
                  <span className="font-semibold">{msg.senderName}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleSpeakMessage(msg)}
                      title="Read message aloud"
                      className="hover:text-white transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <span>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>

                {msg.text && (
                  <p className="text-xs sm:text-sm leading-relaxed">{msg.text}</p>
                )}

                {msg.imageUrl && (
                  <div className="rounded-xl overflow-hidden border border-white/20 mt-1 max-h-56">
                    <img
                      src={msg.imageUrl}
                      alt="Shared media"
                      className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Image Attachment Preview */}
        {attachedImage && (
          <div className="px-6 py-2 bg-[#0D1020] border-t border-[#A855F7]/20 flex items-center gap-3">
            <div className="relative">
              <img
                src={attachedImage}
                alt="Upload preview"
                className="w-14 h-14 object-cover rounded-xl border border-[#A855F7]"
              />
              <button
                onClick={() => setAttachedImage(null)}
                className="absolute -top-1.5 -right-1.5 p-0.5 rounded-full bg-rose-500 text-white"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
            <span className="text-xs text-[#C4B5FD]">Image attached; will be sent with message</span>
          </div>
        )}

        {/* Message Input Dock */}
        <div className="p-4 bg-[#0D1020]/95 border-t border-[#A855F7]/20">
          <div className="flex items-center gap-2">
            
            {/* File upload button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              title="Share photo / image"
              className="p-2.5 rounded-xl bg-[#15172B] hover:bg-[#7C3AED]/30 text-[#C4B5FD] border border-[#A855F7]/30 transition-all"
            >
              <ImageIcon className="w-4 h-4" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />

            {/* Dictate / Speech-to-text button */}
            <button
              onClick={handleDictate}
              title={isRecordingDictation ? 'Listening... click to stop' : 'Voice Dictate'}
              className={`p-2.5 rounded-xl border transition-all ${
                isRecordingDictation
                  ? 'bg-rose-500 text-white animate-pulse border-rose-400'
                  : 'bg-[#15172B] hover:bg-[#7C3AED]/30 text-[#C4B5FD] border-[#A855F7]/30'
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>

            {/* Main Input Text */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={isRecordingDictation ? 'Listening to voice...' : 'Type accessible message...'}
              className="flex-1 px-4 py-2.5 rounded-xl glass-input text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none"
            />

            {/* Send Button */}
            <Button
              size="md"
              variant="primary"
              icon={<Send className="w-4 h-4" />}
              onClick={handleSendMessage}
              disabled={!inputText.trim() && !attachedImage}
            >
              Send
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
