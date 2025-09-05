import { WebDriver, By } from 'selenium-webdriver';
import { BasePage } from '../utils/base.page';

export class AccountDeletedPage extends BasePage {
  // Locators
  private readonly accountDeletedText = By.css('h2[data-qa="account-deleted"] b');
  private readonly continueButton = By.css('a[data-qa="continue-button"]');

  constructor(driver: WebDriver) {
    super(driver);
  }

  /**
   * Verify 'ACCOUNT DELETED!' text is visible
   */
  async isAccountDeletedVisible(): Promise<boolean> {
    try {
      const text = await this.getElementText(this.accountDeletedText);
      return text.includes('ACCOUNT DELETED!');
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
