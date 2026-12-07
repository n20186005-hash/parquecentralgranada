import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { NearbyCards, NearbyHero } from '@/components/NearbyPlaces';
import { alternatesFor, groupOf, labels, nearby, nearbyPath, photoPath, site } from '@/data/nearby';
import type { Locale } from '@/i18n/routing';

type Props = {params: Promise<{locale: Locale}>};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  const {title, summary: description} = labels[locale];
  const url = site + nearbyPath(locale);
  const images = [photoPath('catedral')];
  return {
    title, description,
    alternates: {canonical: url, languages: alternatesFor()},
    openGraph: {title, description, url, images},
    twitter: {card: 'summary_large_image', title, description, images},
  };
}

export default async function NearbyIndex({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = labels[locale];
  return (
    <>
      <Header />
      <main>
        <NearbyHero img={photoPath('catedral')} title={t.title}>
          <p className="mb-3 max-w-2xl text-lg">{t.summary}</p>
          <a className="underline" href={`/${locale}`}>{t.home}</a>
        </NearbyHero>
        <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6">
          {(['city', 'lake', 'regional'] as const).map((group) => (
            <section key={group}>
              <h2 className="mb-5 text-3xl font-semibold">{t[group]}</h2>
              <NearbyCards locale={locale} places={nearby.filter((place) => groupOf(place) === group)} />
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
