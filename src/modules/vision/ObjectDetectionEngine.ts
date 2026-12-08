import * as tf from '@tensorflow/tfjs';
import * as cocoSsd from '@tensorflow-models/coco-ssd';
import { DetectedObject, VisionDebugInfo } from '../../types';

// Pretrained COCO-SSD model reference singleton
let cocoModel: cocoSsd.ObjectDetection | null = null;
let isLoadingModel = false;
let modelLoadError: string | null = null;
let isInferring = false;

// Category mapping helper for COCO classes
function getCategoryForCOCOClass(className: string): string {
  const personClasses = ['person'];
  const electronics = ['cell phone', 'laptop', 'mouse', 'remote', 'keyboard', 'tv', 'microwave', 'oven', 'toaster', 'refrigerator'];
  const indoorFurniture = ['chair', 'couch', 'potted plant', 'bed', 'dining table', 'toilet', 'sink', 'clock', 'vase'];
  const tableware = ['bottle', 'wine glass', 'cup', 'fork', 'knife', 'spoon', 'bowl'];
  const personalItems = ['backpack', 'umbrella', 'handbag', 'tie', 'suitcase', 'book', 'scissors', 'hair drier', 'toothbrush'];
  const food = ['banana', 'apple', 'sandwich', 'orange', 'broccoli', 'carrot', 'hot dog', 'pizza', 'donut', 'cake'];
  const vehicles = ['bicycle', 'car', 'motorcycle', 'airplane', 'bus', 'train', 'truck', 'boat'];
  const animals = ['bird', 'cat', 'dog', 'horse', 'sheep', 'cow', 'elephant', 'bear', 'zebra', 'giraffe'];

  if (personClasses.includes(className)) return 'Person';
  if (electronics.includes(className)) return 'Electronics';
  if (indoorFurniture.includes(className)) return 'Furniture';
  if (tableware.includes(className)) return 'Tableware & Kitchen';
  if (personalItems.includes(className)) return 'Personal Items';
  if (food.includes(className)) return 'Food';
  if (vehicles.includes(className)) return 'Vehicle';
  if (animals.includes(className)) return 'Animal';
  return 'Object';
}

/**
 * Initializes and caches the genuine pretrained COCO-SSD model in the browser.
 */
export async function loadObjectDetectionModel(): Promise<{
  model: cocoSsd.ObjectDetection | null;
  error: string | null;
}> {
  if (cocoModel) {
    return { model: cocoModel, error: null };
  }

  if (isLoadingModel) {
    // Wait for ongoing load
    while (isLoadingModel) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    return { model: cocoModel, error: modelLoadError };
  }

  isLoadingModel = true;
  modelLoadError = null;

  try {
    // Initialize TensorFlow.js backend (WebGL preferred for GPU speed, fallback to CPU)
    await tf.ready();
    const activeBackend = tf.getBackend();
    console.info(`[VERA Vision] TensorFlow.js initialized with backend: ${activeBackend}`);

    // Load MobileNet v2 based COCO-SSD model
    cocoModel = await cocoSsd.load({
      base: 'lite_mobilenet_v2', // Lightweight and fast for browser deployment
    });

    console.info('[VERA Vision] Pretrained COCO-SSD object detection model loaded successfully.');
    isLoadingModel = false;
    return { model: cocoModel, error: null };
  } catch (err: any) {
    console.error('[VERA Vision] Failed to load COCO-SSD model:', err);
    modelLoadError = err?.message || 'Failed to initialize TensorFlow.js COCO-SSD model.';
    isLoadingModel = false;
    return { model: null, error: modelLoadError };
  }
}

export interface DetectionResult {
  objects: DetectedObject[];
  sceneDescription: string;
  debugInfo: VisionDebugInfo;
}

/**
 * Performs genuine ML object detection on a real image element, video stream, or canvas.
 */
