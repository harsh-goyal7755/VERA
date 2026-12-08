import React, { useState, useRef, useEffect } from 'react';
import { 
  Eye, 
  FileText, 
  Box, 
  Volume2, 
  Sparkles, 
  Camera, 
  RotateCw, 
  Sliders, 
  Terminal, 
  AlertCircle, 
  CheckCircle2, 
  HelpCircle,
  Play,
  Square
} from 'lucide-react';
import { CameraStream } from './CameraStream';
import { OCRExtractor } from './OCRExtractor';
import { TextToSpeechPanel } from './TextToSpeechPanel';
import { 
  loadObjectDetectionModel, 
  detectObjects, 
  drawObjectBoundingBoxes, 
  DetectionResult 
} from './ObjectDetectionEngine';
import { DetectedObject, VisionDebugInfo } from '../../types';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { useAccessibility } from '../../context/AccessibilityContext';
import { sound } from '../../utils/soundEffects';

interface AIVisionViewProps {
  onSendToChat?: (text: string) => void;
}

export const AIVisionView: React.FC<AIVisionViewProps> = ({ onSendToChat }) => {
  const { speakText } = useAccessibility();
  const canvasOverlayRef = useRef<HTMLCanvasElement>(null);
  const imageElementRef = useRef<HTMLImageElement>(null);

  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'objects' | 'ocr' | 'tts'>('objects');
  const [modelLoading, setModelLoading] = useState(false);
  const [modelReady, setModelReady] = useState(false);
  const [modelError, setModelError] = useState<string | null>(null);

  const [detectionResult, setDetectionResult] = useState<DetectionResult | null>(null);
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);
  const [confidenceThreshold, setConfidenceThreshold] = useState<number>(0.5);
  const [isInferring, setIsInferring] = useState<boolean>(false);
  const [debugMode, setDebugMode] = useState<boolean>(false);

  // Preload genuine ML model on component mount
  useEffect(() => {
    let mounted = true;
    setModelLoading(true);

    loadObjectDetectionModel()
      .then(({ model, error }) => {
        if (!mounted) return;
        setModelLoading(false);
        if (model) {
          setModelReady(true);
        } else {
          setModelError(error || 'Failed to initialize TensorFlow.js object detection model.');
        }
      })
      .catch((err) => {
        if (!mounted) return;
        setModelLoading(false);
        setModelError(err?.message || 'Error initializing model.');
      });

    return () => {
      mounted = false;
    };
  }, []);

  // When a snapshot is captured from camera or uploaded
  const handleFrameCaptured = async (dataUrl: string) => {
    setCapturedImage(dataUrl);
    runDetectionOnImage(dataUrl, confidenceThreshold);
  };

  const runDetectionOnImage = async (dataUrl: string, threshold: number) => {
    setIsInferring(true);
    sound.playActivate();

    const img = new Image();
    img.src = dataUrl;
    img.onload = async () => {
      try {
        const result = await detectObjects(img, threshold);
        setDetectionResult(result);
        sound.playRecognized();

        // Render genuine bounding boxes on canvas
        if (canvasOverlayRef.current) {
          canvasOverlayRef.current.width = img.width;
          canvasOverlayRef.current.height = img.height;
          const ctx = canvasOverlayRef.current.getContext('2d');
          if (ctx) {
            drawObjectBoundingBoxes(
              ctx,
              result.objects,
              canvasOverlayRef.current.width,
              canvasOverlayRef.current.height
            );
          }
        }
      } catch (err: any) {
        console.error('Inference error:', err);
      } finally {
        setIsInferring(false);
      }
    };
  };

  const handleRetryDetection = () => {
    if (capturedImage) {
      runDetectionOnImage(capturedImage, confidenceThreshold);
    }
  };

  const handleSelectObject = (obj: DetectedObject) => {
    setSelectedObjectId(obj.id);
    speakText(`${obj.label}. Confidence ${obj.confidence} percent. ${obj.category}.`);

    // Redraw with highlight
    if (canvasOverlayRef.current && detectionResult) {
      const ctx = canvasOverlayRef.current.getContext('2d');
      if (ctx) {
        drawObjectBoundingBoxes(
          ctx,
          detectionResult.objects,
          canvasOverlayRef.current.width,
          canvasOverlayRef.current.height,
          obj.id
        );
      }
    }
  };

  const handleNarrateScene = () => {
    if (detectionResult?.sceneDescription) {
      speakText(detectionResult.sceneDescription);
    } else {
      speakText('Please capture a camera frame first to analyze scene objects.');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl glass-panel border border-[#A855F7]/30 bg-gradient-to-r from-[#15172B]/90 to-[#0D1020]/90">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm">
            <Eye className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-display">
              AI Vision & Object Detection
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              Genuine TensorFlow.js COCO-SSD neural object detection, OCR & speech synthesis
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {modelLoading ? (
            <Badge variant="amber" dot>
              Loading COCO-SSD...
            </Badge>
          ) : modelReady ? (
            <Badge variant="emerald" dot>
              COCO-SSD Ready
            </Badge>
          ) : (
            <Badge variant="rose" dot>
              Model Offline
            </Badge>
          )}

          {/* Toggle Developer/Debug Mode */}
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

      {/* Model Error Warning */}
      {modelError && (
        <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{modelError}</span>
          </div>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              setModelError(null);
              setModelLoading(true);
              loadObjectDetectionModel().then(({ model, error }) => {
                setModelLoading(false);
                if (model) setModelReady(true);
                else setModelError(error);
              });
            }}
          >
            Retry Load
          </Button>
        </div>
      )}

      {/* Main Grid: Viewfinder on Left, Analysis Suite on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Camera Viewfinder & Image Overlay */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="p-4 border border-[#A855F7]/30 relative overflow-hidden">
            <CameraStream onFrameCaptured={handleFrameCaptured} />
          </Card>

          {/* Snapshot & Bounding Box Canvas Container */}
          {capturedImage && (
            <Card className="p-4 border border-[#A855F7]/30 space-y-3 bg-[#0D1020]/95">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold text-white">Analyzed Frame & Detected Bounding Boxes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    icon={<RotateCw className={`w-3.5 h-3.5 ${isInferring ? 'animate-spin' : ''}`} />}
                    onClick={handleRetryDetection}
                    disabled={isInferring}
                  >
                    Re-Analyze
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    icon={<Volume2 className="w-3.5 h-3.5" />}
                    onClick={handleNarrateScene}
                  >
                    Narrate
                  </Button>
                </div>
              </div>

              {/* Viewport with Image + Bounding Box Canvas */}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-[#A855F7]/30 flex items-center justify-center">
                <img
                  ref={imageElementRef}
                  src={capturedImage}
                  alt="Captured test"
                  className="w-full h-full object-contain"
                />
                <canvas
                  ref={canvasOverlayRef}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                />
              </div>

              {/* Scene description statement */}
              {detectionResult && (
                <div className="p-3 rounded-xl bg-[#15172B]/70 border border-[#A855F7]/20 text-xs text-[#DDD6FE]">
                  <span className="font-semibold text-white mr-1.5">Model Summary:</span>
                  <span>{detectionResult.sceneDescription}</span>
                </div>
              )}
            </Card>
          )}
        </div>

        {/* Right Column: Multi-tab Tool Suite */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="p-5 border border-[#A855F7]/30 flex flex-col h-full">
            
            {/* Tab navigation */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#090817] border border-[#A855F7]/20 mb-5">
              <button
                onClick={() => setActiveTab('objects')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'objects'
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm'
                    : 'text-[#9CA3AF] hover:text-[#C4B5FD]'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                <span>Detected Objects ({detectionResult?.objects.length || 0})</span>
              </button>

              <button
                onClick={() => setActiveTab('ocr')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'ocr'
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm'
                    : 'text-[#9CA3AF] hover:text-[#C4B5FD]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Text OCR</span>
              </button>

              <button
                onClick={() => setActiveTab('tts')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'tts'
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm'
                    : 'text-[#9CA3AF] hover:text-[#C4B5FD]'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>TTS Voice</span>
              </button>
            </div>

            {/* Tab 1: Real Detected Objects */}
            {activeTab === 'objects' && (
              <div className="space-y-4 animate-fadeIn">
                
                {/* Confidence Threshold Slider Control */}
                <div className="p-3.5 rounded-xl bg-[#0D1020] border border-[#A855F7]/20 space-y-1.5">
                  <div className="flex justify-between text-xs text-[#9CA3AF]">
                    <span className="flex items-center gap-1">
                      <Sliders className="w-3.5 h-3.5 text-[#A855F7]" />
                      Confidence Threshold
                    </span>
                    <span className="text-[#C4B5FD] font-mono font-bold">
                      {Math.round(confidenceThreshold * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.30"
                    max="0.85"
                    step="0.05"
                    value={confidenceThreshold}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      setConfidenceThreshold(val);
                      if (capturedImage) {
                        runDetectionOnImage(capturedImage, val);
                      }
                    }}
                    className="w-full accent-[#A855F7]"
                  />
                  <div className="flex justify-between text-[10px] text-gray-500">
                    <span>30% (High Recall)</span>
                    <span>50% (Recommended)</span>
                    <span>85% (High Precision)</span>
                  </div>
                </div>

                {/* Object list or honest empty message */}
                {isInferring ? (
                  <div className="p-8 text-center rounded-2xl bg-[#0D1020]/60 border border-[#A855F7]/15 space-y-2">
                    <Sparkles className="w-6 h-6 text-[#A855F7] animate-spin mx-auto" />
                    <p className="text-xs text-[#C4B5FD] font-semibold">Running genuine TensorFlow.js inference...</p>
                    <p className="text-[10px] text-[#9CA3AF]">Evaluating bounding boxes across COCO classes</p>
                  </div>
                ) : detectionResult ? (
                  detectionResult.objects.length > 0 ? (
                    <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                      {detectionResult.objects.map((obj) => (
                        <div
                          key={obj.id}
                          onClick={() => handleSelectObject(obj)}
                          className={`p-3 rounded-xl border transition-all cursor-pointer ${
                            selectedObjectId === obj.id
                              ? 'bg-[#7C3AED]/25 border-[#C4B5FD] shadow-glow-sm'
                              : 'bg-[#0D1020] border-[#A855F7]/15 hover:border-[#A855F7]/40'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold text-white flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#A855F7]" />
                              {obj.label}
                            </span>
                            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#15172B] text-emerald-300 font-mono border border-emerald-500/30">
                              {obj.confidence}%
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-[#9CA3AF]">
                            <span>Category: {obj.category}</span>
                            <span className="text-[10px] text-[#C4B5FD]">Click to speak & focus</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 text-center rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                      <HelpCircle className="w-6 h-6 text-amber-400 mx-auto" />
                      <p className="text-xs text-amber-200 font-semibold">No Confident Detections</p>
                      <p className="text-[11px] text-[#9CA3AF] leading-relaxed">
                        No confidently recognized objects were detected. Try changing the angle, lighting or distance, or adjust the confidence slider above.
                      </p>
                    </div>
                  )
                ) : (
                  <div className="p-8 text-center rounded-2xl bg-[#0D1020]/60 border border-[#A855F7]/15">
                    <Camera className="w-8 h-8 text-[#9CA3AF] mx-auto mb-2" />
                    <p className="text-xs text-[#C4B5FD] font-semibold mb-1">Awaiting Frame Capture</p>
                    <p className="text-[11px] text-[#9CA3AF]">
                      Click "Capture Frame" on the camera viewfinder to run genuine object detection.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: OCR */}
            {activeTab === 'ocr' && (
              <div className="animate-fadeIn">
                <OCRExtractor
                  imageSource={capturedImage}
                  onSendToChat={onSendToChat}
                />
              </div>
            )}

            {/* Tab 3: TTS */}
            {activeTab === 'tts' && (
              <div className="animate-fadeIn">
                <TextToSpeechPanel />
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
                [Developer Debug Mode] AI Vision Neural Pipeline Diagnostics
              </h4>
            </div>
            <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              Active Telemetry
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-[#0D1020] border border-[#A855F7]/20">
              <span className="text-[10px] text-[#9CA3AF] block">Pretrained Model:</span>
              <span className="text-white font-semibold">COCO-SSD MobileNet</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0D1020] border border-[#A855F7]/20">
              <span className="text-[10px] text-[#9CA3AF] block">TF.js Backend:</span>
              <span className="text-[#C4B5FD] font-semibold">{detectionResult?.debugInfo.backend || 'WebGL'}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0D1020] border border-[#A855F7]/20">
              <span className="text-[10px] text-[#9CA3AF] block">Inference Latency:</span>
              <span className="text-emerald-400 font-semibold">
                {detectionResult?.debugInfo.inferenceTimeMs ? `${detectionResult.debugInfo.inferenceTimeMs} ms` : 'N/A'}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0D1020] border border-[#A855F7]/20">
              <span className="text-[10px] text-[#9CA3AF] block">Model Loading:</span>
              <span className={modelReady ? 'text-emerald-400' : 'text-amber-400'}>
                {modelReady ? 'Ready (Cached)' : modelLoading ? 'Loading...' : 'Error'}
              </span>
            </div>
          </div>

          {/* Raw Model Predictions Output Array */}
          <div className="space-y-1.5">
            <span className="text-[11px] text-[#9CA3AF] font-mono block">
              Raw Tensor Model Outputs ({detectionResult?.debugInfo.rawPredictions.length || 0} candidates prior to thresholding):
            </span>
            <div className="p-3 rounded-xl bg-[#05040D] border border-purple-500/20 max-h-40 overflow-y-auto font-mono text-[11px] text-purple-200">
              {detectionResult?.debugInfo.rawPredictions && detectionResult.debugInfo.rawPredictions.length > 0 ? (
                <pre>{JSON.stringify(detectionResult.debugInfo.rawPredictions, null, 2)}</pre>
              ) : (
                <span className="text-gray-500 italic">No inference executed yet or 0 objects detected by model.</span>
              )}
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
