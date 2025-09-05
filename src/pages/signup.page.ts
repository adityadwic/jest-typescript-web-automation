import { WebDriver, By } from 'selenium-webdriver';
import { BasePage } from '../utils/base.page';

export interface UserAccountInfo {
  title: 'Mr' | 'Mrs';
  name: string;
  email: string;
  password: string;
  dateOfBirth: {
    day: string;
    month: string;
    year: string;
  };
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export class SignupPage extends BasePage {
  // Locators
  private readonly enterAccountInfoText = By.css('h2.title.text-center b');
  private readonly titleMrRadio = By.id('id_gender1');
  private readonly titleMrsRadio = By.id('id_gender2');
  private readonly nameInput = By.id('name');
  private readonly emailInput = By.id('email');
  private readonly passwordInput = By.id('password');
  private readonly dayDropdown = By.id('days');
  private readonly monthDropdown = By.id('months');
  private readonly yearDropdown = By.id('years');
  private readonly newsletterCheckbox = By.id('newsletter');
  private readonly offersCheckbox = By.id('optin');
  private readonly firstNameInput = By.id('first_name');
  private readonly lastNameInput = By.id('last_name');
  private readonly companyInput = By.id('company');
  private readonly addressInput = By.id('address1');
  private readonly address2Input = By.id('address2');
  private readonly countryDropdown = By.id('country');
  private readonly stateInput = By.id('state');
  private readonly cityInput = By.id('city');
  private readonly zipcodeInput = By.id('zipcode');
  private readonly mobileNumberInput = By.id('mobile_number');
  private readonly createAccountButton = By.css('button[data-qa="create-account"]');

  constructor(driver: WebDriver) {
    super(driver);
  }

  /**
   * Verify 'ENTER ACCOUNT INFORMATION' text is visible
   */
  async isEnterAccountInfoVisible(): Promise<boolean> {
    try {
      const text = await this.getElementText(this.enterAccountInfoText);
      return text.includes('ENTER ACCOUNT INFORMATION');
    } catch (error) {
      return false;
    }
  }

  /**
   * Select title (Mr/Mrs)
   */
  async selectTitle(title: 'Mr' | 'Mrs'): Promise<void> {
    const titleLocator = title === 'Mr' ? this.titleMrRadio : this.titleMrsRadio;
    await this.clickElement(titleLocator);
  }

  /**
   * Fill password field
   */
  async enterPassword(password: string): Promise<void> {
    await this.typeText(this.passwordInput, password);
  }

  /**
   * Select date of birth
   */
  async selectDateOfBirth(day: string, month: string, year: string): Promise<void> {
    await this.selectDropdownByValue(this.dayDropdown, day);
    await this.selectDropdownByText(this.monthDropdown, month);
    await this.selectDropdownByValue(this.yearDropdown, year);
  }

  /**
   * Select newsletter checkbox
   */
  async selectNewsletterCheckbox(): Promise<void> {
    await this.checkCheckbox(this.newsletterCheckbox);
  }

  /**
   * Select offers checkbox
   */
  async selectOffersCheckbox(): Promise<void> {
    await this.checkCheckbox(this.offersCheckbox);
  }

  /**
   * Fill address information
   */
  async fillAddressInformation(info: Partial<UserAccountInfo>): Promise<void> {
    if (info.firstName) await this.typeText(this.firstNameInput, info.firstName);
    if (info.lastName) await this.typeText(this.lastNameInput, info.lastName);
    if (info.company) await this.typeText(this.companyInput, info.company);
    if (info.address) await this.typeText(this.addressInput, info.address);
    if (info.address2) await this.typeText(this.address2Input, info.address2);
    if (info.country) await this.selectDropdownByText(this.countryDropdown, info.country);
    if (info.state) await this.typeText(this.stateInput, info.state);
    if (info.city) await this.typeText(this.cityInput, info.city);
    if (info.zipcode) await this.typeText(this.zipcodeInput, info.zipcode);
    if (info.mobileNumber) await this.typeText(this.mobileNumberInput, info.mobileNumber);
  }

  /**
   * Click Create Account button
   */
  async clickCreateAccountButton(): Promise<void> {
    await this.scrollToElement(this.createAccountButton);
    await this.clickElement(this.createAccountButton);
  }

  /**
   * Fill complete account information form
   */
  async fillAccountInformation(userInfo: UserAccountInfo): Promise<void> {
    // Basic account information
    await this.selectTitle(userInfo.title);
    await this.enterPassword(userInfo.password);
    await this.selectDateOfBirth(
      userInfo.dateOfBirth.day,
      userInfo.dateOfBirth.month,
      userInfo.dateOfBirth.year
    );

    // Newsletter and offers
    await this.selectNewsletterCheckbox();
    await this.selectOffersCheckbox();

    // Address information
    await this.fillAddressInformation(userInfo);

    // Submit form
    await this.clickCreateAccountButton();
  }
}
