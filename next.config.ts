import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return [
      // Core Section Redirects
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/projects", destination: "/#work", permanent: true },
      { source: "/skills", destination: "/#skills", permanent: true },
      { source: "/certifications", destination: "/#certifications", permanent: true },
      { source: "/portfolio", destination: "/#archive", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },

      // Shortened Project URLs to Canonical Slugs
      { source: "/projects/workers-module", destination: "/projects/workers-module-bagru", permanent: true },
      { source: "/projects/centre-table", destination: "/projects/centre-table-furniture-design", permanent: true },
      { source: "/projects/tide-and-terra", destination: "/projects/tide-and-terra-rooftop-cafe-pune", permanent: true },
      { source: "/projects/universal-toilet", destination: "/projects/universal-toilet-accessible-design", permanent: true },
      { source: "/projects/shulabh", destination: "/projects/shulabh-residential-interior-ahmedabad", permanent: true },
      { source: "/projects/dining-chair", destination: "/projects/dining-chair-furniture-design", permanent: true }
    ];
  }
};

export default nextConfig;
