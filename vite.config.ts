import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';
// base './' lets the build work from any sub-path (GitHub Pages project URL, Vercel, local preview)
export default defineConfig({base:'./',plugins:[react()]});
