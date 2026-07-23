import { Helmet } from "react-helmet-async";
import { businessInfo } from "@/data/business";

interface SEOProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
}

export function SEO({ title, description, canonicalUrl }: SEOProps) {
  const siteTitle = businessInfo.legalName;
  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;
  const defaultDesc = `Professional garden maintenance, tidy-ups, and landscaping services in ${businessInfo.primaryArea}.`;
  
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDesc} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDesc} />
      <meta property="og:type" content="website" />
    </Helmet>
  );
}
