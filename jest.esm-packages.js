const ESM_PACKAGES = ['@faker-js/faker', '@nestjs', '@automapper', 'uuid', 'nodemailer'];

module.exports = {
  transformIgnorePatterns: [`node_modules/(?!(${ESM_PACKAGES.join('|')})/)`],
  transform: {
    '^.+\\.ts$': 'ts-jest',
    '^.+\\.m?js$': '<rootDir>/../jest.esm-transformer.js',
  },
};
