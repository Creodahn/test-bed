import { defineConfig } from 'vite';
import { extensions, classicEmberSupport, ember } from '@embroider/vite';
import { babel } from '@rollup/plugin-babel';

export default defineConfig({
  resolve: {
    dedupe: [
      'ember-source',
      '@glimmer/component',
      '@glimmer/tracking',
      'ember-modifier',
      'ember-element-helper',
    ],
  },
  plugins: [
    classicEmberSupport(),
    ember(),
    // extra plugins here
    babel({
      babelHelpers: 'runtime',
      extensions,
    }),
  ],
});
