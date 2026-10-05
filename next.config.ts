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
    }
  }
};

export default nextConfig;
