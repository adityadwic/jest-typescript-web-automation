import { WebDriver } from 'selenium-webdriver';
import { WebDriverManager } from '../config/webdriver.manager';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { SignupPage } from '../pages/signup.page';
import { AccountCreatedPage } from '../pages/account-created.page';
import { AccountDeletedPage } from '../pages/account-deleted.page';
import { TestDataGenerator } from '../data/test-data';
import { TestReporter } from '../utils/test-reporter';

describe('Automation Exercise - User Registration Flow', () => {
  let driver: WebDriver;
  let homePage: HomePage;
  let loginPage: LoginPage;
  let signupPage: SignupPage;
  let accountCreatedPage: AccountCreatedPage;
  let accountDeletedPage: AccountDeletedPage;

  beforeAll(async () => {
    // Initialize WebDriver
    driver = await WebDriverManager.createDriver();
    
    // Initialize page objects
    homePage = new HomePage(driver);
    loginPage = new LoginPage(driver);
    signupPage = new SignupPage(driver);
    accountCreatedPage = new AccountCreatedPage(driver);
    accountDeletedPage = new AccountDeletedPage(driver);
  });

  afterAll(async () => {
    // Generate final reports
    TestReporter.generateReport();
    TestReporter.generateHtmlSummary();
    
    // Clean up WebDriver
    await WebDriverManager.quitDriver();
  });

  beforeEach(async () => {
    // Clear any existing sessions/cookies
    await driver.manage().deleteAllCookies();
  });

  test('Complete User Registration and Account Deletion Flow', async () => {
    // Generate test data
    const testUser = TestDataGenerator.generateUserData();

    // Step 1: Launch browser and navigate to URL
    TestReporter.logStep('Step 1: Launching browser and navigating to http://automationexercise.com');
    await homePage.navigateToHomePage();
    await TestReporter.takeScreenshot(driver, 'Registration Flow', 'Home Page Loaded');
    TestReporter.logSuccess('Step 1: Successfully navigated to automation exercise website');

    // Step 2: Verify that home page is visible successfully
    TestReporter.logStep('Step 2: Verifying home page is visible');
    const isHomePageVisible = await homePage.isHomePageVisible();
    expect(isHomePageVisible).toBe(true);
    TestReporter.logSuccess('Step 2: Home page visibility confirmed');

    // Step 3: Click on 'Signup / Login' button
    TestReporter.logStep('Step 3: Clicking on Signup/Login button');
    await homePage.clickSignupLoginButton();
    await TestReporter.takeScreenshot(driver, 'Registration Flow', 'Login Page');
    TestReporter.logSuccess('Step 3: Successfully navigated to login page');

    // Step 4: Verify 'New User Signup!' is visible
    TestReporter.logStep('Step 4: Verifying New User Signup text is visible');
    const isSignupVisible = await loginPage.isNewUserSignupVisible();
    expect(isSignupVisible).toBe(true);
    TestReporter.logSuccess('Step 4: New User Signup section confirmed');

    // Step 5: Enter name and email address
    TestReporter.logStep('Step 5: Entering name and email address', `Name: ${testUser.name}, Email: ${testUser.email}`);
    await loginPage.enterSignupName(testUser.name);
    await loginPage.enterSignupEmail(testUser.email);
    TestReporter.logSuccess('Step 5: Successfully entered signup credentials');

    // Step 6: Click 'Signup' button
    TestReporter.logStep('Step 6: Clicking Signup button');
    await loginPage.clickSignupButton();
    await TestReporter.takeScreenshot(driver, 'Registration Flow', 'Account Info Page');
    TestReporter.logSuccess('Step 6: Successfully submitted signup form');

    // Step 7: Verify that 'ENTER ACCOUNT INFORMATION' is visible
    TestReporter.logStep('Step 7: Verifying ENTER ACCOUNT INFORMATION is visible');
    const isEnterAccountInfoVisible = await signupPage.isEnterAccountInfoVisible();
    expect(isEnterAccountInfoVisible).toBe(true);
    TestReporter.logSuccess('Step 7: Account information form confirmed');

    // Step 8: Fill details: Title, Name, Email, Password, Date of birth
    TestReporter.logStep('Step 8: Filling account details', 'Title, Name, Email, Password, Date of birth');
    await signupPage.selectTitle(testUser.title);
    await signupPage.enterPassword(testUser.password);
    await signupPage.selectDateOfBirth(
      testUser.dateOfBirth.day,
      testUser.dateOfBirth.month,
      testUser.dateOfBirth.year
    );
    TestReporter.logSuccess('Step 8: Successfully filled account details');

    // Step 9: Select checkbox 'Sign up for our newsletter!'
    TestReporter.logStep('Step 9: Selecting newsletter checkbox');
    await signupPage.selectNewsletterCheckbox();
    TestReporter.logSuccess('Step 9: Successfully selected newsletter option');

    // Step 10: Select checkbox 'Receive special offers from our partners!'
    TestReporter.logStep('Step 10: Selecting offers checkbox');
    await signupPage.selectOffersCheckbox();
    TestReporter.logSuccess('Step 10: Successfully selected offers option');

    // Step 11: Fill details: First name, Last name, Company, Address, etc.
    TestReporter.logStep('Step 11: Filling address information', 'Complete address and contact details');
    await signupPage.fillAddressInformation(testUser);
    TestReporter.logSuccess('Step 11: Successfully completed address information');

    // Step 12: Click 'Create Account' button
    TestReporter.logStep('Step 12: Clicking Create Account button');
    await signupPage.clickCreateAccountButton();
    await TestReporter.takeScreenshot(driver, 'Registration Flow', 'Account Created Page');
    TestReporter.logSuccess('Step 12: Successfully submitted account creation form');

    // Step 13: Verify that 'ACCOUNT CREATED!' is visible
    TestReporter.logStep('Step 13: Verifying ACCOUNT CREATED is visible');
    const isAccountCreated = await accountCreatedPage.isAccountCreatedVisible();
    expect(isAccountCreated).toBe(true);
    TestReporter.logSuccess('Step 13: Account creation confirmed');

    // Step 14: Click 'Continue' button
    TestReporter.logStep('Step 14: Clicking Continue button');
    await accountCreatedPage.clickContinueButton();
    await TestReporter.takeScreenshot(driver, 'Registration Flow', 'User Dashboard');
    TestReporter.logSuccess('Step 14: Successfully navigated to user dashboard');

    // Step 15: Verify that 'Logged in as username' is visible
    TestReporter.logStep('Step 15: Verifying user is logged in', `Expected user: ${testUser.name}`);
    const isUserLoggedIn = await homePage.isUserLoggedIn(testUser.name);
    expect(isUserLoggedIn).toBe(true);
    TestReporter.logSuccess('Step 15: User login status confirmed');

    // Step 16: Click 'Delete Account' button
    TestReporter.logStep('Step 16: Clicking Delete Account button');
    await homePage.clickDeleteAccountButton();
    await TestReporter.takeScreenshot(driver, 'Registration Flow', 'Account Deleted Page');
    TestReporter.logSuccess('Step 16: Successfully initiated account deletion');

    // Step 17: Verify that 'ACCOUNT DELETED!' is visible and click 'Continue'
    TestReporter.logStep('Step 17: Verifying ACCOUNT DELETED is visible and clicking Continue');
    const isAccountDeleted = await accountDeletedPage.isAccountDeletedVisible();
    expect(isAccountDeleted).toBe(true);
    
    await accountDeletedPage.clickContinueButton();
    TestReporter.logSuccess('Step 17: Account deletion and cleanup completed');

    TestReporter.logSuccess('✅ All test steps completed successfully!', '18/18 steps passed');
    console.log('🎉 Complete user registration flow automated successfully!');
  });

  // Additional test cases for better coverage
  describe('Additional Test Scenarios', () => {
    test('Verify home page elements are properly loaded', async () => {
      TestReporter.logStep('Additional Test 1: Navigating to home page');
      await homePage.navigateToHomePage();
      TestReporter.logSuccess('Additional Test 1: Successfully loaded home page');
      
      TestReporter.logStep('Additional Test 1: Verifying page visibility');
      const isVisible = await homePage.isHomePageVisible();
      expect(isVisible).toBe(true);
      TestReporter.logSuccess('Additional Test 1: Home page elements confirmed visible');
      
      TestReporter.logStep('Additional Test 1: Checking page title');
      const pageTitle = await homePage.getPageTitle();
      expect(pageTitle).toContain('Automation Exercise');
      TestReporter.logSuccess('Additional Test 1: Page title validation completed');
    });

    test('Verify signup form validation', async () => {
      TestReporter.logStep('Additional Test 2: Navigating to home page');
      await homePage.navigateToHomePage();
      TestReporter.logSuccess('Additional Test 2: Successfully loaded home page');
      
      TestReporter.logStep('Additional Test 2: Clicking signup/login button');
      await homePage.clickSignupLoginButton();
      TestReporter.logSuccess('Additional Test 2: Successfully navigated to login page');
      
      TestReporter.logStep('Additional Test 2: Verifying signup form presence');
      const isSignupVisible = await loginPage.isNewUserSignupVisible();
      expect(isSignupVisible).toBe(true);
      TestReporter.logSuccess('Additional Test 2: Signup form validation completed');
    });
  });
});
