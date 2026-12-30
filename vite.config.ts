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
                  name: 'aluminium-technical',
                  test: /src[\\/]data[\\/]materials[\\/]aluminium[\\/]/,
                  priority: 16,
                },
                {
                  name: 'catalog-data',
                  test: /src[\\/]data[\\/](materials|product-types|navigation|site-config)[\\/]/,
                  priority: 15,
                },
                {
                  name: 'technical-specs',
                  test: /src[\\/]data[\\/]technical[\\/](chemical-compositions|mechanical-properties|physical-properties|material-standards|grade-equivalents|product-specifications|technical-faqs)/,
                  priority: 14,
                },
                {
                  name: 'technical-profiles',
                  test: /src[\\/]data[\\/]technical[\\/](grade-profiles-ferrous|grade-profiles-nonferrous|material-category-profiles)/,
                  priority: 13,
                },
                {
                  name: 'calculators',
                  test: /src[\\/](lib[\\/]calculators|components[\\/]calculators|pages[\\/]Calculator)/,
                  priority: 11,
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
