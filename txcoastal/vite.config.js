import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// Live data the app fetches (NOAA tides, Open-Meteo, NWS, USGS).
// Network-first: always try for fresh data, fall back to the last cached copy
// when offline. Written as a regex because it's copied into the service worker.
const API_URLS = /^https:\/\/(api\.tidesandcurrents\.noaa\.gov|(api|archive-api|marine-api)\.open-meteo\.com|api\.weather\.gov|waterservices\.usgs\.gov)\//;

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "prompt", // show "Update available" banner instead of silently swapping
      includeAssets: ["icons/apple-touch-icon.png", "icons/favicon.png"],
      manifest: {
        name: "TX Coastal Fishing",
        short_name: "TX Fishing",
        description: "Fishing journal, forecast and solunar tables for the Texas coast",
        theme_color: "#0a1628",
        background_color: "#0a1628",
        display: "standalone",
        start_url: "/",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,svg}"],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: API_URLS,
            handler: "NetworkFirst",
            options: {
              cacheName: "api-data",
              networkTimeoutSeconds: 8,
              expiration: { maxEntries: 300, maxAgeSeconds: 7 * 24 * 3600 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
});
