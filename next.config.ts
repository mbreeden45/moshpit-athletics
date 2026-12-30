import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Pages from the old WooCommerce store that search engines still know.
  // (Old /product/<slug>/ pages are handled by app/product/[...path]/route.ts.)
  async redirects() {
    return ["/shop", "/shop/:path*", "/product-category/:path*", "/cart", "/checkout", "/my-account", "/my-account/:path*"].map(
      (source) => ({ source, destination: "/", permanent: true }),
    ).concat(
      // "all" is the home page.
      ["/collections", "/collections/all"].map((source) => ({ source, destination: "/", permanent: true })),
      // Slug the Bridgers tee briefly had after it was recreated in Printify.
      { source: "/products/chain-reaction-forever", destination: "/products/the-chain-reaction-tee", permanent: true },
      // Likely guesses for the scene pages.
      ...[["college-sports", "college"], ["college-football", "college"], ["pop-punk", "emo"], ["band-tees", "emo"]].map(([from, to]) => ({
        source: `/collections/${from}`,
        destination: `/collections/${to}`,
        permanent: true,
      })),
      {
        source: "/products/vintage-1987-final-showdown-football-t-shirt",
        destination: "/products/the-final-showdown-tee",
        permanent: true,
      },
      {
        source: "/products/the-25-roses-tee-usc-trojans-25x-rose-bowl-champions-shirt",
        destination: "/products/the-25-roses-tee",
        permanent: true,
      },
      { source: "/products/bridgers-26-skeleton-graphic-tee", destination: "/products/the-skeleton-hoops-tee", permanent: true },
    );
  },
  images: {
    // Resizing is done by Printify's image API (see lib/image-loader.ts), not Vercel.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    remotePatterns: [
      { protocol: "https", hostname: "images-api.printify.com" },
      { protocol: "https", hostname: "images.printify.com" },
      // Custom uploads attached to products (e.g. lifestyle shots) are served from Printify's CloudFront.
      { protocol: "https", hostname: "d123s6f1z9g2wk.cloudfront.net" },
    ],
  },
};

export default nextConfig;
