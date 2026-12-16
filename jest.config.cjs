module.exports = {
  testEnvironment: 'jest-environment-jsdom',
  maxWorkers: 1,
  modulePathIgnorePatterns: ['lib'],
  setupFilesAfterEnv: ['@testing-library/jest-dom'],
  moduleDirectories: ['<rootDir>/src', 'node_modules'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'mjs', 'cjs', 'json', 'node'],
  moduleNameMapper: {
    // user-event must dispatch through the same act wrapper as React Testing Library.
    '^@testing-library/dom$': require.resolve('@testing-library/dom', {
      paths: [require.resolve('@testing-library/react')]
    }),
    '\\.(sa|sc|le|c)ss$': 'identity-obj-proxy',
    '(?:^|/)Icon/IconsDirectory(?:/index(?:\\.ts)?)?$': '<rootDir>/script/jestIconsDirectoryMock.cjs',
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@root/(.*)$': '<rootDir>/$1',
    '\\.svg': '<rootDir>/src/components/declaration/mocks/svgMock.tsx'
  },
  transform: {
    '\\.test\\.[jt]sx?$': 'babel-jest',
    '^.+\\.(?:[cm]?[jt]sx?)$': '<rootDir>/script/jestEsbuildTransform.cjs'
  },
  transformIgnorePatterns: ['/node_modules/?!(react-dnd)']
};
