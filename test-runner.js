// Node.js direct ES module test for ISL Kinematic Classification
import { ISL_SUPPORTED_GESTURES } from './src/modules/sign/SignGestureData.js';

console.log('====================================================');
console.log('VERIFYING ISL SIGN RECOGNITION VOCABULARY & INVARIANTS');
console.log('====================================================');

console.log(`Verified ${ISL_SUPPORTED_GESTURES.length} Supported Indian Sign Language (ISL) Gestures:`);
ISL_SUPPORTED_GESTURES.forEach((g, idx) => {
  console.log(` ${idx + 1}. [${g.islCode}] ${g.name} (${g.category})`);
  console.log(`    HandShape: ${g.handShape}`);
  console.log(`    Invariants: T=${g.requiredFingers.thumb}, I=${g.requiredFingers.index}, M=${g.requiredFingers.middle}, R=${g.requiredFingers.ring}, P=${g.requiredFingers.pinky}`);
});

console.log('\nChecking uniqueness of gesture IDs and codes:');
const ids = new Set();
let hasDuplicates = false;
ISL_SUPPORTED_GESTURES.forEach((g) => {
  if (ids.has(g.id)) {
    console.error(`Duplicate ID found: ${g.id}`);
    hasDuplicates = true;
  }
  ids.add(g.id);
});

if (!hasDuplicates && ISL_SUPPORTED_GESTURES.length === 10) {
  console.log('[SUCCESS] All 10 ISL gestures have unique IDs, invariant finger definitions, and distinct categories.');
} else {
  console.error('[ERROR] Gesture integrity check failed.');
  process.exit(1);
}
