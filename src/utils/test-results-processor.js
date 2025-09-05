const fs = require('fs');
const path = require('path');

module.exports = (results) => {
  // Create reports directory if it doesn't exist
  const reportsDir = path.join(process.cwd(), 'reports');
  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
  }

  // Enhanced test results summary
  const summary = {
    timestamp: new Date().toISOString(),
    testRun: {
      totalTests: results.numTotalTests,
      passedTests: results.numPassedTests,
      failedTests: results.numFailedTests,
      skippedTests: results.numPendingTests,
      duration: results.testResults.reduce((total, result) => total + (result.perfStats?.end - result.perfStats?.start || 0), 0),
      success: results.success
    },
    coverage: results.coverageMap ? {
      statements: results.coverageMap.getCoverageSummary().statements,
      branches: results.coverageMap.getCoverageSummary().branches,
      functions: results.coverageMap.getCoverageSummary().functions,
      lines: results.coverageMap.getCoverageSummary().lines
    } : null,
    testSuites: results.testResults.map(suite => ({
      name: suite.testFilePath.split('/').pop(),
      path: suite.testFilePath,
      duration: suite.perfStats?.end - suite.perfStats?.start || 0,
      tests: suite.testResults.map(test => ({
        name: test.title,
        status: test.status,
        duration: test.duration || 0,
        failureMessages: test.failureMessages
      }))
    }))
  };

  // Write detailed JSON report
  fs.writeFileSync(
    path.join(reportsDir, 'test-results.json'),
    JSON.stringify(summary, null, 2)
  );

  // Write simple summary for CI/CD
  const simpleSummary = {
    success: results.success,
    totalTests: results.numTotalTests,
    passedTests: results.numPassedTests,
    failedTests: results.numFailedTests,
    duration: Math.round(summary.testRun.duration / 1000) + 's'
  };

  fs.writeFileSync(
    path.join(reportsDir, 'summary.json'),
    JSON.stringify(simpleSummary, null, 2)
  );

  return results;
};
