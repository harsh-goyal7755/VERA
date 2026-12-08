import React, { useState } from 'react';
import { 
  PhoneCall, 
  MessageSquare, 
  Users, 
  Sparkles, 
  ShieldCheck, 
  Video 
} from 'lucide-react';
import { CallRoom } from './CallRoom';
import { ChatChannels } from './ChatChannels';
import { Badge } from '../../components/common/Badge';

export const UnifiedCommsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'calls' | 'chat'>('calls');

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl glass-panel border border-[#A855F7]/30 bg-gradient-to-r from-[#15172B]/90 to-[#0D1020]/90">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm">
            <PhoneCall className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-display">
              Unified Accessible Communication
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              Encrypted WebRTC audio/video calls with live speech-to-text captions, screen sharing & channel messaging
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#090817] border border-[#A855F7]/30">
          <button
            onClick={() => setActiveTab('calls')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'calls'
                ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm'
                : 'text-[#9CA3AF] hover:text-[#C4B5FD]'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>WebRTC Calls</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'chat'
                ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm'
                : 'text-[#9CA3AF] hover:text-[#C4B5FD]'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Messages & Media</span>
          </button>
        </div>
      </div>

      {/* Main Tab Content */}
      {activeTab === 'calls' ? <CallRoom /> : <ChatChannels />}
    </div>
  );
};
