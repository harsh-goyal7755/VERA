/**
 * Automated Verification & Audit Test Suite for VERA AI Vision & ISL Sign Recognition
 */
import { ISL_SUPPORTED_GESTURES } from '../modules/sign/SignGestureData';
import { ISLSignRecognitionEngine, HandLandmarks21, Point3D } from '../modules/sign/SignGestureEngine';

// Helper to synthesize 21 landmarks with specific finger extension states
function createSyntheticLandmarks(config: {
  thumb: 'extended' | 'curled' | 'upright' | 'downward';
  index: 'extended' | 'curled';
  middle: 'extended' | 'curled';
  ring: 'extended' | 'curled';
  pinky: 'extended' | 'curled';
}): HandLandmarks21 {
  const wrist: Point3D = { x: 200, y: 350, z: 0 };
  const raw: Point3D[] = [];
  raw[0] = wrist;

  // Thumb
  raw[1] = { x: 170, y: 320, z: 0 };
  raw[2] = { x: 150, y: 300, z: 0 };
  raw[3] = { x: 130, y: 280, z: 0 };
  if (config.thumb === 'upright') {
    raw[4] = { x: 150, y: 200, z: 0 }; // Thumb tip pointing UP
  } else if (config.thumb === 'downward') {
    raw[4] = { x: 150, y: 420, z: 0 }; // Thumb tip pointing DOWN
  } else if (config.thumb === 'extended') {
    raw[4] = { x: 80, y: 260, z: 0 }; // Thumb tip extended sideways
  } else {
    raw[4] = { x: 170, y: 290, z: 0 }; // Thumb curled over palm
  }

  // Helper for 4 fingers
  const createFinger = (
    baseX: number,
    baseY: number,
    isExtended: boolean,
    startIdx: number
  ) => {
    raw[startIdx] = { x: baseX, y: 250, z: 0 }; // MCP
    raw[startIdx + 1] = { x: baseX, y: 200, z: 0 }; // PIP
    raw[startIdx + 2] = { x: baseX, y: 160, z: 0 }; // DIP
    if (isExtended) {
      raw[startIdx + 3] = { x: baseX, y: 110, z: 0 }; // Tip extended UP
    } else {
      raw[startIdx + 3] = { x: baseX, y: 230, z: 0 }; // Tip curled DOWN toward wrist
    }
  };

  createFinger(170, 250, config.index === 'extended', 5);
  createFinger(200, 250, config.middle === 'extended', 9);
  createFinger(230, 250, config.ring === 'extended', 13);
  createFinger(260, 250, config.pinky === 'extended', 17);

  return {
    wrist: raw[0],
    thumbCmc: raw[1],
    thumbMcp: raw[2],
    thumbIp: raw[3],
    thumbTip: raw[4],
    indexMcp: raw[5],
    indexPip: raw[6],
    indexDip: raw[7],
    indexTip: raw[8],
    middleMcp: raw[9],
    middlePip: raw[10],
    middleDip: raw[11],
    middleTip: raw[12],
    ringMcp: raw[13],
    ringPip: raw[14],
    ringDip: raw[15],
    ringTip: raw[16],
    pinkyMcp: raw[17],
    pinkyPip: raw[18],
    pinkyDip: raw[19],
    pinkyTip: raw[20],
    rawPoints: raw,
    bbox: { x: 80, y: 110, width: 200, height: 260 },
  };
}

