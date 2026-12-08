import { runSignRecognitionTests } from './aiAuditTest';

const result = runSignRecognitionTests();
if (result.passedCount === result.totalCount) {
  console.log('[SUCCESS] All ISL Sign Recognition Kinematic Invariant Tests Passed Perfectly!');
  process.exit(0);
} else {
  console.error('[ERROR] Some tests failed.');
  process.exit(1);
}
