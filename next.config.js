const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: __dirname,
  },
  compiler: {
    styledComponents: true,
  },
};

module.exports = nextConfig;
