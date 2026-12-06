import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    build: {
        outDir: 'build',
        emptyOutDir: true,
        rollupOptions: {
            output: {
                manualChunks(id) {
                    const mui = /node_modules\/(@mui|@emotion)\//
                    const react =
                        /node_modules\/(react|react-dom|react-router|scheduler)\//
                    if (mui.test(id)) return 'mui'
                    if (react.test(id)) return 'react'
                },
            },
        },
    },
})
