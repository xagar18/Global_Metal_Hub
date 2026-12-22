import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild
    ? undefined
    : {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                {
                  name: 'vendor-react',
                  test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                  priority: 30,
                },
                {
                  name: 'vendor-router',
                  test: /node_modules[\\/]react-router[\\/]/,
                  priority: 25,
                },
                {
                  name: 'vendor-icons',
                  test: /node_modules[\\/]lucide-react[\\/]/,
                  priority: 20,
                },
                {
                  name: 'catalog-data',
                  test: /src[\\/]data[\\/](materials|product-types|navigation|site-config)[\\/]/,
                  priority: 15,
                },
                {
                  name: 'corporate-data',
                  test: /src[\\/]data[\\/](company|industries|quality|technical-resources|contact)[\\/]/,
                  priority: 10,
                },
              ],
            },
          },
        },
      },
}))
