import { WebDriver, WebElement, By, until, Key } from 'selenium-webdriver';

export class BasePage {
  protected driver: WebDriver;
  protected baseUrl: string = 'http://automationexercise.com';

  constructor(driver: WebDriver) {
    this.driver = driver;
  }

  /**
   * Navigate to a specific URL
   */
  async navigateTo(url: string): Promise<void> {
    await this.driver.get(url);
  }

  /**
   * Navigate to the base URL
   */
  async navigateToHomePage(): Promise<void> {
    await this.navigateTo(this.baseUrl);
  }

  /**
   * Wait for element to be located and visible
   */
  async waitForElement(locator: By, timeout: number = 10000): Promise<WebElement> {
    return await this.driver.wait(until.elementLocated(locator), timeout);
  }

  /**
   * Wait for element to be clickable
   */
  async waitForElementToBeClickable(locator: By, timeout: number = 10000): Promise<WebElement> {
    const element = await this.waitForElement(locator, timeout);
    await this.driver.wait(until.elementIsEnabled(element), timeout);
    return element;
  }

  /**
   * Find element with wait
   */
  async findElement(locator: By): Promise<WebElement> {
    return await this.waitForElement(locator);
  }

  /**
   * Find multiple elements
   */
  async findElements(locator: By): Promise<WebElement[]> {
    return await this.driver.findElements(locator);
  }

  /**
   * Click on element
   */
  async clickElement(locator: By): Promise<void> {
    const element = await this.waitForElementToBeClickable(locator);
    await element.click();
  }

  /**
   * Type text into element
   */
  async typeText(locator: By, text: string): Promise<void> {
    const element = await this.findElement(locator);
    await element.clear();
    await element.sendKeys(text);
  }

  /**
   * Get text from element
   */
  async getElementText(locator: By): Promise<string> {
    const element = await this.findElement(locator);
    return await element.getText();
  }

  /**
   * Check if element is displayed
   */
  async isElementDisplayed(locator: By): Promise<boolean> {
    try {
      const element = await this.findElement(locator);
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if element is enabled
   */
  async isElementEnabled(locator: By): Promise<boolean> {
    try {
      const element = await this.findElement(locator);
      return await element.isEnabled();
    } catch (error) {
      return false;
    }
  }

  /**
   * Select from dropdown by visible text
   */
  async selectDropdownByText(locator: By, text: string): Promise<void> {
    const dropdown = await this.findElement(locator);
    const options = await dropdown.findElements(By.tagName('option'));
    
    for (const option of options) {
      const optionText = await option.getText();
      if (optionText === text) {
        await option.click();
        break;
      }
    }
  }

  /**
   * Select from dropdown by value
   */
  async selectDropdownByValue(locator: By, value: string): Promise<void> {
    const dropdown = await this.findElement(locator);
    const option = await dropdown.findElement(By.css(`option[value="${value}"]`));
    await option.click();
  }

  /**
   * Check checkbox or radio button
   */
  async checkCheckbox(locator: By): Promise<void> {
    const checkbox = await this.findElement(locator);
    const isSelected = await checkbox.isSelected();
    if (!isSelected) {
      await checkbox.click();
    }
  }

  /**
   * Uncheck checkbox
   */
  async uncheckCheckbox(locator: By): Promise<void> {
    const checkbox = await this.findElement(locator);
    const isSelected = await checkbox.isSelected();
    if (isSelected) {
      await checkbox.click();
    }
  }

  /**
   * Get current page title
   */
  async getPageTitle(): Promise<string> {
    return await this.driver.getTitle();
  }

  /**
   * Get current URL
   */
  async getCurrentUrl(): Promise<string> {
    return await this.driver.getCurrentUrl();
  }

  /**
   * Wait for page to load
   */
  async waitForPageLoad(timeout: number = 10000): Promise<void> {
    await this.driver.wait(
      async () => {
        const readyState = await this.driver.executeScript('return document.readyState');
        return readyState === 'complete';
      },
      timeout
    );
  }

  /**
   * Scroll to element
   */
  async scrollToElement(locator: By): Promise<void> {
    const element = await this.findElement(locator);
    await this.driver.executeScript('arguments[0].scrollIntoView(true);', element);
  }

  /**
   * Generate random email
   */
  generateRandomEmail(): string {
    const timestamp = Date.now();
    return `testuser${timestamp}@example.com`;
  }

  /**
   * Generate random string
   */
  generateRandomString(length: number = 8): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }
}
