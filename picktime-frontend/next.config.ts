import type { NextConfig } from 'next';
import path from 'node:path';

const nextConfig: NextConfig = {
  sassOptions: {
    loadPaths: [
      path.join(__dirname, 'node_modules'),
      path.join(__dirname, 'node_modules/bulma/sass'),
      path.join(__dirname, 'node_modules/bulma/sass/utilities'),
    ],
    quietDeps: true,
  },
};

export default nextConfig;
