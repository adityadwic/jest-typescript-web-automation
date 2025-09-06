# 🧪 Jest Web Automation Framework

A comprehensive, production-ready web automation testing framework built with Jest, TypeScript, and Selenium WebDriver, following industry best practices and Page Object Model (POM) design pattern.

## 🚀 Features

- ✅ **Complete End-to-End Testing** - Full user registration flow automation (18 test steps)
- ✅ **TypeScript Support** - Strong typing for better code quality and maintenance
- ✅ **Page Object Model** - Scalable and maintainable test architecture
- ✅ **Modern Reporting** - Multiple report formats with beautiful HTML dashboards
- ✅ **Screenshot Capture** - Automatic screenshots on test failures
- ✅ **Cross-Browser Ready** - Chrome optimized with extensible browser support
- ✅ **CI/CD Ready** - Configured for continuous integration pipelines
- ✅ **Code Quality Tools** - ESLint, Prettier for consistent code standards

## 🛠️ Tech Stack

### Core Framework
- **[Jest](https://jestjs.io/)** `29.7.0` - JavaScript testing framework
- **[TypeScript](https://www.typescriptlang.org/)** `5.2.2` - Static type checking
- **[Selenium WebDriver](https://selenium.dev/)** `4.15.0` - Browser automation
- **[Node.js](https://nodejs.org/)** `18.20.5+` - Runtime environment

### Testing & Automation
- **ChromeDriver** `139.x` - Chrome browser automation
- **Page Object Model** - Design pattern for maintainable tests
- **Custom Test Reporter** - Enhanced logging and step tracking

### Development Tools
- **[ESLint](https://eslint.org/)** - Code linting and quality
- **[Prettier](https://prettier.io/)** - Code formatting
- **[ts-jest](https://kulshekhar.github.io/ts-jest/)** - TypeScript Jest preprocessor

### Reporting & CI/CD
- **[jest-html-reporters](https://github.com/Hazyzh/jest-html-reporters)** - HTML test reports
- **[jest-junit](https://github.com/jest-community/jest-junit)** - JUnit XML reports
- **Custom HTML Dashboard** - Interactive test execution summary
- **JSON Reports** - Machine-readable test results

## 📁 Project Structure

```
├── src/
│   ├── __tests__/              # Test files
│   │   └── user-registration.test.ts
│   ├── pages/                  # Page Object Model classes
│   │   ├── home.page.ts
│   │   ├── login.page.ts
│   │   ├── signup.page.ts
│   │   ├── account-created.page.ts
│   │   └── account-deleted.page.ts
│   ├── utils/                  # Utility classes
│   │   ├── base.page.ts        # Base page class
│   │   ├── test-reporter.ts    # Custom reporting
│   │   └── test-results-processor.js
│   ├── config/                 # Configuration files
│   │   ├── webdriver.manager.ts
│   │   └── jest.setup.ts
│   ├── data/                   # Test data
│   │   └── test-data.ts
│   └── scripts/                # Utility scripts
│       └── quick-test.ts
├── reports/                    # Generated test reports
├── jest.config.js             # Jest configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies and scripts
```

## � Getting Started

### Prerequisites

- **Node.js** 18.20.5 or higher
- **Chrome Browser** version 139.x
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/adityadwic/jest-typescript-web-automation.git
   cd jest-typescript-web-automation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Verify ChromeDriver setup**
   ```bash
   npm run chromedriver:version
   ```

### Quick Start

1. **Run all tests**
   ```bash
   npm test
   ```

2. **Run specific test scenarios**
   ```bash
   npm run test:registration
   npm run test:additional
   ```

3. **Generate test reports**
   ```bash
   npm run test:report
   ```

## 🎯 Test Scenarios

### Main User Registration Flow (18 Steps)
1. Navigate to automation exercise website
2. Verify home page visibility
3. Click Signup/Login button
4. Verify "New User Signup" text
5. Enter name and email address
6. Click Signup button
7. Verify "ENTER ACCOUNT INFORMATION" text
8. Fill account details (title, password, date of birth)
9. Select newsletter checkbox
10. Select special offers checkbox
11. Fill address information
12. Click "Create Account" button
13. Verify "ACCOUNT CREATED!" message
14. Click Continue button
15. Verify user is logged in
16. Click "Delete Account" button
17. Verify "ACCOUNT DELETED!" message
18. Complete cleanup and verification

### Additional Test Scenarios
- Home page elements validation
- Signup form presence verification
- Navigation flow testing

## 📊 Test Reporting

<img width="1439" height="896" alt="allure-report-jest" src="https://github.com/user-attachments/assets/a792167a-3359-412e-9ca9-e7c9484a48aa" />

The framework generates multiple types of reports:

### 1. **Custom HTML Dashboard**
- Location: `./reports/test-summary.html`
- Features: Interactive dashboard, step-by-step execution details, success/failure metrics
- Real-time statistics and execution summary

### 2. **Jest HTML Reports**
- Location: `./reports/html-report/test-report.html`
- Features: Jest native reporting with custom styling

### 3. **JUnit XML Reports**
- Location: `./reports/junit/junit.xml`
- Features: CI/CD integration, pipeline compatibility

### 4. **JSON Reports**
- Location: `./reports/detailed-test-report.json`
- Features: Machine-readable format, custom integrations

## 🔧 Configuration

### Jest Configuration (`jest.config.js`)
- Test timeout: 120 seconds
- TypeScript support with ts-jest
- Custom reporters configuration
- Coverage collection settings

### WebDriver Configuration
- Chrome browser optimization for macOS
- Headless mode support
- Custom window sizing
- Security and performance flags

### TypeScript Configuration
- Strict type checking
- ES2020 target compilation
- Source map generation
- Path mapping for clean imports

## 📈 Performance Metrics

- **Test Execution**: ~17-20 seconds for complete flow
- **Step Coverage**: 100% execution rate
- **Verification Rate**: 51% of steps include assertions
- **Browser Startup**: ~2-3 seconds optimized loading

### WebDriver Manager

Centralized WebDriver management:
- Driver initialization
- Configuration settings
- Resource cleanup

### Test Data Generator

Dynamic test data generation:
- Random user information
- Configurable test data
- Data validation

## � CI/CD Integration

Ready for integration with:
- **GitHub Actions**
- **Jenkins**
- **CircleCI**
- **Azure DevOps**

Example GitHub Actions workflow:
```yaml
name: Automated Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm test
```

## 🧩 Extensibility

### Adding New Test Cases
1. Create test file in `src/__tests__/`
2. Implement Page Objects in `src/pages/`
3. Add test data in `src/data/`
4. Configure reporting if needed

### Adding New Page Objects
1. Extend `BasePage` class
2. Define locators and methods
3. Implement page-specific actions
4. Add proper TypeScript typing

### Custom Reporting
- Extend `TestReporter` class
- Add custom logging methods
- Implement additional report formats
- Configure output destinations

## 📝 Scripts Reference

```bash
# Test execution
npm test                    # Run all tests
npm run test:registration   # Run main registration flow
npm run test:additional     # Run additional scenarios

# Development
npm run build              # Compile TypeScript
npm run lint               # Run ESLint
npm run format             # Format code with Prettier

# Reporting
npm run test:report        # Generate all reports
npm run test:coverage      # Generate coverage report
```

## 🐛 Troubleshooting

### Common Issues

1. **ChromeDriver version mismatch**
   ```bash
   npm install chromedriver@latest
   ```

2. **Test timeouts**
   - Increase timeout in `jest.config.js`
   - Check network connectivity
   - Verify website availability

3. **Element not found errors**
   - Update locators in page objects
   - Add explicit waits
   - Check for page loading issues

## 🏆 Best Practices Implemented

- **Page Object Model** for maintainable code structure
- **Explicit waits** instead of hard-coded delays
- **Independent test cases** with proper setup/cleanup
- **Comprehensive error handling** and logging
- **Type safety** with TypeScript
- **Consistent code style** with ESLint/Prettier
- **Detailed reporting** for debugging and metrics
- **Modular architecture** for easy extension

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Automation Exercise](http://automationexercise.com/) for providing the test website
- Jest community for the excellent testing framework
- Selenium team for robust browser automation tools

---

**🔗 Portfolio Project** | **⭐ Give it a star if you found it helpful!**

*Built with ❤️ by [Aditya Dwi Cahyono](https://github.com/adityadwic) - Demonstrating modern web automation testing practices*
   - Verify page loading completion
   - Check for dynamic content loading
   - Update locators if page structure changed

### Debug Mode

Enable verbose logging by setting environment variable:
```bash
DEBUG=true npm test
```

## 📈 Reporting

- Console output with step-by-step progress
- Jest test results
- Coverage reports in `coverage/` directory
- Test execution logs

## 🔄 CI/CD Integration

The framework is ready for CI/CD integration with:
- Headless browser support
- Exit codes for build status
- Configurable test environments
- Report generation

