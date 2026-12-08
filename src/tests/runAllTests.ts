import { runSignRecognitionTests } from './aiAuditTest';
import { runVisionObjectDetectionTests } from './visionAuditTest';

async function main() {
  console.log('STARTING VERA COMPREHENSIVE AI VERIFICATION SUITE\n');

  const signResult = runSignRecognitionTests();
  const visionResult = await runVisionObjectDetectionTests();

  const totalPassed = signResult.passedCount + visionResult.passedCount;
  const totalTests = signResult.totalCount + visionResult.totalCount;

  console.log('\n========================================================');
  console.log(`ALL TESTS COMPLETED: ${totalPassed} / ${totalTests} PASSED`);
  console.log('========================================================\n');

  if (totalPassed === totalTests) {
    process.exit(0);
  } else {
    process.exit(1);
  }
}

main().catch((e) => {
  console.error('Fatal test error:', e);
  process.exit(1);
});
