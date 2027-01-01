import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the custom domain from the origin root. Using an absolute
// base keeps lazy-loaded chunks and public assets valid on both the custom
// domain and the repository preview URL.
export default defineConfig({plugins:[react()],base:'/'});
