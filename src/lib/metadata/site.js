const SITE_NAME = "log";
const SITE_DESCRIPTION = "dohee kwak's log";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const siteConfig = {
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  ogImage: {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: SITE_NAME,
  },
};

export function createSiteMetadata() {
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: siteConfig.name,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    applicationName: siteConfig.name,
    authors: [{ name: "dohee kwak" }],
    creator: "dohee kwak",
    openGraph: {
      type: "website",
      locale: "ko_KR",
      url: siteConfig.url,
      siteName: siteConfig.name,
      title: siteConfig.name,
      description: siteConfig.description,
      images: [siteConfig.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.name,
      description: siteConfig.description,
      images: [siteConfig.ogImage.url],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function createPageMetadata({
  title,
  description,
  path,
  openGraph,
  twitter,
} = {}) {
  const pageTitle = title ?? siteConfig.name;
  const pageDescription = description ?? siteConfig.description;
  const pageUrl = path
    ? new URL(path, siteConfig.url).toString()
    : siteConfig.url;

  return {
    title: pageTitle,
    description: pageDescription,
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: pageUrl,
      images: [siteConfig.ogImage],
      ...openGraph,
    },
    twitter: {
      title: pageTitle,
      description: pageDescription,
      images: [siteConfig.ogImage.url],
      ...twitter,
    },
  };
}
