import { Helmet } from "react-helmet-async";

export const SITE_URL = "https://brightemmanuel.org";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/logo152.jpg`;

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  twitterHandle?: string;
  canonical?: string;
  type?: string;
  name?: string;
  noindex?: boolean;
}

const SEO = ({
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
  ogImage = DEFAULT_OG_IMAGE,
  ogUrl,
  twitterTitle,
  twitterDescription,
  twitterImage,
  twitterHandle = "@brightafia",
  canonical,
  noindex,
  type = "website",
  name = "Bright Emmanuel Afia",
}: SEOProps) => {
  return (
    <Helmet>
      {/* Standard metadata tags */}
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="author" content={name} />
      {canonical && !noindex && <link rel="canonical" href={canonical} />}
      <meta
        name="robots"
        content={noindex ? "noindex, nofollow" : "index, follow"}
      />

      {/* Opengraph tags */}
      {ogTitle || title ? (
        <meta property="og:title" content={ogTitle || title} />
      ) : null}
      {ogDescription || description ? (
        <meta
          property="og:description"
          content={ogDescription || description}
        />
      ) : null}
      {ogImage ? <meta property="og:image" content={ogImage} /> : null}
      {(ogUrl || canonical) && !noindex ? (
        <meta property="og:url" content={ogUrl || canonical} />
      ) : null}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={name} />

      {/* Twitter tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={twitterHandle} />
      <meta name="twitter:site" content={twitterHandle} />
      {twitterTitle || title ? (
        <meta name="twitter:title" content={twitterTitle || title} />
      ) : null}
      {twitterDescription || description ? (
        <meta
          name="twitter:description"
          content={twitterDescription || description}
        />
      ) : null}
      {twitterImage || ogImage ? (
        <meta name="twitter:image" content={twitterImage || ogImage} />
      ) : null}
    </Helmet>
  );
};

export default SEO;
