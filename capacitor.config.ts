import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.asistentruck.bodega',
  appName: 'AsistenTruck Bodega',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
