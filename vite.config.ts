import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import pkg from './package.json' with { type: 'json' }

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  define: {
    // Versión que se enseña en pantalla: la de package.json sin el último número (1.2.0 → 1.2).
    __APP_VERSION__: JSON.stringify(pkg.version.replace(/\.0$/, '')),
    // GitHub Actions define GITHUB_SHA: si está vacío, lo que se ve no es la web publicada.
    __APP_COMMIT__: JSON.stringify(process.env.GITHUB_SHA?.slice(0, 7) ?? ''),
  },
  // En local se sirve en la raíz; el despliegue en GitHub Pages fija BASE_PATH=/pasapalabra/.
  base: process.env.BASE_PATH ?? '/',
})
