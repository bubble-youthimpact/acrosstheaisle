import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.acrosstheaisle.app",
  appName: "Across the Aisle",
  webDir: "dist",
  backgroundColor: "#f9f5ee",
  // The page styling needs Chrome 111 (2023) or newer; older phones are asked to update Android System WebView.
  android: { minWebViewVersion: 111 },
  server: { errorPath: "update-webview.html" },
  plugins: {
    // Updates come only from acrosstheaisle.app (src/native/updates.ts). The empty addresses switch off the
    // plugin maker's own update and statistics servers.
    CapacitorUpdater: { autoUpdate: false, updateUrl: "", statsUrl: "", channelUrl: "", appReadyTimeout: 15000 },
    // The app hides the splash as soon as it is ready; 3 seconds is the most it can ever stay.
    SplashScreen: { launchAutoHide: true, launchShowDuration: 3000, launchFadeOutDuration: 200 },
    SystemBars: { insetsHandling: "css", initialViewportFitValueHint: "cover", style: "LIGHT" },
  },
};

export default config;
