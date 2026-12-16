import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      './src/assets/**/*.svg': {
        loaders: [
          {
            loader: require.resolve('@svgr/webpack'),
            options: {
              icon: true,
              typescript: true,
              dimensions: false
            }
          }
        ],
        as: '*.js'
      }
    },
    resolveAlias: {
      // 기존 canvas 설정 유지
      'pdfjs-dist': 'pdfjs-dist/legacy/build/pdf.mjs'
    }
  }
};

export default nextConfig;
