import React, { useState } from 'react';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { Navbar } from './components/layout/Navbar';
import { AccessibilityToolbar } from './components/layout/AccessibilityToolbar';
import { DashboardView } from './components/dashboard/DashboardView';
import { AIVisionView } from './modules/vision/AIVisionView';
import { SignLanguageView } from './modules/sign/SignLanguageView';
import { UnifiedCommsView } from './modules/comms/UnifiedCommsView';
import { AIChatbotView } from './modules/chatbot/AIChatbotView';
import { ActiveModule } from './types';
import { Sparkles, Shield, Heart, Command } from 'lucide-react';

export const AppContent: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ActiveModule>('dashboard');
  const [accessibilityModalOpen, setAccessibilityModalOpen] = useState(false);
  const [chatInitialPrompt, setChatInitialPrompt] = useState<string>('');

  const handleSendTextToChat = (text: string) => {
    setChatInitialPrompt(`Please summarize and explain the following extracted text:\n\n"${text}"`);
    setActiveModule('chatbot');
  };

  return (
    <div className="min-h-screen bg-[#090817] text-[#F3F4F6] flex flex-col relative selection:bg-[#7C3AED] selection:text-white bg-grid-pattern">
      
      {/* Top Navbar */}
      <Navbar
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        onOpenAccessibility={() => setAccessibilityModalOpen(true)}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeModule === 'dashboard' && (
          <DashboardView onSelectModule={setActiveModule} />
        )}
        {activeModule === 'vision' && (
          <AIVisionView onSendToChat={handleSendTextToChat} />
        )}
        {activeModule === 'sign' && (
          <SignLanguageView />
        )}
        {activeModule === 'comms' && (
          <UnifiedCommsView />
        )}
        {activeModule === 'chatbot' && (
          <AIChatbotView initialPrompt={chatInitialPrompt} />
        )}
      </main>

      {/* Futuristic Purple Footer */}
      <footer className="border-t border-[#A855F7]/20 bg-[#0D1020]/90 backdrop-blur-xl py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Brand info */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold bg-gradient-to-r from-white via-[#DDD6FE] to-[#A855F7] bg-clip-text text-transparent font-display">
                VERA
              </span>
              <span className="text-xs text-[#9CA3AF]">&bull;</span>
              <span className="text-xs text-[#C4B5FD] font-medium">
                Visual, Expressive & Real-time Assistant
              </span>
            </div>
          </div>

          {/* Center Color Swatches & Keyboard shortcuts */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#9CA3AF]">
            <div className="flex items-center gap-2 bg-[#15172B] px-3 py-1.5 rounded-xl border border-[#A855F7]/20">
              <Command className="w-3.5 h-3.5 text-[#A855F7]" />
              <span><kbd className="text-white font-mono">Alt+H</kbd> Contrast</span>
              <span>&bull;</span>
              <span><kbd className="text-white font-mono">Alt+D</kbd> Dyslexic</span>
              <span>&bull;</span>
              <span><kbd className="text-white font-mono">Alt+S</kbd> Stop Audio</span>
            </div>

            {/* Futuristic Color Palette Reference */}
            <div className="hidden lg:flex items-center gap-1.5 pl-2" title="Official Palette">
              <span className="w-3 h-3 rounded-full bg-[#090817] border border-white/20" title="#090817" />
              <span className="w-3 h-3 rounded-full bg-[#0D1020] border border-white/20" title="#0D1020" />
              <span className="w-3 h-3 rounded-full bg-[#15172B] border border-white/20" title="#15172B" />
              <span className="w-3 h-3 rounded-full bg-[#7C3AED]" title="#7C3AED" />
              <span className="w-3 h-3 rounded-full bg-[#A855F7]" title="#A855F7" />
              <span className="w-3 h-3 rounded-full bg-[#C4B5FD]" title="#C4B5FD" />
            </div>
          </div>

          {/* Right Compliance Status */}
          <div className="flex items-center gap-2 text-xs text-[#C4B5FD]">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>WCAG AAA Ready &bull; On-Device Privacy</span>
          </div>
        </div>
      </footer>

      {/* Global Accessibility Settings Modal */}
      <AccessibilityToolbar
        isOpen={accessibilityModalOpen}
        onClose={() => setAccessibilityModalOpen(false)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AccessibilityProvider>
      <AppContent />
    </AccessibilityProvider>
  );
};

export default App;
