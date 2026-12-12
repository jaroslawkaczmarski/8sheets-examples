import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 8sheets starts its Workers as ES modules.
  worker: { format: 'es' },
  // Optional: make the page cross-origin isolated so 8sheets can use SharedArrayBuffer.
  // It runs without these headers too. Send the same two from your production server.
  server: { headers: isolation() },
  preview: { headers: isolation() },
});

function isolation() {
  return { 'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Embedder-Policy': 'credentialless' };
}
