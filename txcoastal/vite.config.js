import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";


export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        // Libraries in their own files: they rarely change, so after an app
        // update phones only re-download the (smaller) app file.
        manualChunks(id) {
          if (id.includes("node_modules/recharts") || id.includes("node_modules/d3-") || id.includes("node_modules/victory-vendor")) return "charts";
          if (id.includes("node_modules/react") || id.includes("node_modules/scheduler")) return "react";
        },
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "prompt", // show "Update available" banner instead of silently swapping
      includeAssets: ["icons/apple-touch-icon.png", "icons/favicon.png"],
      manifest: {
        name: "TX Coastal Fishing",
        short_name: "TX Coastal",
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
        // Take control on first install so the app works offline after one visit.
        // Live data (NOAA, Open-Meteo, NWS, USGS) is cached by src/offlineFetch.js.
        clientsClaim: true,
      },
    }),
  ],
});
