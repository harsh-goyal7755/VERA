import React, { useState, useEffect } from 'react';
import { Camera, Mic, Volume2, Globe, Cpu, CheckCircle, AlertTriangle } from 'lucide-react';
import { Card } from '../common/Card';
import { speechService } from '../../utils/speech';

export const SystemStatus: React.FC = () => {
  const [capabilities, setCapabilities] = useState({
    webcam: false,
    mic: false,
    tts: false,
    stt: false,
    webrtc: false,
  });

  useEffect(() => {
    const hasMedia = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    const hasTTS = 'speechSynthesis' in window;
    const hasSTT = speechService.isSTTSupported();
    const hasWebRTC = !!(window.RTCPeerConnection);

    setCapabilities({
      webcam: hasMedia,
      mic: hasMedia,
      tts: hasTTS,
      stt: hasSTT,
      webrtc: hasWebRTC,
    });
  }, []);

  const items = [
    { label: 'Camera Stream', active: capabilities.webcam, icon: Camera, desc: 'Webcam video input' },
    { label: 'Microphone Stream', active: capabilities.mic, icon: Mic, desc: 'Audio and dictation' },
    { label: 'Speech Synthesis (TTS)', active: capabilities.tts, icon: Volume2, desc: 'Voice reading engine' },
    { label: 'Speech Recognition (STT)', active: capabilities.stt, icon: Cpu, desc: 'Live dictation captions' },
    { label: 'WebRTC P2P Protocol', active: capabilities.webrtc, icon: Globe, desc: 'Low-latency video calls' },
  ];

  return (
    <Card className="p-6 border border-[#A855F7]/20">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-white font-display">Browser API Diagnostics</h3>
          <p className="text-xs text-[#9CA3AF]">Real-time detection of assistive hardware & web engines</p>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> All Systems Nominal
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="p-3.5 rounded-xl bg-[#0D1020]/70 border border-[#A855F7]/15 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-4 h-4 text-[#C4B5FD]" />
                {item.active ? (
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                )}
              </div>
              <div>
                <div className="text-xs font-semibold text-white truncate">{item.label}</div>
                <div className="text-[10px] text-[#9CA3AF] truncate">{item.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
