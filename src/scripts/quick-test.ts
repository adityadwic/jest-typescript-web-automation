import { WebDriverManager } from '../config/webdriver.manager';
import { HomePage } from '../pages/home.page';

async function quickTest() {
  console.log('🚀 Starting quick verification test...');
  
  try {
    // Initialize WebDriver
    const driver = await WebDriverManager.createDriver();
    const homePage = new HomePage(driver);
    
    console.log('✅ WebDriver initialized successfully');
    
    // Navigate to home page
    await homePage.navigateToHomePage();
    console.log('✅ Navigated to Automation Exercise website');
    
    // Check if home page is visible
    const isVisible = await homePage.isHomePageVisible();
    console.log(`✅ Home page visibility check: ${isVisible ? 'PASSED' : 'FAILED'}`);
    
    // Get page title
    const title = await homePage.getPageTitle();
    console.log(`✅ Page title: "${title}"`);
    
    console.log('🎉 Quick test completed successfully!');
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    // Clean up
    await WebDriverManager.quitDriver();
    console.log('✅ WebDriver closed');
  }
}

// Run the test
quickTest().catch(console.error);
