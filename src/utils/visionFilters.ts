// Vision Filters and Canvas Image Processing Utilities
import { VisionFilter } from '../types';

export function applyVisionFilter(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  filter: VisionFilter
) {
  if (filter === 'none') return;

  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  switch (filter) {
    case 'grayscale': {
      for (let i = 0; i < data.length; i += 4) {
        const avg = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        data[i] = avg;
        data[i + 1] = avg;
        data[i + 2] = avg;
      }
      break;
    }
    case 'high-contrast': {
      const factor = (259 * (128 + 255)) / (255 * (259 - 128)); // High contrast boost
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, Math.max(0, factor * (data[i] - 128) + 128));
        data[i + 1] = Math.min(255, Math.max(0, factor * (data[i + 1] - 128) + 128));
        data[i + 2] = Math.min(255, Math.max(0, factor * (data[i + 2] - 128) + 128));
      }
      break;
    }
    case 'invert': {
      for (let i = 0; i < data.length; i += 4) {
        data[i] = 255 - data[i];
        data[i + 1] = 255 - data[i + 1];
        data[i + 2] = 255 - data[i + 2];
      }
      break;
    }
    case 'brightness': {
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, data[i] + 45);
        data[i + 1] = Math.min(255, data[i + 1] + 45);
        data[i + 2] = Math.min(255, data[i + 2] + 45);
      }
      break;
    }
    case 'edges': {
      // Sobel Edge Detection kernel
      const gray = new Uint8ClampedArray(width * height);
      for (let i = 0, j = 0; i < data.length; i += 4, j++) {
        gray[j] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      }

      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const idx = y * width + x;
          const gx =
            -1 * gray[(y - 1) * width + (x - 1)] +
            1 * gray[(y - 1) * width + (x + 1)] +
            -2 * gray[y * width + (x - 1)] +
            2 * gray[y * width + (x + 1)] +
            -1 * gray[(y + 1) * width + (x - 1)] +
            1 * gray[(y + 1) * width + (x + 1)];

          const gy =
            -1 * gray[(y - 1) * width + (x - 1)] +
            -2 * gray[(y - 1) * width + x] +
            -1 * gray[(y - 1) * width + (x + 1)] +
            1 * gray[(y + 1) * width + (x - 1)] +
            2 * gray[(y + 1) * width + x] +
            1 * gray[(y + 1) * width + (x + 1)];

          const mag = Math.min(255, Math.sqrt(gx * gx + gy * gy));
          const p = idx * 4;
          data[p] = mag > 50 ? 196 : 9;       // R: glowing purple edge on dark
          data[p + 1] = mag > 50 ? 181 : 8;   // G
          data[p + 2] = mag > 50 ? 253 : 23;  // B
        }
      }
      break;
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

// Helper to capture a frame from video element to high-res data URL
export function captureVideoFrame(videoEl: HTMLVideoElement): { dataUrl: string; blobPromise: Promise<Blob | null> } | null {
  if (!videoEl || videoEl.videoWidth === 0) return null;

  const canvas = document.createElement('canvas');
  canvas.width = videoEl.videoWidth;
  canvas.height = videoEl.videoHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL('image/jpeg', 0.92);

  const blobPromise = new Promise<Blob | null>((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/jpeg', 0.92);
  });

  return { dataUrl, blobPromise };
}
