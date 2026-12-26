import type { NextConfig } from "next";
import type { Locale } from "./i18n/locales";
import { detailSegments, routeSegments, sitePath, type SiteSection } from "./i18n/routes";

const localizedRoutes = (Object.keys(routeSegments) as SiteSection[]).flatMap((section) => {
  const locales = Object.keys(routeSegments[section]) as Locale[];
  const detailIds = Object.keys(detailSegments[section] ?? {});
  const slugs = section === "tours" || section === "blog" ? [":slug"] : detailIds;

  return locales.flatMap((locale) => [undefined, ...slugs].map((slug) => {
    const suffix = slug ? `/${slug}` : "";
    return {
      internal: `/${locale}/${section}${suffix}`,
      canonical: sitePath(locale, section, slug),
      oldDetailPath: `${sitePath(locale, section)}${suffix}`,
    };
  }));
});

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  redirects() {
    return localizedRoutes.flatMap(({ internal, canonical, oldDetailPath }) =>
      [...new Set([internal, oldDetailPath])]
        .filter((source) => source !== canonical)
        .map((source) => ({ source, destination: canonical, permanent: true })),
    );
  },
  rewrites() {
    return localizedRoutes
      .filter(({ internal, canonical }) => internal !== canonical)
      .map(({ internal, canonical }) => ({ source: canonical, destination: internal }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
