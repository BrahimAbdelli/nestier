const esm = require('./jest.esm-packages');

module.exports = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: 'src',
  testRegex: '.*\\.spec\\.ts$',
  testPathIgnorePatterns: ['\\.e2e\\.spec\\.ts$'],
  transform: esm.transform,
  moduleNameMapper: {
    '^@faker-js/faker$': '<rootDir>/../node_modules/@faker-js/faker/dist/index.js',
    '^@shared/(.*)$': '<rootDir>/shared/$1',
    '^@shared/common/(.*)$': '<rootDir>/shared/common/$1'
  },
  transformIgnorePatterns: esm.transformIgnorePatterns,
  collectCoverageFrom: [
    '**/*.(t|j)s'
  ],
  coverageDirectory: '../coverage',
  testEnvironment: 'node',
  testTimeout: 60000
};


