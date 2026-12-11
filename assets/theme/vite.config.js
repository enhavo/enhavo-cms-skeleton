import { defineConfig, splitVendorChunkPlugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import liveReload from 'vite-plugin-live-reload'
import path from 'node:path'
import 'dotenv/config'
import containerDIPlugin from '@enhavo/app/vite/rollup-plugin-container-di'
import {fantasticon} from "@enhavo/app/vite/fantasticon-plugin/plugin.js";
import {fantasticonSetting} from "@enhavo/app/vite/fantasticon-settings.js";

export default defineConfig({

    plugins: [
        vue(),
        liveReload([
            __dirname + '/../../src/**/*.php',
            __dirname + '/../../templates/**/*.twig',
        ]),
        splitVendorChunkPlugin(),
        containerDIPlugin(),
        fantasticon(fantasticonSetting({
            normalize: true,
            descent: 45,
            inputDir: path.resolve(__dirname, 'assets/icons'),
            outputDir: path.resolve(__dirname, '../../public/build/theme'),
            codepoints: {
                'sample': 0xf001,
            }
        })),
    ],

    // config
    root: path.resolve(__dirname),
    base: '/build/theme',
    build: {
        // output dir for production build
        outDir: '../../public/build/theme',
        emptyOutDir: true,

        // emit manifest so PHP can find the hashed files
        manifest: true,

        rollupOptions: {
            input: '/entrypoints/main.js'
        }
    },
    server: {
        host: process.env.VITE_SERVER_HOST || 'localhost',
        strictPort: true,
        port: process.env.VITE_THEME_PORT,
        origin: 'http://localhost:' + process.env.VITE_THEME_PORT,
        cors: true,
    },
    resolve: {
        alias: {
            vue: 'vue/dist/vue.esm-bundler.js'
        }
    }
})
