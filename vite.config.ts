/// <reference types="vitest/config" />
import { defineConfig } from 'vitest/config'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig as defineVitestConfig } from 'vitest/config'

import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import { resolve } from 'node:path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    TanStackRouterVite({ autoCodeSplitting: true }),
    viteReact(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  ...defineVitestConfig({
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['./src/test-setup.ts'],
      coverage: {
        reportsDirectory: './coverage',
        reporter: ['html', 'lcov'],
        include: ['src/**/*.{ts,tsx}'],
        provider: 'v8',
        reportOnFailure: true,
      },
    reporters: [
      'default',
      ['junit', { outputFile: './coverage/sonar-report.xml', toConsole: false }]
    ],
    },
  }),
})
