export * from 'react-native-web';

export const TurboModuleRegistry = {
  get() {
    return null;
  },
  getEnforcing(name: string) {
    throw new Error(`TurboModule "${name}" is not available on web.`);
  },
};
