module.exports = {
  reactStrictMode: false,
  poweredByHeader: false,
  allowedDevOrigins: [
    "http://192.168.18.237:3000",
    "http://192.168.18.237:3001",
    "http://localhost:3000",
    "http://localhost:3001",
    "http://192.168.31.147:3000",
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
        pathname: "/**",
      },
    ],
    qualities: [75, 90, 100],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Canonical host: force www (matches canonicals + sitemap)
      {
        source: "/:path*",
        has: [{ type: "host", value: "raastarealty.com" }],
        destination: "https://www.raastarealty.com/:path*",
        permanent: true,
      },
      // Legacy WordPress URLs -> new routes (reclaim old links / indexed pages)
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/about-us/:path*", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/contact-us/:path*", destination: "/contact", permanent: true },
      { source: "/our-team", destination: "/about", permanent: true },
      { source: "/careers", destination: "/career", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-and-conditions", destination: "/terms", permanent: true },
      { source: "/terms-of-service", destination: "/terms", permanent: true },
      { source: "/projects", destination: "/properties", permanent: true },
      { source: "/projects/:path*", destination: "/properties", permanent: true },
      { source: "/property/:path*", destination: "/properties", permanent: true },
      { source: "/listings/:path*", destination: "/properties", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/wp-admin/:path*", destination: "/", permanent: true },
      { source: "/wp-login.php", destination: "/", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
      {
        source: "/registration",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/jobs",
        destination: "/career",
        permanent: true,
      },
      {
        source: "/all-projects/:path*",
        destination: "/properties",
        permanent: true,
      },
    ];
  },
  compress: true,
};
