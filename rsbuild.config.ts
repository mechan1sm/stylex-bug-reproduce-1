import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import stylexPlugin from 'unplugin-stylex/rspack';

export default defineConfig({
  plugins: [pluginReact()],
  tools: {
    rspack: {
      plugins: [stylexPlugin({
        stylex: {
          runtimeInjection: false,
        }
      })],
    },
  },
  output: {
    minify: false,
    sourceMap: false,
    emitAssets: true,
    polyfill: 'off',
    distPath: {
      js: '',
      css: '',
    },
    filenameHash: false,
    inlineScripts: false,
    inlineStyles: true,
    assetPrefix: './',
  },
});
