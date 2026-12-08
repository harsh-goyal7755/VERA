import React, { createContext, useContext, useState, useEffect } from 'react';
import { AccessibilitySettings } from '../types';
import { sound } from '../utils/soundEffects';
import { speechService } from '../utils/speech';

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  toggleHighContrast: () => void;
  setFontSize: (size: AccessibilitySettings['fontSize']) => void;
  toggleDyslexicFont: () => void;
  toggleVoiceFeedback: () => void;
  setSpeechRate: (rate: number) => void;
  setSpeechPitch: (pitch: number) => void;
  setSelectedVoice: (voiceName: string) => void;
  announce: (message: string) => void;
  speakText: (text: string) => void;
  stopSpeaking: () => void;
}

const defaultSettings: AccessibilitySettings = {
  highContrast: false,
  fontSize: 'normal',
  dyslexicFont: false,
  voiceFeedback: true,
  speechRate: 1.0,
  speechPitch: 1.0,
  selectedVoice: null,
  reducedMotion: false,
  screenReaderAnnouncement: '',
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    const saved = localStorage.getItem('vera_accessibility');
    if (saved) {
      try {
        return { ...defaultSettings, ...JSON.parse(saved) };
      } catch (e) {
        return defaultSettings;
      }
    }
    return defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('vera_accessibility', JSON.stringify(settings));
    sound.setMuted(!settings.voiceFeedback);

    // Apply font size class on root
    const root = document.documentElement;
    root.classList.remove('text-base', 'text-lg', 'text-xl');
    if (settings.fontSize === 'large') {
      root.classList.add('text-lg');
    } else if (settings.fontSize === 'extra-large') {
      root.classList.add('text-xl');
    }

    // Apply high contrast class
    if (settings.highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }

    // Apply dyslexic font
    if (settings.dyslexicFont) {
      document.body.classList.add('font-dyslexic');
    } else {
      document.body.classList.remove('font-dyslexic');
    }
  }, [settings]);

  // Global Keyboard Shortcuts for Accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Alt + H : Toggle High Contrast
      if (e.altKey && e.key.toLowerCase() === 'h') {
        e.preventDefault();
        toggleHighContrast();
      }
      // Alt + D : Toggle Dyslexic Font
      if (e.altKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        toggleDyslexicFont();
      }
      // Alt + S : Stop Speaking
      if (e.altKey && e.key.toLowerCase() === 's') {
        e.preventDefault();
        stopSpeaking();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const announce = (message: string) => {
    setSettings((prev) => ({ ...prev, screenReaderAnnouncement: message }));
    if (settings.voiceFeedback) {
      speechService.speak(message, {
        rate: settings.speechRate,
        pitch: settings.speechPitch,
        voiceName: settings.selectedVoice || undefined,
      });
    }
  };

  const speakText = (text: string) => {
    speechService.speak(text, {
      rate: settings.speechRate,
      pitch: settings.speechPitch,
      voiceName: settings.selectedVoice || undefined,
    });
  };

  const stopSpeaking = () => {
    speechService.stop();
  };

  const toggleHighContrast = () => {
    sound.playClick();
    setSettings((prev) => {
      const next = !prev.highContrast;
      return { ...prev, highContrast: next };
    });
  };

  const setFontSize = (fontSize: AccessibilitySettings['fontSize']) => {
    sound.playClick();
    setSettings((prev) => ({ ...prev, fontSize }));
  };

  const toggleDyslexicFont = () => {
    sound.playClick();
    setSettings((prev) => ({ ...prev, dyslexicFont: !prev.dyslexicFont }));
  };

  const toggleVoiceFeedback = () => {
    sound.playClick();
    setSettings((prev) => ({ ...prev, voiceFeedback: !prev.voiceFeedback }));
  };

  const setSpeechRate = (speechRate: number) => {
    setSettings((prev) => ({ ...prev, speechRate }));
  };

  const setSpeechPitch = (speechPitch: number) => {
    setSettings((prev) => ({ ...prev, speechPitch }));
  };

  const setSelectedVoice = (selectedVoice: string) => {
    setSettings((prev) => ({ ...prev, selectedVoice }));
  };

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        toggleHighContrast,
        setFontSize,
        toggleDyslexicFont,
        toggleVoiceFeedback,
        setSpeechRate,
        setSpeechPitch,
        setSelectedVoice,
        announce,
        speakText,
        stopSpeaking,
      }}
    >
      {children}
      {/* Invisible Screen Reader Announcement container */}
      <div
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {settings.screenReaderAnnouncement}
      </div>
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
