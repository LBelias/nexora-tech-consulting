import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// Relative URLs support both the custom domain and the project subpath.
export default defineConfig({plugins:[react()],base:'./'});
