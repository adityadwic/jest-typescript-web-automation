import { WebDriver, By } from 'selenium-webdriver';
import { BasePage } from '../utils/base.page';

export class AccountCreatedPage extends BasePage {
  // Locators
  private readonly accountCreatedText = By.css('h2[data-qa="account-created"] b');
  private readonly continueButton = By.css('a[data-qa="continue-button"]');

  constructor(driver: WebDriver) {
    super(driver);
  }

  /**
   * Verify 'ACCOUNT CREATED!' text is visible
   */
  async isAccountCreatedVisible(): Promise<boolean> {
    try {
      const text = await this.getElementText(this.accountCreatedText);
      return text.includes('ACCOUNT CREATED!');
    } catch (error) {
      return false;
    }
  }

  /**
   * Click Continue button
   */
  async clickContinueButton(): Promise<void> {
    await this.clickElement(this.continueButton);
  }
}
