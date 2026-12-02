import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { copyFileSync } from 'node:fs';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
    plugins: [
        react(),
        {
            name: 'copy-pricing-page',
            closeBundle() {
                copyFileSync(resolve(root, 'pricing.html'), resolve(root, 'dist', 'pricing.html'));
            }
        }
    ],
    resolve: {
        alias: {
            '@': resolve(root, 'src')
        }
    },
    build: {
        rollupOptions: {
            input: {
                index: resolve(root, 'index.html'),
                about: resolve(root, 'about.html'),
                admin: resolve(root, 'admin.html'),
                contact: resolve(root, 'contact.html'),
                member: resolve(root, 'member.html'),
                package: resolve(root, 'Package.html'),
                pricing: resolve(root, 'pricing.html'),
                trainers: resolve(root, 'trainers.html')
            }
        }
    }
});