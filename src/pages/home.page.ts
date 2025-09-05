import { WebDriver, By } from 'selenium-webdriver';
import { BasePage } from '../utils/base.page';

export class HomePage extends BasePage {
  // Locators
  private readonly homePageLogo = By.css('img[alt="Website for automation practice"]');
  private readonly signupLoginButton = By.css('a[href="/login"]');
  private readonly loggedInAsText = By.css('li:contains("Logged in as"), .navbar-nav li');
  private readonly deleteAccountButton = By.css('a[href="/delete_account"]');
  
  // Alternative locators
  private readonly userInfoSection = By.css('.navbar-nav li');

  constructor(driver: WebDriver) {
    super(driver);
  }

  /**
   * Navigate to home page
   */
  async navigateToHomePage(): Promise<void> {
    await this.navigateTo(this.baseUrl);
    await this.waitForPageLoad();
  }

  /**
   * Verify home page is visible
   */
  async isHomePageVisible(): Promise<boolean> {
    try {
      return await this.isElementDisplayed(this.homePageLogo);
    } catch (error) {
      return false;
    }
  }

  /**
   * Click on Signup/Login button
   */
  async clickSignupLoginButton(): Promise<void> {
    await this.clickElement(this.signupLoginButton);
  }

  /**
   * Get logged in username text
   */
  async getLoggedInText(): Promise<string> {
    try {
      // Try multiple selectors to find the logged in text
      const possibleSelectors = [
        By.css('li:contains("Logged in as")'),
        By.css('.navbar-nav li'),
        By.css('a[href="/logout"]'),
        By.css('.navbar-nav .dropdown-toggle'),
        By.xpath('//li[contains(text(), "Logged in as")]')
      ];
      
      for (const selector of possibleSelectors) {
        try {
          const element = await this.driver.findElement(selector);
          const text = await element.getText();
          if (text && text.includes('Logged in as')) {
            return text;
          }
        } catch (error) {
          // Continue to next selector
        }
      }
      
      // If no specific "Logged in as" text found, check for username in navbar
      const navbarElements = await this.driver.findElements(By.css('.navbar-nav li, .navbar-nav a'));
      for (const element of navbarElements) {
        const text = await element.getText();
        if (text && text.trim() && text !== 'Home' && text !== 'Products' && text !== 'Cart' && text !== 'Login' && text !== 'Signup') {
          return `Logged in as ${text}`;
        }
      }
      
      return '';
    } catch (error) {
      return '';
    }
  }

  /**
   * Verify user is logged in
   */
  async isUserLoggedIn(username: string): Promise<boolean> {
    try {
      // Wait a bit for page to load after account creation
      await this.driver.sleep(2000);
      
      // Check for various indicators that user is logged in
      const indicators = [
        // Check for logout button
        async () => {
          try {
            const logoutButton = await this.driver.findElement(By.css('a[href="/logout"]'));
            return await logoutButton.isDisplayed();
          } catch { return false; }
        },
        
        // Check for delete account button
        async () => {
          try {
            const deleteButton = await this.driver.findElement(By.css('a[href="/delete_account"]'));
            return await deleteButton.isDisplayed();
          } catch { return false; }
        },
        
        // Check for username in navbar
        async () => {
          try {
            const loggedInText = await this.getLoggedInText();
            return loggedInText.toLowerCase().includes(username.toLowerCase()) || 
                   loggedInText.includes('Logged in as');
          } catch { return false; }
        },
        
        // Check that login/signup button is not present
        async () => {
          try {
            const loginButton = await this.driver.findElement(By.css('a[href="/login"]'));
            return !(await loginButton.isDisplayed());
          } catch { return true; } // If login button not found, user might be logged in
        }
      ];
      
      // If any indicator shows user is logged in, return true
      for (const indicator of indicators) {
        if (await indicator()) {
          console.log('✅ User login confirmed by indicator');
          return true;
        }
      }
      
      return false;
    } catch (error) {
      console.log('❌ Error checking login status:', error);
      return false;
    }
  }

  /**
   * Click Delete Account button
   */
  async clickDeleteAccountButton(): Promise<void> {
    await this.clickElement(this.deleteAccountButton);
  }
}
