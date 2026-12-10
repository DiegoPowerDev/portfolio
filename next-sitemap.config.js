/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.diego-torres.dev",
  generateRobotsTxt: true,
  sitemapSize: 7000,
  // "/en" se sirve en "/" (src/proxy.ts); "/es" es la versión en español
  exclude: ["/en", "/en/*", "/api/*"],
  // "/" no existe como página en el build (la reescribe el proxy): se añade a mano
  additionalPaths: async (config) => [await config.transform(config, "/")],
  robotsTxtOptions: {
    additionalSitemaps: [],
  },
};
