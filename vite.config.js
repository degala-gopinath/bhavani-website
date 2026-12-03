import {defineConfig} from 'vite';

// Plain Vite + React (JSX is handled by esbuild). The SSR build is only used for pre-rendering.
export default defineConfig(({isSsrBuild}) => ({
  esbuild: {jsx: 'automatic'},
  build: {
    copyPublicDir: !isSsrBuild,
    assetsInlineLimit: 0,
    target: 'es2019',
    cssMinify: true,
    reportCompressedSize: false,
    // React + router change rarely → their own file stays cached between site updates.
    rollupOptions: isSsrBuild ? {} : {
      output: {manualChunks: id => (/node_modules\/(react|react-dom|react-router|react-router-dom|@remix-run|scheduler)\//.test(id) ? 'vendor' : undefined)}
    }
  }
}));
