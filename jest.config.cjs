module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testEnvironment: 'node',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native|@react-navigation|expo(nent)?|@expo(nent)?|expo-constants|expo-modules-core)/)',
  ],
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/web-build/'],
};
