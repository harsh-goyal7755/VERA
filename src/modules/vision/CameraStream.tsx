import React, { useRef, useState, useEffect } from 'react';
import { 
  Camera, 
  CameraOff, 
  RefreshCw, 
  SlidersHorizontal, 
  ZoomIn, 
  ZoomOut, 
  Maximize2,
  Sparkles,
  Upload,
  CheckCircle2
} from 'lucide-react';
import { VisionFilter } from '../../types';
import { applyVisionFilter, captureVideoFrame } from '../../utils/visionFilters';
import { sound } from '../../utils/soundEffects';
import { Button } from '../../components/common/Button';

interface CameraStreamProps {
  onFrameCaptured: (dataUrl: string) => void;
  onFilterChange?: (filter: VisionFilter) => void;
}

export const CameraStream: React.FC<CameraStreamProps> = ({
  onFrameCaptured,
  onFilterChange,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<VisionFilter>('none');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [capturedThumbnail, setCapturedThumbnail] = useState<string | null>(null);

  // Initialize Camera
  const startCamera = async () => {
    setErrorMsg(null);
    try {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setIsStreaming(true);
        sound.playActivate();
      }
    } catch (err: any) {
      console.warn('Camera error:', err);
      setErrorMsg(
        err.name === 'NotAllowedError'
          ? 'Camera permission was denied. Please allow camera access in your browser.'
          : 'Unable to start camera. You can also upload a photo below.'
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
  }, [facingMode]);

  // Live filter rendering loop onto preview canvas when filter != 'none'
  useEffect(() => {
    let animId: number;
    const renderLoop = () => {
      if (
        videoRef.current &&
        canvasRef.current &&
        isStreaming &&
        activeFilter !== 'none'
      ) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (video.videoWidth > 0) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            applyVisionFilter(ctx, canvas.width, canvas.height, activeFilter);
          }
        }
      }
      animId = requestAnimationFrame(renderLoop);
    };

    if (activeFilter !== 'none') {
      animId = requestAnimationFrame(renderLoop);
    }

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [activeFilter, isStreaming]);

  // Handle Snapshot
  const handleCapture = () => {
    if (!videoRef.current) return;
    sound.playActivate();

    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Apply zoom
    if (zoomLevel > 1) {
      const cropW = canvas.width / zoomLevel;
      const cropH = canvas.height / zoomLevel;
      const cropX = (canvas.width - cropW) / 2;
      const cropY = (canvas.height - cropH) / 2;
      ctx.drawImage(video, cropX, cropY, cropW, cropH, 0, 0, canvas.width, canvas.height);
    } else {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    }

    if (activeFilter !== 'none') {
      applyVisionFilter(ctx, canvas.width, canvas.height, activeFilter);
    }

    const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
    setCapturedThumbnail(dataUrl);
    onFrameCaptured(dataUrl);
  };

  // Upload fallback
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        sound.playRecognized();
        setCapturedThumbnail(dataUrl);
        onFrameCaptured(dataUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFilterSelect = (filter: VisionFilter) => {
    setActiveFilter(filter);
    onFilterChange?.(filter);
    sound.playClick();
  };

  return (
    <div className="flex flex-col gap-4">
      
      {/* Video Viewport Container */}
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#090817] border border-[#A855F7]/30 shadow-glow-sm flex items-center justify-center group">
        
        {/* Actual Video */}
        <video
          ref={videoRef}
          playsInline
          muted
          className={`w-full h-full object-cover transition-transform duration-200 ${
            facingMode === 'user' ? 'scale-x-[-1]' : ''
          } ${activeFilter !== 'none' ? 'hidden' : 'block'}`}
          style={{ transform: `scale(${zoomLevel}) ${facingMode === 'user' ? 'scaleX(-1)' : ''}` }}
        />

        {/* Filter Canvas Overlay (active when filter is applied) */}
        <canvas
          ref={canvasRef}
          className={`w-full h-full object-cover ${activeFilter !== 'none' ? 'block' : 'hidden'}`}
          style={{ transform: `scale(${zoomLevel}) ${facingMode === 'user' ? 'scaleX(-1)' : ''}` }}
        />

        {/* Not streaming or permission error banner */}
        {!isStreaming && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#090817]/90 z-20">
            <CameraOff className="w-12 h-12 text-[#9CA3AF] mb-3" />
            <p className="text-sm text-[#C4B5FD] font-semibold mb-2">Camera is currently paused or inaccessible</p>
            {errorMsg && <p className="text-xs text-amber-300 max-w-sm mb-4">{errorMsg}</p>}
            <div className="flex flex-wrap gap-2 justify-center">
              <Button size="sm" onClick={startCamera} icon={<Camera className="w-4 h-4" />}>
                Enable Camera
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => fileInputRef.current?.click()}
                icon={<Upload className="w-4 h-4" />}
              >
                Upload Photo Instead
              </Button>
            </div>
          </div>
        )}

        {/* Top Controls Overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
          <div className="flex items-center gap-2 pointer-events-auto bg-[#090817]/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#A855F7]/30">
            <span className={`w-2 h-2 rounded-full ${isStreaming ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
            <span className="text-[11px] font-semibold text-white uppercase tracking-wider">
              {isStreaming ? 'Live Viewfinder' : 'Offline'}
            </span>
            {zoomLevel > 1 && (
              <span className="text-[10px] bg-[#7C3AED]/40 text-[#C4B5FD] px-1.5 py-0.5 rounded">
                {zoomLevel}x Zoom
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 pointer-events-auto">
            {/* Flip camera */}
            <button
              onClick={() => setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'))}
              title="Flip camera"
              aria-label="Flip camera front or back"
              className="p-2 rounded-xl bg-[#090817]/80 backdrop-blur-md text-[#C4B5FD] hover:text-white border border-[#A855F7]/30 transition-all hover:bg-[#15172B]"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            {/* Zoom In */}
            <button
              onClick={() => setZoomLevel((z) => Math.min(3, +(z + 0.5).toFixed(1)))}
              disabled={zoomLevel >= 3}
              title="Zoom in (Accessibility magnification)"
              aria-label="Magnify camera view"
              className="p-2 rounded-xl bg-[#090817]/80 backdrop-blur-md text-[#C4B5FD] hover:text-white border border-[#A855F7]/30 transition-all hover:bg-[#15172B] disabled:opacity-40"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            {/* Zoom Out */}
            <button
              onClick={() => setZoomLevel((z) => Math.max(1, +(z - 0.5).toFixed(1)))}
              disabled={zoomLevel <= 1}
              title="Zoom out"
              aria-label="Zoom out"
              className="p-2 rounded-xl bg-[#090817]/80 backdrop-blur-md text-[#C4B5FD] hover:text-white border border-[#A855F7]/30 transition-all hover:bg-[#15172B] disabled:opacity-40"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Reticle Guide Lines for Low-Vision centering */}
        <div className="absolute inset-0 pointer-events-none border border-white/5 m-8 rounded-xl flex items-center justify-center">
          <div className="w-16 h-16 border-2 border-[#A855F7]/40 rounded-lg pointer-events-none" />
        </div>
      </div>

      {/* Primary Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#0D1020]/90 border border-[#A855F7]/20">
        
        {/* Capture Snapshot Button */}
        <Button
          size="md"
          icon={<Camera className="w-4 h-4" />}
          onClick={handleCapture}
          className="shadow-glow-md"
        >
          Capture Frame for OCR & Analysis
        </Button>

        {/* Upload Button */}
        <Button
          size="md"
          variant="secondary"
          icon={<Upload className="w-4 h-4" />}
          onClick={() => fileInputRef.current?.click()}
        >
          Upload Image
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileUpload}
        />

        {/* Visual Assist Filter Selectors */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          <span className="text-[11px] text-[#9CA3AF] mr-1 hidden sm:inline">Assist Filter:</span>
          {(
            [
              { id: 'none', label: 'Normal' },
              { id: 'high-contrast', label: 'High Contrast' },
              { id: 'invert', label: 'Invert' },
              { id: 'edges', label: 'Edge Detection' },
              { id: 'brightness', label: 'Brighten' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              onClick={() => handleFilterSelect(f.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                activeFilter === f.id
                  ? 'bg-[#7C3AED] text-white border border-[#C4B5FD]/40'
                  : 'bg-[#15172B] text-[#9CA3AF] hover:text-[#C4B5FD] border border-transparent'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
