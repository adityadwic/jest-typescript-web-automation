import { WebDriver, By } from 'selenium-webdriver';
import { BasePage } from '../utils/base.page';

export class LoginPage extends BasePage {
  // Locators
  private readonly newUserSignupSection = By.css('.signup-form h2');
  private readonly signupNameInput = By.css('input[name="name"]');
  private readonly signupEmailInput = By.css('input[data-qa="signup-email"]');
  private readonly signupButton = By.css('button[data-qa="signup-button"]');
  
  // Alternative locators for better reliability
  private readonly signupForm = By.css('.signup-form');

  constructor(driver: WebDriver) {
    super(driver);
  }

  /**
   * Verify 'New User Signup!' text is visible
   */
  async isNewUserSignupVisible(): Promise<boolean> {
    try {
      // Check multiple ways to ensure reliability
      const isSignupSectionVisible = await this.isElementDisplayed(this.signupForm);
      if (isSignupSectionVisible) {
        const signupText = await this.getElementText(this.newUserSignupSection);
        return signupText.includes('New User Signup!');
      }
      return false;
    } catch (error) {
      return false;
    }
  }

  /**
   * Enter name in signup form
   */
  async enterSignupName(name: string): Promise<void> {
    await this.typeText(this.signupNameInput, name);
  }

  /**
   * Enter email in signup form
   */
  async enterSignupEmail(email: string): Promise<void> {
    await this.typeText(this.signupEmailInput, email);
  }

  /**
   * Click signup button
   */
  async clickSignupButton(): Promise<void> {
    await this.clickElement(this.signupButton);
  }

  /**
   * Complete signup form with name and email
   */
  async completeSignupForm(name: string, email: string): Promise<void> {
    await this.enterSignupName(name);
    await this.enterSignupEmail(email);
    await this.clickSignupButton();
  }
}
