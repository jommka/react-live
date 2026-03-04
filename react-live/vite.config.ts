import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path";
import svgr from 'vite-plugin-svgr';

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        svgr(),
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    define: {
        __API_URL__: JSON.stringify("http://localhost:8000")
    },
    // server: {
    //     proxy: {
    //         "/api/v1": {
    //             target: "http://192.168.18.48:8000",
    //             changeOrigin: true,
    //         },
    //         "/ws": {
    //             target: "http://192.168.18.48:8000",
    //             ws: true,
    //             changeOrigin: true,
    //         },
    //     },
    // },
})

