import react from '@vitejs/plugin-react';
import { codeInspectorPlugin } from 'code-inspector-plugin';
import { nitro } from 'nitro/vite';
import { defineConfig } from 'vite-plus';
import { playwright } from 'vite-plus/test/browser-playwright';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    process.env.VITEST !== 'true' &&
      codeInspectorPlugin({
        bundler: 'vite',
      }),
    react({ compiler: true }),
    process.env.NODE_ENV === 'development' &&
      nitro({
        // https://nitro.zhcndoc.com/config
        serverDir: './server',
        output: {
          dir: 'dist',
        },
      }),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    forwardConsole: {
      unhandledErrors: true,
      logLevels: ['warn', 'error', 'info', 'log', 'debug'],
    },
  },

  test: {
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
    },
    include: ['src/**/*.test.ts?(x)'],
    coverage: {
      include: ['src/**/*.ts?(x)'],
    },
  },

  // https://www.oxcjs.com/zh/guide/usage/linter/config.html
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },

  // https://www.oxcjs.com/zh/guide/usage/formatter/config.html
  fmt: {
    printWidth: 120,
    singleQuote: true,
    sortImports: true,
    sortTailwindcss: true,
  },
});
