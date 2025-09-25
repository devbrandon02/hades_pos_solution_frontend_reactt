import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import path from "path";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        tanstackRouter({
            target: "react",
            autoCodeSplitting: true,
        }),
        VitePWA({
            registerType: "autoUpdate",
            devOptions: {
                enabled: true,
            },
            injectRegister: "auto",
            manifest: {
                name: "Mi POS de Venta",
                short_name: "POS",
                description: "Sistema POS para restaurantes y lavaderos",
                theme_color: "#ffffff",
                background_color: "#ffffff",
                display: "standalone",
                orientation: "portrait",
                // icons: [
                //   {
                //     src: '/pwa-192x192.png',
                //     sizes: '192x192',
                //     type: 'image/png'
                //   },
                //   {
                //     src: '/pwa-512x512.png',
                //     sizes: '512x512',
                //     type: 'image/png'
                //   }
                // ]
            },
            workbox: {
                navigateFallback: "/index.html",
            },
        }),
    ],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
});
