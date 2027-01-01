import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {StaticHome} from './src/staticHome';

// Relative URLs support both the custom domain and the project subpath.
export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'static-homepage',
      apply: 'build',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html.replace('<!--homepage-->', () => renderToStaticMarkup(createElement(StaticHome)));
        }
      }
    }
  ]
});
