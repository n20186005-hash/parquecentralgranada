import type { Locale } from '@/i18n/routing';
import { labels, nearby, nearbyPath, photoPath, type Attraction } from '@/data/nearby';

export function NearbyCards({places, locale}: {places: Attraction[]; locale: Locale}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {places.map((place) => (
        <li key={place.slug} className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)]">
          <a className="group block h-full" href={nearbyPath(locale, place.slug)}>
            <img src={photoPath(place.slug)} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
            <div className="p-4">
              <h3 className="text-lg font-semibold group-hover:underline">{place.text[locale].name}</h3>
              <p className="text-sm text-[var(--text-secondary)]">{place.town}</p>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function NearbyPlaces({locale}: {locale: Locale}) {
  const t = labels[locale];
  return (
    <section className="section-padding" id="nearby">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-4 text-3xl font-semibold"><a className="hover:underline" href={nearbyPath(locale)}>{t.title}</a></h2>
        <p className="mb-6 text-[var(--text-secondary)]">{t.summary}</p>
        <NearbyCards locale={locale} places={nearby.filter((place) => ['catedral', 'iglesia-guadalupe', 'calle-la-calzada'].includes(place.slug))} />
        <a className="mt-6 inline-block font-semibold text-[var(--accent)] underline" href={nearbyPath(locale)}>{t.more}</a>
      </div>
    </section>
  );
}

export function NearbyHero({img, title, children}: {img: string; title: string; children: React.ReactNode}) {
  return (
    <section className="relative flex min-h-[54svh] items-end overflow-hidden bg-[#193728] px-4 pb-10 pt-24 sm:px-6">
      <img src={img} alt={title} className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 bg-[var(--hero-overlay)]" />
      <div className="relative mx-auto w-full max-w-4xl text-white">
        <h1 className="mb-4 text-4xl font-bold sm:text-6xl">{title}</h1>
        {children}
      </div>
    </section>
  );
}
