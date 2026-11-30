module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jest-environment-jsdom',
  modulePathIgnorePatterns: ['lib'],
  setupFilesAfterEnv: ['@testing-library/jest-dom'],
  moduleDirectories: ['<rootDir>/src', 'node_modules'],
  moduleNameMapper: {
    // user-event must dispatch through the same act wrapper as React Testing Library.
    '^@testing-library/dom$': require.resolve('@testing-library/dom', { paths: [require.resolve('@testing-library/react')] }),
    '\\.(sa|sc|le|c)ss$': 'identity-obj-proxy',
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@root/(.*)$': '<rootDir>/$1',
    '\\.svg': '<rootDir>/src/components/declaration/mocks/svgMock.tsx'
  },
  transform: {
    '.test.[jt]sx?$': 'babel-jest',
    '^.+\\.(js|jsx|mjs)$': '<rootDir>/node_modules/babel-jest'
  },
  transformIgnorePatterns: ['/node_modules/?!(react-dnd)']
};
