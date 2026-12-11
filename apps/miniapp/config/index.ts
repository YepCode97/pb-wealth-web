import { defineConfig } from '@tarojs/cli';

export default defineConfig({
  projectName: 'pb-wealth-miniapp',
  date: '2026-12-11',
  designWidth: 375,
  deviceRatio: {
    375: 2,
    640: 2.34 / 2,
    750: 1,
    828: 1.81 / 2,
  },
  sourceRoot: 'src',
  outputRoot: 'dist',
  framework: 'react',
  compiler: 'webpack5',
  mini: {},
});
