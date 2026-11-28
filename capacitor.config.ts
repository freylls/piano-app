import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.pianonotequiz.app',
  appName: 'Piano Note Quiz',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;
