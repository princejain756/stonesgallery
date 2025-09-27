import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  structuredData?: object;
}

export default function SEO({
  title = "Stones Gallery | Premium Marble Artistry & Sculptures in Bangalore",
  description = "Stones Gallery crafts exquisite marble statues and sculptures in Bangalore. We design and manufacture Hindu religious idols, custom marble statues, decorative artifacts, and architectural elements. Premium craftsmanship • 6+ years experience • Pan-India delivery.",
  keywords = "marble statues, hindu idols, custom marble sculptures, religious statues, decorative artifacts, architectural elements, bangalore marble, stone sculptures, ganesha statue, buddha statue, shiva statue, krishna statue, durga statue, marble artistry, handcrafted sculptures, premium marble, pan india delivery, marble gallery, stone gallery",
  image = "https://stonesgallery.in/android-chrome-512x512.png",
  url = "https://stonesgallery.in/",
  type = "website",
  structuredData
}: SEOProps) {
  const fullTitle = title.includes("Stones Gallery") ? title : `${title} | Stones Gallery`;
  
  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="512" />
      <meta property="og:image:height" content="512" />
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:site_name" content="Stones Gallery" />
      <meta property="og:locale" content="en_IN" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={fullTitle} />
      <meta name="twitter:site" content="@stonesgallery" />
      <meta name="twitter:creator" content="@stonesgallery" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={url} />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}