export function runSignRecognitionTests() {
  console.log('====================================================');
  console.log('RUNNING TEST SUITE: ISL Sign Recognition Kinematics');
  console.log('====================================================');

  const engine = new ISLSignRecognitionEngine();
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

  // Test 1: Supported vocabulary count
  assert(
    'ISL Vocabulary is strictly limited and defined to 10 unambiguous gestures',
    ISL_SUPPORTED_GESTURES.length === 10,
    `Found ${ISL_SUPPORTED_GESTURES.length} signs`
  );

  // Test 2: ISL 1 (Ek / Number One)
  const isl1Landmarks = createSyntheticLandmarks({
    thumb: 'curled',
    index: 'extended',
    middle: 'curled',
    ring: 'curled',
    pinky: 'curled',
  });
  // Simulate 5 frames for temporal stability
  let res: any = null;
  for (let f = 0; f < 5; f++) {
    res = (engine as any).classifyISLGesture(
      (engine as any).analyzeFingerStates(isl1Landmarks),
      isl1Landmarks
    );
  }
  assert('ISL 1 classified accurately', res.candidate?.id === 'isl-1', `Result: ${res.candidate?.id}`);
  assert('ISL 1 genuine confidence >= 90%', res.confidence >= 90, `Confidence: ${res.confidence}%`);

  // Test 3: ISL 2 (Do / Number Two / V-shape)
  const isl2Landmarks = createSyntheticLandmarks({
    thumb: 'curled',
    index: 'extended',
    middle: 'extended',
    ring: 'curled',
    pinky: 'curled',
  });
  const res2 = (engine as any).classifyISLGesture(
    (engine as any).analyzeFingerStates(isl2Landmarks),
    isl2Landmarks
  );
  assert('ISL 2 classified accurately', res2.candidate?.id === 'isl-2', `Result: ${res2.candidate?.id}`);

  // Test 4: ISL 5 (Namaste / Open Palm)
  const isl5Landmarks = createSyntheticLandmarks({
    thumb: 'extended',
    index: 'extended',
    middle: 'extended',
    ring: 'extended',
    pinky: 'extended',
  });
  const res5 = (engine as any).classifyISLGesture(
    (engine as any).analyzeFingerStates(isl5Landmarks),
    isl5Landmarks
  );
  assert('ISL 5 (Namaste/Open Palm) classified accurately', res5.candidate?.id === 'isl-5', `Result: ${res5.candidate?.id}`);

  // Test 5: ISL L (Letter L)
  const islLmarks = createSyntheticLandmarks({
    thumb: 'extended',
    index: 'extended',
    middle: 'curled',
    ring: 'curled',
    pinky: 'curled',
  });
  const resL = (engine as any).classifyISLGesture(
    (engine as any).analyzeFingerStates(islLmarks),
    islLmarks
  );
  assert('ISL L classified accurately', resL.candidate?.id === 'isl-l', `Result: ${resL.candidate?.id}`);

  // Test 6: ISL Good (Thumbs Up)
  const islGoodMarks = createSyntheticLandmarks({
    thumb: 'upright',
    index: 'curled',
    middle: 'curled',
    ring: 'curled',
    pinky: 'curled',
  });
  const resGood = (engine as any).classifyISLGesture(
    (engine as any).analyzeFingerStates(islGoodMarks),
    islGoodMarks
  );
  assert('ISL Good (Thumbs Up) classified accurately', resGood.candidate?.id === 'isl-good', `Result: ${resGood.candidate?.id}`);

  // Test 7: ISL Bad (Thumbs Down)
  const islBadMarks = createSyntheticLandmarks({
    thumb: 'downward',
    index: 'curled',
    middle: 'curled',
    ring: 'curled',
    pinky: 'curled',
  });
  const resBad = (engine as any).classifyISLGesture(
    (engine as any).analyzeFingerStates(islBadMarks),
    islBadMarks
  );
  assert('ISL Bad (Thumbs Down) classified accurately', resBad.candidate?.id === 'isl-bad', `Result: ${resBad.candidate?.id}`);

  // Test 8: ISL Call Me
  const islCallMarks = createSyntheticLandmarks({
    thumb: 'extended',
    index: 'curled',
    middle: 'curled',
    ring: 'curled',
    pinky: 'extended',
  });
  const resCall = (engine as any).classifyISLGesture(
    (engine as any).analyzeFingerStates(islCallMarks),
    islCallMarks
  );
  assert('ISL Call Me classified accurately', resCall.candidate?.id === 'isl-call', `Result: ${resCall.candidate?.id}`);

  // CRITICAL TEST 9: UNSUPPORTED / ARBITRARY GESTURE REJECTION TEST
  // Random gesture: Thumb + Ring finger extended, Index/Middle/Pinky curled
  const unsupportedMarks1 = createSyntheticLandmarks({
    thumb: 'extended',
    index: 'curled',
    middle: 'curled',
    ring: 'extended',
    pinky: 'curled',
  });
  const resUnsupported1 = (engine as any).classifyISLGesture(
    (engine as any).analyzeFingerStates(unsupportedMarks1),
    unsupportedMarks1
  );
  assert(
    'STRICT REJECTION: Arbitrary gesture (Thumb + Ring extended) is rejected and NOT falsely classified',
    resUnsupported1.candidate === null && resUnsupported1.confidence === 0,
    `Candidate returned: ${resUnsupported1.candidate?.name}`
  );

  // Random gesture 2: Middle finger only extended
  const unsupportedMarks2 = createSyntheticLandmarks({
    thumb: 'curled',
    index: 'curled',
    middle: 'extended',
    ring: 'curled',
    pinky: 'curled',
  });
  const resUnsupported2 = (engine as any).classifyISLGesture(
    (engine as any).analyzeFingerStates(unsupportedMarks2),
    unsupportedMarks2
  );
  assert(
    'STRICT REJECTION: Middle finger only is rejected and NOT falsely classified',
    resUnsupported2.candidate === null && resUnsupported2.confidence === 0,
    `Candidate returned: ${resUnsupported2.candidate?.name}`
  );

  console.log(`\nTEST RESULTS: ${passedCount} / ${totalCount} tests passed.`);
  return { passedCount, totalCount };
}