export async function detectObjects(
  input: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement,
  confidenceThreshold: number = 0.5
): Promise<DetectionResult> {
  const startTime = performance.now();

  const debugBase: VisionDebugInfo = {
    modelName: 'COCO-SSD (Lite MobileNet v2)',
    backend: tf.getBackend() || 'unknown',
    modelLoaded: !!cocoModel,
    modelLoading: isLoadingModel,
    modelError: modelLoadError,
    inferenceStatus: 'running',
    inferenceTimeMs: 0,
    rawPredictionsCount: 0,
    confidenceThreshold,
    rawPredictions: [],
    cameraStatus: 'streaming',
    inputResolution: {
      width: (input as any).videoWidth || input.width || 0,
      height: (input as any).videoHeight || input.height || 0,
    },
  };

  // Prevent overlapping inference loops
  if (isInferring) {
    return {
      objects: [],
      sceneDescription: 'Inference currently in progress. Please wait...',
      debugInfo: { ...debugBase, inferenceStatus: 'running' },
    };
  }

  // Ensure model is loaded
  if (!cocoModel) {
    const { model, error } = await loadObjectDetectionModel();
    if (!model || error) {
      return {
        objects: [],
        sceneDescription: 'AI Object detection model is loading or encountered an initialization error.',
        debugInfo: {
          ...debugBase,
          modelLoaded: false,
          modelError: error,
          inferenceStatus: 'error',
          inferenceTimeMs: Math.round(performance.now() - startTime),
        },
      };
    }
  }

  isInferring = true;

  try {
    const inputWidth = (input as any).videoWidth || input.width || 640;
    const inputHeight = (input as any).videoHeight || input.height || 480;

    // Run real inference on input pixels
    // cocoModel.detect(input, maxNumBoxes, minScore)
    const predictions = await cocoModel!.detect(input, 20, confidenceThreshold);
    const inferenceTimeMs = Math.round(performance.now() - startTime);

    const rawPredictions = predictions.map((p) => ({
      class: p.class,
      score: p.score,
      bbox: p.bbox,
    }));

    // Filter and format genuine detections
    const objects: DetectedObject[] = predictions
      .filter((p) => p.score >= confidenceThreshold)
      .map((p, idx) => {
        const [x, y, w, h] = p.bbox;

        // Bounding box in relative [0, 1] coordinates
        const relX = Math.max(0, Math.min(1, x / inputWidth));
        const relY = Math.max(0, Math.min(1, y / inputHeight));
        const relW = Math.max(0, Math.min(1, w / inputWidth));
        const relH = Math.max(0, Math.min(1, h / inputHeight));

        const confPct = Math.round(p.score * 100);
        const category = getCategoryForCOCOClass(p.class);

        return {
          id: `det-${idx}-${p.class}`,
          label: p.class.charAt(0).toUpperCase() + p.class.slice(1),
          confidence: confPct,
          rawScore: p.score,
          bbox: { x: relX, y: relY, width: relW, height: relH },
          pixelBbox: [x, y, w, h],
          category,
          description: `Identified ${p.class} with ${confPct}% model confidence.`,
        };
      });

    // Honest scene description based entirely on model output
    let sceneDescription = '';
    if (objects.length === 0) {
      sceneDescription = 'No confidently recognized objects were detected. Try changing the angle, lighting or distance.';
    } else {
      const summaryItems = objects.map((o) => `${o.label} (${o.confidence}%)`).join(', ');
      sceneDescription = `Visual analysis detected ${objects.length} ${
        objects.length === 1 ? 'object' : 'objects'
      }: ${summaryItems}.`;
    }

    const debugInfo: VisionDebugInfo = {
      ...debugBase,
      modelLoaded: true,
      modelLoading: false,
      modelError: null,
      inferenceStatus: objects.length > 0 ? 'success' : 'empty',
      inferenceTimeMs,
      rawPredictionsCount: predictions.length,
      rawPredictions,
      inputResolution: { width: inputWidth, height: inputHeight },
    };

    return { objects, sceneDescription, debugInfo };
  } catch (err: any) {
    console.error('[VERA Vision] Object detection inference error:', err);
    return {
      objects: [],
      sceneDescription: 'An error occurred during neural inference: ' + (err?.message || 'Unknown error'),
      debugInfo: {
        ...debugBase,
        inferenceStatus: 'error',
        modelError: err?.message || 'Inference error',
        inferenceTimeMs: Math.round(performance.now() - startTime),
      },
    };
  } finally {
    isInferring = false;
  }
}

/**
 * Draws genuine bounding boxes and confidence labels on a display canvas overlay.
 */
export function drawObjectBoundingBoxes(
  ctx: CanvasRenderingContext2D,
  objects: DetectedObject[],
  canvasWidth: number,
  canvasHeight: number,
  selectedId?: string
) {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  objects.forEach((obj) => {
    const isSelected = obj.id === selectedId;
    const x = obj.bbox.x * canvasWidth;
    const y = obj.bbox.y * canvasHeight;
    const w = obj.bbox.width * canvasWidth;
    const h = obj.bbox.height * canvasHeight;

    // Outer glow
    ctx.shadowColor = isSelected ? '#C4B5FD' : '#A855F7';
    ctx.shadowBlur = isSelected ? 16 : 8;

    // Bounding Box stroke
    ctx.strokeStyle = isSelected ? '#C4B5FD' : '#A855F7';
    ctx.lineWidth = isSelected ? 3 : 2;
    ctx.strokeRect(x, y, w, h);

    // Corner brackets for futuristic aesthetic
    const bracketLen = Math.min(16, Math.min(w, h) / 3);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#FFFFFF';

    // Top-left corner
    ctx.beginPath();
    ctx.moveTo(x, y + bracketLen);
    ctx.lineTo(x, y);
    ctx.lineTo(x + bracketLen, y);
    ctx.stroke();

    // Top-right corner
    ctx.beginPath();
    ctx.moveTo(x + w - bracketLen, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + bracketLen);
    ctx.stroke();

    // Reset shadow
    ctx.shadowBlur = 0;

    // Label banner
    const labelText = `${obj.label} ${obj.confidence}%`;
    ctx.font = 'bold 12px Inter, sans-serif';
    const textWidth = ctx.measureText(labelText).width;
    const bannerHeight = 22;
    const bannerY = Math.max(0, y - bannerHeight);

    ctx.fillStyle = isSelected ? 'rgba(124, 58, 237, 0.95)' : 'rgba(13, 16, 32, 0.88)';
    ctx.fillRect(x, bannerY, textWidth + 16, bannerHeight);

    ctx.strokeStyle = isSelected ? '#C4B5FD' : '#A855F7';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, bannerY, textWidth + 16, bannerHeight);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(labelText, x + 8, bannerY + 15);
  });
}
