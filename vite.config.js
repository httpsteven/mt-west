import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main:       resolve(__dirname, 'index.html'),
        services:   resolve(__dirname, 'services.html'),
        membership: resolve(__dirname, 'membership.html'),
        providers:  resolve(__dirname, 'providers.html'),
        locations:  resolve(__dirname, 'locations.html'),
        about:      resolve(__dirname, 'about.html'),
        careers:    resolve(__dirname, 'careers.html'),
      }
    }
  }
})
