import { MetadataRoute } from 'next';
import { alternatesFor, nearby, nearbyPath } from '@/data/nearby';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.parquecentralgranada.com';
  const routes = ['', '/privacy-policy', '/terms-of-service', '/cookie-settings'];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of ['es', 'en', 'zh'] as const) {
    for (const slug of [undefined, ...nearby.map((place) => place.slug)]) {
      sitemap.push({
        url: baseUrl + nearbyPath(locale, slug),
        alternates: { languages: alternatesFor(slug) },
      });
    }
    for (const route of routes) {
      const url = `${baseUrl}/${locale}${route}`;
      const languages: Record<string, string> = { 'x-default': `${baseUrl}/es${route}` };
      languages['es-NI'] = `${baseUrl}/es${route}`;
      languages['en'] = `${baseUrl}/en${route}`;
      languages['zh'] = `${baseUrl}/zh${route}`;

      sitemap.push({
        url,
        lastModified: new Date('2026-10-09'),
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
        alternates: {
          languages,
        },
      });
    }
  }

  return sitemap;
}
