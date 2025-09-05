// Jest setup file for global test configuration
import { WebDriver } from 'selenium-webdriver';

declare global {
  var driver: WebDriver;
}

// Global test timeout
jest.setTimeout(60000);

// Test environment information
const testEnv = {
  startTime: new Date(),
  testResults: [] as any[]
};

// Setup before all tests
beforeAll(async () => {
  console.log('🚀 Starting Automation Exercise Test Suite');
  console.log('==========================================');
  console.log(`📅 Start Time: ${testEnv.startTime.toLocaleString()}`);
  console.log(`🖥️  Platform: ${process.platform}`);
  console.log(`🔧 Node.js: ${process.version}`);
  console.log('==========================================\n');
});

// Setup before each test
beforeEach(() => {
  const testName = expect.getState().currentTestName || 'Unknown Test';
  console.log(`\n🧪 Starting Test: ${testName}`);
  console.log('─'.repeat(50));
});

// Cleanup after each test
afterEach(() => {
  const testName = expect.getState().currentTestName || 'Unknown Test';
  console.log('─'.repeat(50));
  console.log(`✅ Completed Test: ${testName}\n`);
});

// Cleanup after all tests
afterAll(async () => {
  const endTime = new Date();
  const duration = endTime.getTime() - testEnv.startTime.getTime();
  
  console.log('\n==========================================');
  console.log('🏁 Test Suite Completed');
  console.log('==========================================');
  console.log(`📅 End Time: ${endTime.toLocaleString()}`);
  console.log(`⏱️  Total Duration: ${Math.round(duration / 1000)}s`);
  console.log(`📊 Reports Location: ./reports/`);
  console.log('==========================================');
});
