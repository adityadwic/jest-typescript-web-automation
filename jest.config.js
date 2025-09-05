module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: [
    '**/__tests__/**/*.test.ts',
    '**/?(*.)+(spec|test).ts'
  ],
  transform: {
    '^.+\\.ts$': 'ts-jest',
  },
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/**/*.test.ts'
  ],
  coverageDirectory: 'reports/coverage',
  coverageReporters: ['text', 'lcov', 'html', 'json-summary', 'text-summary'],
  setupFilesAfterEnv: ['<rootDir>/src/config/jest.setup.ts'],
  testTimeout: 120000,
  verbose: true,
  bail: false,
  maxWorkers: 1,
  
  // Modern Test Reporting Configuration
  reporters: [
    'default',
    [
      'jest-html-reporters',
      {
        publicPath: './reports/html-report',
        filename: 'test-report.html',
        expand: true,
        hideIcon: false,
        pageTitle: 'Automation Exercise Test Report',
        logoImgPath: undefined,
        includeFailureMsg: true,
        includeSuiteFailure: true,
        includeConsoleLog: true,
        customInfos: [
          { title: 'Project', value: 'Jest Web Automation Framework' },
          { title: 'Environment', value: 'Test' },
          { title: 'Browser', value: 'Chrome 139' },
          { title: 'Platform', value: 'macOS' }
        ]
      }
    ],
    [
      'jest-junit',
      {
        outputDirectory: './reports/junit',
        outputName: 'junit.xml',
        ancestorSeparator: ' › ',
        uniqueOutputName: 'false',
        suiteNameTemplate: '{title}',
        classNameTemplate: '{classname}',
        titleTemplate: '{title}',
        usePathForSuiteName: 'true'
      }
    ]
  ],

  // Test Results Processing
  testResultsProcessor: './src/utils/test-results-processor.js'
};
