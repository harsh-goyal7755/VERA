import React, { useState } from 'react';
import { 
  Sparkles, 
  Eye, 
  HandMetal, 
  PhoneCall, 
  BotMessageSquare, 
  Volume2, 
  VolumeX, 
  Accessibility, 
  Menu, 
  X,
  LayoutDashboard,
  ShieldCheck
} from 'lucide-react';
import { ActiveModule } from '../../types';
import { useAccessibility } from '../../context/AccessibilityContext';

interface NavbarProps {
  activeModule: ActiveModule;
  setActiveModule: (mod: ActiveModule) => void;
  onOpenAccessibility: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeModule,
  setActiveModule,
  onOpenAccessibility,
}) => {
  const { settings, toggleVoiceFeedback } = useAccessibility();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard' as ActiveModule, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'vision' as ActiveModule, label: 'AI Vision', icon: Eye, badge: 'OCR + TTS' },
    { id: 'sign' as ActiveModule, label: 'Sign Language', icon: HandMetal, badge: 'Realtime' },
    { id: 'comms' as ActiveModule, label: 'Unified Comms', icon: PhoneCall, badge: 'WebRTC' },
    { id: 'chatbot' as ActiveModule, label: 'AI Chatbot', icon: BotMessageSquare, badge: 'Assistant' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-[#A855F7]/20 bg-[#090817]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveModule('dashboard')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#7C3AED] via-[#A855F7] to-[#C4B5FD] p-0.5 shadow-glow-sm group-hover:shadow-glow-md transition-all">
              <div className="w-full h-full bg-[#0D1020] rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#C4B5FD] group-hover:scale-110 transition-transform" />
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A855F7] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C4B5FD]"></span>
              </span>
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-extrabold tracking-wider bg-gradient-to-r from-white via-[#DDD6FE] to-[#A855F7] bg-clip-text text-transparent font-display">
                  VERA
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-[#7C3AED]/25 text-[#C4B5FD] border border-[#A855F7]/30">
                  v2.5
                </span>
              </div>
              <span className="text-[10px] text-[#9CA3AF] hidden sm:block tracking-wide">
                Visual, Expressive & Real-time Assistant
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 bg-[#0D1020]/90 p-1.5 rounded-2xl border border-[#A855F7]/25 shadow-inner-glow">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveModule(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 relative ${
                    isActive
                      ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm'
                      : 'text-[#9CA3AF] hover:text-[#C4B5FD] hover:bg-[#15172B]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#C4B5FD]'}`} />
                  <span>{item.label}</span>
                  {item.badge && !isActive && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#7C3AED]/15 text-[#C4B5FD]/80 hidden lg:inline-block">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            
            {/* Voice Cues Toggle */}
            <button
              onClick={toggleVoiceFeedback}
              title={settings.voiceFeedback ? 'Sound cues enabled (Click to mute)' : 'Sound cues muted'}
              aria-label={settings.voiceFeedback ? 'Mute audio cues' : 'Enable audio cues'}
              className={`p-2.5 rounded-xl border transition-all ${
                settings.voiceFeedback
                  ? 'bg-[#7C3AED]/20 border-[#A855F7]/40 text-[#C4B5FD] hover:bg-[#7C3AED]/30'
                  : 'bg-[#15172B] border-gray-800 text-gray-500 hover:text-gray-400'
              }`}
            >
              {settings.voiceFeedback ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Accessibility Modal Trigger */}
            <button
              onClick={onOpenAccessibility}
              title="Accessibility & Voice Preferences (Alt+H)"
              aria-label="Open accessibility settings"
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#15172B] border border-[#A855F7]/30 hover:border-[#A855F7] text-[#C4B5FD] hover:text-white transition-all shadow-glow-sm"
            >
              <Accessibility className="w-4 h-4 text-[#A855F7]" />
              <span className="text-xs font-medium hidden sm:inline">Accessibility</span>
            </button>

            {/* Mobile menu hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-[#15172B] border border-[#A855F7]/30 text-[#C4B5FD]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#A855F7]/20 bg-[#0D1020]/95 backdrop-blur-2xl px-4 py-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveModule(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm'
                    : 'text-[#9CA3AF] hover:text-white hover:bg-[#15172B]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-black/40 text-[#C4B5FD]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
