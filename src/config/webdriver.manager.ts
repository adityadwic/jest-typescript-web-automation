import { Builder, WebDriver, Capabilities, until, By } from 'selenium-webdriver';
import * as chrome from 'selenium-webdriver/chrome';

export class WebDriverManager {
  private static driver: WebDriver;

  /**
   * Creates and configures Chrome WebDriver with optimal settings for automation
   */
  public static async createDriver(): Promise<WebDriver> {
    if (this.driver) {
      return this.driver;
    }

    const chromeOptions = new chrome.Options();
    
    // Chrome options for macOS
    chromeOptions.addArguments(
      '--disable-web-security',
      '--disable-features=VizDisplayCompositor',
      '--disable-extensions',
      '--disable-plugins',
      '--disable-images',
      '--disable-default-apps',
      '--disable-background-timer-throttling',
      '--disable-backgrounding-occluded-windows',
      '--disable-renderer-backgrounding',
      '--disable-background-networking',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--window-size=1920,1080',
      '--start-maximized'
    );

    this.driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(chromeOptions)
      .build();

    // Set implicit wait
    await this.driver.manage().setTimeouts({ implicit: 10000 });

    return this.driver;
  }

  /**
   * Closes the WebDriver instance
   */
  public static async quitDriver(): Promise<void> {
    if (this.driver) {
      await this.driver.quit();
      this.driver = null as any;
    }
  }

  /**
   * Gets the current WebDriver instance
   */
  public static getDriver(): WebDriver {
    if (!this.driver) {
      throw new Error('WebDriver is not initialized. Call createDriver() first.');
    }
    return this.driver;
  }
}
