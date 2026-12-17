import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { VitePWA } from 'vite-plugin-pwa';
// https://vitejs.dev/config/
export default defineConfig({
    base: '/smart-healthcare-appointment/',
    plugins: [
        react(),
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['favicon.svg', 'robots.txt'],
            manifest: {
                name: 'Healthcare — Doctor Appointment & Queue Management',
                short_name: 'Healthcare',
                description: 'Online Doctor Appointment and Live Queue Management System',
                theme_color: '#0D9488',
                background_color: '#F6FAFA',
                display: 'standalone',
                icons: [
                    {
                        src: 'favicon.svg',
                        sizes: '192x192 512x512',
                        type: 'image/svg+xml',
                    },
                ],
            },
        }),
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    server: {
        port: 5173,
        host: true,
    },
});
