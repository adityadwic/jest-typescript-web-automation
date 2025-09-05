import { WebDriver } from 'selenium-webdriver';
import * as fs from 'fs';
import * as path from 'path';

export class TestReporter {
  private static reportData: any = {
    testSuite: 'Automation Exercise Tests',
    startTime: new Date().toISOString(),
    tests: [],
    screenshots: []
  };

  /**
   * Take screenshot and save to reports directory
   */
  static async takeScreenshot(driver: WebDriver, testName: string, step: string): Promise<string> {
    try {
      const screenshotsDir = path.join(process.cwd(), 'reports', 'screenshots');
      if (!fs.existsSync(screenshotsDir)) {
        fs.mkdirSync(screenshotsDir, { recursive: true });
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `${testName.replace(/\s+/g, '_')}_${step.replace(/\s+/g, '_')}_${timestamp}.png`;
      const filepath = path.join(screenshotsDir, filename);

      const screenshot = await driver.takeScreenshot();
      fs.writeFileSync(filepath, screenshot, 'base64');

      this.reportData.screenshots.push({
        testName,
        step,
        filename,
        timestamp: new Date().toISOString(),
        path: filepath
      });

      return filepath;
    } catch (error) {
      console.log(`⚠️  Failed to take screenshot for ${testName} - ${step}:`, error);
      return '';
    }
  }

  /**
   * Log test step with timestamp
   */
  static logStep(step: string, details?: string): void {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${step}${details ? ` - ${details}` : ''}`;
    
    console.log(`📝 ${step}`);
    
    this.reportData.tests.push({
      step,
      details,
      timestamp,
      status: 'info'
    });
  }

  /**
   * Log test success
   */
  static logSuccess(step: string, details?: string): void {
    const timestamp = new Date().toISOString();
    console.log(`✅ ${step}${details ? ` - ${details}` : ''}`);
    
    this.reportData.tests.push({
      step,
      details,
      timestamp,
      status: 'success'
    });
  }

  /**
   * Log test failure
   */
  static logFailure(step: string, error: any): void {
    const timestamp = new Date().toISOString();
    console.log(`❌ ${step} - Error: ${error.message || error}`);
    
    this.reportData.tests.push({
      step,
      error: error.message || error.toString(),
      timestamp,
      status: 'failure'
    });
  }

  /**
   * Generate final test report
   */
  static generateReport(): void {
    try {
      const reportsDir = path.join(process.cwd(), 'reports');
      if (!fs.existsSync(reportsDir)) {
        fs.mkdirSync(reportsDir, { recursive: true });
      }

      this.reportData.endTime = new Date().toISOString();
      this.reportData.duration = new Date(this.reportData.endTime).getTime() - 
                               new Date(this.reportData.startTime).getTime();

      const reportPath = path.join(reportsDir, 'detailed-test-report.json');
      fs.writeFileSync(reportPath, JSON.stringify(this.reportData, null, 2));

      console.log(`📊 Detailed test report saved to: ${reportPath}`);
    } catch (error) {
      console.log('⚠️  Failed to generate detailed report:', error);
    }
  }

  /**
   * Generate HTML summary report
   */
  static generateHtmlSummary(): void {
    try {
      const reportsDir = path.join(process.cwd(), 'reports');
      const htmlContent = this.generateHtmlContent();
      
      fs.writeFileSync(path.join(reportsDir, 'test-summary.html'), htmlContent);
      console.log('📄 HTML summary report generated: ./reports/test-summary.html');
    } catch (error) {
      console.log('⚠️  Failed to generate HTML summary:', error);
    }
  }

  private static generateHtmlContent(): string {
    const successCount = this.reportData.tests.filter((t: any) => t.status === 'success').length;
    const failureCount = this.reportData.tests.filter((t: any) => t.status === 'failure').length;
    const infoCount = this.reportData.tests.filter((t: any) => t.status === 'info').length;
    const totalCount = this.reportData.tests.length;
    const completedCount = successCount + infoCount; // Count both success and info as completed

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Automation Exercise Test Summary</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; }
        .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; padding: 30px; }
        .stat-card { background: #f8f9fa; border-radius: 8px; padding: 20px; text-align: center; border-left: 4px solid #007bff; }
        .stat-number { font-size: 2em; font-weight: bold; color: #333; }
        .stat-label { color: #666; margin-top: 5px; }
        .success { border-left-color: #28a745; }
        .failure { border-left-color: #dc3545; }
        .completed { border-left-color: #17a2b8; }
        .tests-list { padding: 0 30px 30px; }
        .test-item { display: flex; align-items: center; padding: 15px; margin: 10px 0; border-radius: 8px; background: #f8f9fa; }
        .test-success { background: #d4edda; border-left: 4px solid #28a745; }
        .test-failure { background: #f8d7da; border-left: 4px solid #dc3545; }
        .test-info { background: #d1ecf1; border-left: 4px solid #17a2b8; }
        .icon { margin-right: 15px; font-size: 1.2em; }
        .timestamp { color: #666; font-size: 0.9em; margin-left: auto; }
        .stats-summary { background: #e9ecef; padding: 15px; border-radius: 8px; margin: 20px 30px; }
        .stats-summary h3 { margin: 0 0 10px 0; color: #495057; }
        .stats-summary p { margin: 5px 0; color: #6c757d; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🧪 Jest Test Execution Report</h1>
            <p>Generated on ${new Date().toLocaleString()}</p>
        </div>
        
        <div class="stats">
            <div class="stat-card">
                <div class="stat-number">${totalCount}</div>
                <div class="stat-label">Total Steps</div>
            </div>
            <div class="stat-card completed">
                <div class="stat-number">${completedCount}</div>
                <div class="stat-label">Completed</div>
            </div>
            <div class="stat-card success">
                <div class="stat-number">${successCount}</div>
                <div class="stat-label">Verified</div>
            </div>
            <div class="stat-card failure">
                <div class="stat-number">${failureCount}</div>
                <div class="stat-label">Failed</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${Math.round((this.reportData.duration || 0) / 1000)}s</div>
                <div class="stat-label">Duration</div>
            </div>
        </div>

        <div class="stats-summary">
            <h3>📊 Execution Summary</h3>
            <p><strong>🎯 Success Rate:</strong> ${totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}% (${completedCount}/${totalCount} steps completed)</p>
            <p><strong>✅ Verification Rate:</strong> ${totalCount > 0 ? Math.round((successCount / totalCount) * 100) : 0}% (${successCount}/${totalCount} steps with assertions)</p>
            <p><strong>📋 Step Breakdown:</strong> ${infoCount} execution steps, ${successCount} verification steps, ${failureCount} failed steps</p>
        </div>
        
        <div class="tests-list">
            <h2>📋 Test Steps</h2>
            ${this.reportData.tests.map((test: any, index: number) => `
                <div class="test-item test-${test.status}">
                    <span class="icon">${test.status === 'success' ? '✅' : test.status === 'failure' ? '❌' : 'ℹ️'}</span>
                    <div>
                        <strong>Step ${index + 1}:</strong> ${test.step}
                        ${test.details ? `<br><small>${test.details}</small>` : ''}
                        ${test.error ? `<br><small style="color: #dc3545;">Error: ${test.error}</small>` : ''}
                    </div>
                    <span class="timestamp">${new Date(test.timestamp).toLocaleTimeString()}</span>
                </div>
            `).join('')}
        </div>
    </div>
</body>
</html>`;
  }
}
