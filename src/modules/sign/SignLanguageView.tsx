import React, { useRef, useState, useEffect } from 'react';
import { 
  HandMetal, 
  Volume2, 
  VolumeX, 
  Camera, 
  CameraOff, 
  BookOpen, 
  Trophy, 
  Sparkles, 
  Plus, 
  CheckCircle2, 
  Activity,
  Pause,
  Play,
  RotateCcw,
  Terminal,
  HelpCircle,
  AlertTriangle
} from 'lucide-react';
import { ISLSignRecognitionEngine, HandLandmarks21 } from './SignGestureEngine';
import { ISL_SUPPORTED_GESTURES } from './SignGestureData';
import { SentenceBuilder } from './SentenceBuilder';
import { SignDictionary } from './SignDictionary';
import { SignQuiz } from './SignQuiz';
import { DetectedSign, SignDebugInfo } from '../../types';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { sound } from '../../utils/soundEffects';
import { useAccessibility } from '../../context/AccessibilityContext';

export const SignLanguageView: React.FC = () => {
  const { speakText } = useAccessibility();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [autoSpeakSigns, setAutoSpeakSigns] = useState(false);
  const [debugMode, setDebugMode] = useState(false);

  const [detectedSign, setDetectedSign] = useState<DetectedSign | null>(null);
  const [currentSentence, setCurrentSentence] = useState<string[]>([]);
  const [debugInfo, setDebugInfo] = useState<SignDebugInfo | null>(null);
  const [activeTab, setActiveTab] = useState<'sentence' | 'dictionary' | 'quiz'>('sentence');

  const engineRef = useRef<ISLSignRecognitionEngine>(new ISLSignRecognitionEngine());
  const lastAddedSignRef = useRef<string | null>(null);
  const lastSpokenRef = useRef<string | null>(null);

  // Initialize Webcam
  const startCamera = async () => {
    setErrorMsg(null);
    try {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
        audio: false,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setIsStreaming(true);
        sound.playActivate();
      }
    } catch (err: any) {
      console.warn('Sign camera error:', err);
      setErrorMsg(
        err.name === 'NotAllowedError'
          ? 'Camera permission denied. Please allow camera access in browser permissions.'
          : 'Unable to connect to camera. Please check device connections.'
      );
      setIsStreaming(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsStreaming(false);
  };

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, []);

  // Real-time gesture tracking frame loop
  useEffect(() => {
    let animId: number;

    const frameLoop = () => {
      if (
        videoRef.current &&
        canvasRef.current &&
        isStreaming &&
        !isPaused &&
        videoRef.current.readyState >= 2
      ) {
        const video = videoRef.current;
        const canvas = canvasRef.current;

        if (video.videoWidth > 0) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext('2d');

          if (ctx) {
            // Draw video onto canvas for internal pixel analysis
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

            // Execute genuine landmark extraction and ISL classification
            const { detected, landmarks, debugInfo: info } = engineRef.current.processFrame(
              canvas,
              video
            );

            // Clear frame for clean video pass-through overlay
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw real 21 landmark skeleton if hand is present
            if (landmarks) {
              engineRef.current.drawLandmarks(
                ctx,
                landmarks,
                detected ? detected.gesture.name : undefined
              );
            }

            setDetectedSign(detected);
            setDebugInfo(info);

            // Handle stable sign recognition & prevent rapid repeated appending
            if (detected && detected.isStable) {
              const signName = detected.gesture.name.split('(')[0].trim();

              // Auto-speak once per distinct sign
              if (autoSpeakSigns && lastSpokenRef.current !== signName) {
                lastSpokenRef.current = signName;
                speakText(signName);
              }

              // Append to sentence accumulator with debounce
              if (lastAddedSignRef.current !== detected.gesture.id) {
                lastAddedSignRef.current = detected.gesture.id;
                setCurrentSentence((prev) => [...prev, signName]);
                sound.playRecognized();
              }
            } else if (!detected) {
              // Reset debounce when hand is released or in between gestures
              lastAddedSignRef.current = null;
              lastSpokenRef.current = null;
            }
          }
        }
      }

      animId = requestAnimationFrame(frameLoop);
    };

    animId = requestAnimationFrame(frameLoop);
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isStreaming, isPaused, autoSpeakSigns]);

  const handleClearSentence = () => {
    setCurrentSentence([]);
    lastAddedSignRef.current = null;
    sound.playClick();
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl glass-panel border border-[#A855F7]/30 bg-gradient-to-r from-[#15172B]/90 to-[#0D1020]/90">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm">
            <HandMetal className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-display">
              Indian Sign Language (ISL) Recognition
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              Genuine 21-landmark hand kinematic tracking & ISL vocabulary classification
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="violet" dot>
            ISL Engine Active
          </Badge>
          <Badge variant="emerald">
            {ISL_SUPPORTED_GESTURES.length} Supported Signs
          </Badge>

          {/* Toggle Debug Mode */}
          <button
            onClick={() => setDebugMode(!debugMode)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
              debugMode
                ? 'bg-[#7C3AED] text-white border-[#C4B5FD]'
                : 'bg-[#15172B] text-[#9CA3AF] border-[#A855F7]/30 hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Debug Mode</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left is Camera + Landmarks; Right is Sentence Builder & Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Webcam with Real-time Landmark Canvas */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="p-4 border border-[#A855F7]/30 relative overflow-hidden">
            
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#090817] flex items-center justify-center">
              {/* Actual Video */}
              <video
                ref={videoRef}
                playsInline
                muted
                className="w-full h-full object-cover scale-x-[-1]"
              />

              {/* Genuine 21-Landmark Canvas Overlay */}
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full object-cover scale-x-[-1] pointer-events-none"
              />

              {/* Offline Banner */}
              {!isStreaming && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#090817]/90 z-20">
                  <CameraOff className="w-12 h-12 text-[#9CA3AF] mb-3" />
                  <p className="text-sm text-[#C4B5FD] font-semibold mb-2">Webcam Inactive</p>
                  {errorMsg && <p className="text-xs text-amber-300 max-w-sm mb-4">{errorMsg}</p>}
                  <Button size="sm" onClick={startCamera} icon={<Camera className="w-4 h-4" />}>
                    Connect Webcam
                  </Button>
                </div>
              )}

              {/* Status Pill on top of camera */}
              <div className="absolute top-3 left-3 flex items-center gap-2 bg-[#090817]/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#A855F7]/30 z-10">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isPaused
                      ? 'bg-amber-400'
                      : debugInfo?.handDetected
                      ? 'bg-emerald-400 animate-pulse'
                      : 'bg-gray-400'
                  }`}
                />
                <span className="text-[11px] font-semibold text-white uppercase tracking-wider font-mono">
                  {isPaused
                    ? 'Paused'
                    : debugInfo?.handDetected
                    ? 'Hand Detected (21 Pts)'
                    : 'Awaiting Hand'}
                </span>
              </div>

              {/* Camera Action Controls Overlay */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                <button
                  onClick={() => setIsPaused(!isPaused)}
                  title={isPaused ? 'Resume recognition' : 'Pause recognition'}
                  className="p-2 rounded-xl bg-[#090817]/80 backdrop-blur-md text-[#C4B5FD] hover:text-white border border-[#A855F7]/30 hover:bg-[#15172B] transition-all"
                >
                  {isPaused ? <Play className="w-4 h-4 text-emerald-400" /> : <Pause className="w-4 h-4" />}
                </button>
                <button
                  onClick={startCamera}
                  title="Reconnect camera"
                  className="p-2 rounded-xl bg-[#090817]/80 backdrop-blur-md text-[#C4B5FD] hover:text-white border border-[#A855F7]/30 hover:bg-[#15172B] transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Live Honest Recognition Status Banner */}
            <div className="mt-4 p-4 rounded-xl bg-[#0D1020] border border-[#A855F7]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-lg shadow-glow-sm flex-shrink-0 ${
                    detectedSign
                      ? 'bg-gradient-to-tr from-[#7C3AED] to-[#A855F7] text-white'
                      : 'bg-[#15172B] text-[#9CA3AF] border border-[#A855F7]/20'
                  }`}
                >
                  <HandMetal className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-[#A855F7] font-semibold uppercase tracking-wider">
                    Sign Recognition Status
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white font-display flex items-center gap-2">
                    {detectedSign ? (
                      <>
                        <span className="text-emerald-300">{detectedSign.gesture.name}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          {detectedSign.confidence}% Match
                        </span>
                      </>
                    ) : (
                      <span className="text-[#9CA3AF] font-normal text-xs sm:text-sm">
                        {debugInfo?.statusMessage || 'Show an Indian Sign Language (ISL) hand sign...'}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setAutoSpeakSigns(!autoSpeakSigns)}
                  title={autoSpeakSigns ? 'Auto-speak enabled' : 'Auto-speak disabled'}
                  className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    autoSpeakSigns
                      ? 'bg-[#7C3AED]/20 border-[#A855F7] text-[#C4B5FD]'
                      : 'bg-[#15172B] border-transparent text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {autoSpeakSigns ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  <span>{autoSpeakSigns ? 'Speaking' : 'Muted'}</span>
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Sentence Builder, Dictionary, Quiz tabs */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="p-5 border border-[#A855F7]/30 flex flex-col h-full">
            
            {/* Tab Navigation */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#090817] border border-[#A855F7]/20 mb-5">
              <button
                onClick={() => setActiveTab('sentence')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'sentence'
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm'
                    : 'text-[#9CA3AF] hover:text-[#C4B5FD]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sentence Builder</span>
              </button>

              <button
                onClick={() => setActiveTab('dictionary')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'dictionary'
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm'
                    : 'text-[#9CA3AF] hover:text-[#C4B5FD]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>ISL Dictionary</span>
              </button>

              <button
                onClick={() => setActiveTab('quiz')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'quiz'
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm'
                    : 'text-[#9CA3AF] hover:text-[#C4B5FD]'
                }`}
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>Practice Studio</span>
              </button>
            </div>

            {/* Tab 1: Sentence Builder */}
            {activeTab === 'sentence' && (
              <div className="animate-fadeIn">
                <SentenceBuilder
                  currentSentence={currentSentence}
                  onAddWord={(word) => setCurrentSentence((prev) => [...prev, word])}
                  onRemoveLastWord={() => setCurrentSentence((prev) => prev.slice(0, -1))}
                  onClear={handleClearSentence}
                />
              </div>
            )}

            {/* Tab 2: ISL Sign Dictionary */}
            {activeTab === 'dictionary' && (
              <div className="animate-fadeIn">
                <SignDictionary />
              </div>
            )}

            {/* Tab 3: Sign Practice Quiz */}
            {activeTab === 'quiz' && (
              <div className="animate-fadeIn">
                <SignQuiz detectedSign={detectedSign} />
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* PART 3: Developer / Debug Diagnostic Panel */}
      {debugMode && (
        <Card className="p-5 border border-purple-400/40 bg-[#090817] shadow-glow-md space-y-4">
          <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#A855F7]" />
              <h4 className="text-sm font-bold text-white font-mono">
                [Developer Debug Mode] Sign Language Kinematic Telemetry
              </h4>
            </div>
            <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              Live Telemetry
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-[#0D1020] border border-[#A855F7]/20">
              <span className="text-[10px] text-[#9CA3AF] block">Detection Pipeline:</span>
              <span className="text-white font-semibold">{debugInfo?.engineName || 'Initializing...'}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0D1020] border border-[#A855F7]/20">
              <span className="text-[10px] text-[#9CA3AF] block">Hand In Frame:</span>
              <span className={debugInfo?.handDetected ? 'text-emerald-400 font-semibold' : 'text-gray-400'}>
                {debugInfo?.handDetected ? 'Yes (21 Landmarks)' : 'No Hand Detected'}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0D1020] border border-[#A855F7]/20">
              <span className="text-[10px] text-[#9CA3AF] block">Real-time FPS:</span>
              <span className="text-emerald-400 font-semibold">{debugInfo?.fps || 0} FPS</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0D1020] border border-[#A855F7]/20">
              <span className="text-[10px] text-[#9CA3AF] block">Inference Latency:</span>
              <span className="text-[#C4B5FD] font-semibold">{debugInfo?.inferenceTimeMs || 0} ms</span>
            </div>
          </div>

          {/* Kinematic Finger State Extraction Matrix */}
          {debugInfo?.fingerStates && (
            <div className="p-3.5 rounded-xl bg-[#0D1020] border border-[#A855F7]/20 space-y-2 font-mono text-xs">
              <span className="text-[11px] text-[#C4B5FD] font-semibold block">
                Kinematic Finger Extensions (Calculated from 21 points):
              </span>
              <div className="grid grid-cols-5 gap-2 text-center text-[11px]">
                <div className="p-2 rounded-lg bg-[#15172B]">
                  <div className="text-[10px] text-[#9CA3AF]">Thumb</div>
                  <div className={`font-bold ${debugInfo.fingerStates.thumb === 'curled' ? 'text-gray-400' : 'text-emerald-300'}`}>
                    {debugInfo.fingerStates.thumb.toUpperCase()}
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-[#15172B]">
                  <div className="text-[10px] text-[#9CA3AF]">Index</div>
                  <div className={`font-bold ${debugInfo.fingerStates.index === 'curled' ? 'text-gray-400' : 'text-emerald-300'}`}>
                    {debugInfo.fingerStates.index.toUpperCase()}
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-[#15172B]">
                  <div className="text-[10px] text-[#9CA3AF]">Middle</div>
                  <div className={`font-bold ${debugInfo.fingerStates.middle === 'curled' ? 'text-gray-400' : 'text-emerald-300'}`}>
                    {debugInfo.fingerStates.middle.toUpperCase()}
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-[#15172B]">
                  <div className="text-[10px] text-[#9CA3AF]">Ring</div>
                  <div className={`font-bold ${debugInfo.fingerStates.ring === 'curled' ? 'text-gray-400' : 'text-emerald-300'}`}>
                    {debugInfo.fingerStates.ring.toUpperCase()}
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-[#15172B]">
                  <div className="text-[10px] text-[#9CA3AF]">Pinky</div>
                  <div className={`font-bold ${debugInfo.fingerStates.pinky === 'curled' ? 'text-gray-400' : 'text-emerald-300'}`}>
                    {debugInfo.fingerStates.pinky.toUpperCase()}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] pt-1 text-[#9CA3AF]">
                <span>
                  Candidate ISL Match: <strong className="text-white">{debugInfo.rawCandidate || 'None'}</strong>
                </span>
                <span>
                  Temporal Stability: <strong className="text-[#C4B5FD]">{debugInfo.stabilityProgress} / {debugInfo.stabilityTarget} frames</strong>
                </span>
              </div>
            </div>
          )}
        </Card>
      )}
    </div>
  );
};
