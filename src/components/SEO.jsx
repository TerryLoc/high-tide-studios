import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteConfig, pageSEO, structuredData } from '../config/site';

export default function SEO({
  page = 'home',
  title,
  description,
  noIndex = false,
  customTitle,
  customDescription,
  structuredDataType = null,
  structuredDataPayload = null,
  videoPayload = null,
}) {
  const location = useLocation();
  const pageData = pageSEO[page] || pageSEO.home;
  const finalTitle = customTitle || title || pageData.title;
  const finalDescription =
    customDescription || description || pageData.description;
  const brandedTitle = finalTitle.includes(siteConfig.name)
    ? finalTitle
    : `${finalTitle} | ${siteConfig.name}`;
  const cleanPath =
    location.pathname === '/'
      ? '/'
      : `/${location.pathname.split('/').filter(Boolean).join('/')}/`;
  const canonicalUrl = `${siteConfig.url}${cleanPath}`;
  const finalImage = `${siteConfig.url}${siteConfig.seo.ogImage}`;

  useEffect(() => {
    document.title = brandedTitle;

    const setMeta = (name, content, isProperty = false) => {
      if (!content) return;
      const attr = isProperty ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const setLink = (rel, href, attributes = {}) => {
      const selector = Object.entries(attributes).reduce(
        (acc, [key, value]) => `${acc}[${key}="${value}"]`,
        `link[rel="${rel}"]`,
      );
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        Object.entries(attributes).forEach(([key, value]) =>
          el.setAttribute(key, value),
        );
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    setMeta('description', finalDescription);
    setMeta('author', siteConfig.fullName);
    setMeta(
      'robots',
      noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    );

    setMeta('og:type', 'website', true);
    setMeta('og:site_name', siteConfig.fullName, true);
    setMeta('og:title', brandedTitle, true);
    setMeta('og:description', finalDescription, true);
    setMeta('og:image', finalImage, true);
    setMeta('og:image:secure_url', finalImage, true);
    setMeta('og:image:type', 'image/jpeg', true);
    setMeta('og:image:width', '1200', true);
    setMeta('og:image:height', '630', true);
    setMeta(
      'og:image:alt',
      `${siteConfig.name} — Professional Podcast & Video Studio`,
      true,
    );
    setMeta('og:locale', 'en_IE', true);

    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', brandedTitle);
    setMeta('twitter:description', finalDescription);
    setMeta('twitter:image', finalImage);
    setMeta(
      'twitter:image:alt',
      `${siteConfig.name} — Professional Podcast & Video Studio`,
    );

    if (noIndex) {
      document
        .querySelectorAll('link[rel="canonical"], link[rel="alternate"]')
        .forEach((el) => el.remove());
      document
        .querySelectorAll('meta[property="og:url"], meta[name="twitter:url"]')
        .forEach((el) => el.remove());
    } else {
      setMeta('og:url', canonicalUrl, true);
      setLink('canonical', canonicalUrl);
    }

    const existing = document.querySelector(
      'script[data-seo="structured-data"]',
    );
    if (existing) existing.remove();

    if (!noIndex) {
      const graph = [
        structuredData.localBusiness,
        structuredData.website,
        structuredData.getWebPageSchema({
          title: brandedTitle,
          description: finalDescription,
          url: canonicalUrl,
          path: cleanPath,
        }),
        structuredData.getBreadcrumbSchema(cleanPath),
      ];

      if (structuredDataType === 'faq' && structuredDataPayload) {
        graph.push(structuredDataPayload);
      } else if (structuredDataType === 'service' && structuredDataPayload) {
        graph.push(structuredData.getServiceSchema(structuredDataPayload));
      } else if (page === 'services') {
        const servicesSchema = structuredData.getServicesPageSchema();
        graph.push(...servicesSchema['@graph']);
      } else {
        graph.push(structuredData.getOrganizationSchema());
      }

      if (videoPayload) {
        graph.push(structuredData.getVideoSchema(videoPayload));
      }

      const schema = { '@context': 'https://schema.org', '@graph': graph };
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo', 'structured-data');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const s = document.querySelector('script[data-seo="structured-data"]');
      if (s) s.remove();
    };
  }, [
    brandedTitle,
    finalDescription,
    noIndex,
    structuredDataType,
    structuredDataPayload,
    videoPayload,
    finalImage,
    page,
    canonicalUrl,
    cleanPath,
  ]);

  return null;
}
