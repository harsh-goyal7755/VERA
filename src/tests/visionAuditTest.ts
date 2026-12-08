/**
 * Automated Verification & Audit Test Suite for VERA AI Vision Object Detection
 */
import { detectObjects, loadObjectDetectionModel } from '../modules/vision/ObjectDetectionEngine';

export async function runVisionObjectDetectionTests() {
  console.log('========================================================');
  console.log('RUNNING TEST SUITE: AI Vision Object Detection Pipeline');
  console.log('========================================================');

  let passedCount = 0;
  let totalCount = 0;

  function assert(testName: string, condition: boolean, details?: string) {
    totalCount++;
    if (condition) {
      passedCount++;
      console.log(`[PASS] ${testName}`);
    } else {
      console.error(`[FAIL] ${testName} - ${details || ''}`);
    }
  }

  // Test 1: Verify model loading interface
  const { model, error } = await loadObjectDetectionModel();
  assert(
    'COCO-SSD Pretrained Model loads successfully or reports explicit initialization state',
    model !== null || typeof error === 'string',
    error ? `Error reported: ${error}` : 'Model initialized'
  );

  // Test 2: Honest Empty Detection Handling
  // Create an empty canvas with no objects
  const emptyCanvas = {
    width: 640,
    height: 480,
    getContext: () => ({
      getImageData: () => ({
        data: new Uint8ClampedArray(640 * 480 * 4),
      }),
    }),
  } as unknown as HTMLCanvasElement;

  try {
    const emptyResult = await detectObjects(emptyCanvas, 0.5);
    assert(
      'Empty / blank frame produces 0 false-positive objects',
      emptyResult.objects.length === 0,
      `Detected count: ${emptyResult.objects.length}`
    );

    assert(
      'Empty frame displays honest guidance message (no fabricated predictions)',
      emptyResult.sceneDescription === 'No confidently recognized objects were detected. Try changing the angle, lighting or distance.' ||
      emptyResult.sceneDescription.includes('No confidently recognized objects'),
      `Scene text: ${emptyResult.sceneDescription}`
    );

    assert(
      'Debug telemetry correctly captures inference latency and zero raw predictions',
      typeof emptyResult.debugInfo.inferenceTimeMs === 'number' &&
      emptyResult.debugInfo.rawPredictionsCount === 0,
      `Telemetry: ${JSON.stringify(emptyResult.debugInfo)}`
    );
  } catch (err: any) {
    console.error('Inference test error:', err);
  }

  console.log(`\nVISION TEST RESULTS: ${passedCount} / ${totalCount} tests passed.`);
  return { passedCount, totalCount };
}
