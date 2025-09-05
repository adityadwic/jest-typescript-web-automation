import { UserAccountInfo } from '../pages/signup.page';

export class TestDataGenerator {
  /**
   * Generate test user data with random values
   */
  static generateUserData(): UserAccountInfo {
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(7);

    return {
      title: Math.random() > 0.5 ? 'Mr' : 'Mrs',
      name: `TestUser${randomString}`,
      email: `testuser${timestamp}@example.com`,
      password: 'TestPassword123!',
      dateOfBirth: {
        day: '15',
        month: 'January',
        year: '1990'
      },
      firstName: `First${randomString}`,
      lastName: `Last${randomString}`,
      company: `TestCompany${randomString}`,
      address: `123 Test Street ${randomString}`,
      address2: `Apt ${randomString}`,
      country: 'United States',
      state: 'California',
      city: `TestCity${randomString}`,
      zipcode: '12345',
      mobileNumber: '+1234567890'
    };
  }

  /**
   * Generate multiple test users
   */
  static generateMultipleUsers(count: number): UserAccountInfo[] {
    const users: UserAccountInfo[] = [];
    for (let i = 0; i < count; i++) {
      users.push(this.generateUserData());
    }
    return users;
  }
}

// Pre-defined test data for consistent testing
export const TEST_USERS = {
  validUser: {
    title: 'Mr' as const,
    name: 'John Doe',
    email: `john.doe.${Date.now()}@example.com`,
    password: 'SecurePassword123!',
    dateOfBirth: {
      day: '10',
      month: 'March',
      year: '1985'
    },
    firstName: 'John',
    lastName: 'Doe',
    company: 'Test Automation Inc.',
    address: '123 Main Street',
    address2: 'Suite 100',
    country: 'United States',
    state: 'New York',
    city: 'New York',
    zipcode: '10001',
    mobileNumber: '+1234567890'
  }
};
