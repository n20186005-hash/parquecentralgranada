import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { NearbyCards, NearbyHero } from '@/components/NearbyPlaces';
import { alternatesFor, details, directions, groupOf, labels, mapSearch, nearby, nearbyPath, photoPath, ratingFor, site, source } from '@/data/nearby';
import { boarding, boardingMaps, boardingSource, creditNote, lakeshoreLinks } from '@/data/lakeshore';
import { observationFor } from '@/data/observations';
import { visitLabels, visitPlan, visitType } from '@/data/visit-plans';
import type { Locale } from '@/i18n/routing';

type Props = {params: Promise<{locale: Locale; slug: string}>};

// Render details on request so a missing prerender cache entry cannot turn a valid slug into a 404.
export const dynamic = 'force-dynamic';

function findPlace(slug: string) {
  const place = nearby.find((item) => item.slug === slug);
  if (!place) notFound();
  return place;
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale, slug} = await params;
  const place = findPlace(slug);
  const {name, description} = place.text[locale];
  const title = `${name} | ${place.town}, ${labels[locale].country}`;
  const url = site + nearbyPath(locale, slug);
  const images = [{url: photoPath(slug), alt: name}];
  return {
    title, description,
    alternates: {canonical: url, languages: alternatesFor(slug)},
    openGraph: {title, description, url, images},
    twitter: {card: 'summary_large_image', title, description, images},
  };
}

function Section({title, children}: {title: string; children: React.ReactNode}) {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-semibold sm:text-3xl">{title}</h2>
      <div className="space-y-3 leading-relaxed text-[var(--text-secondary)]">{children}</div>
    </section>
  );
}

export default async function AttractionPage({params}: Props) {
  const {locale, slug} = await params;
  const place = findPlace(slug);
  setRequestLocale(locale);
  const t = labels[locale];
  const {name, description, photo} = place.text[locale];
  const {hours, tickets, transport, manager, managerSource} = details(place, locale);
  const rating = ratingFor(slug, locale);
  const img = photoPath(slug);
  const map = mapSearch(place);
  const url = site + nearbyPath(locale, slug);
  const coords = place.coordinates?.split(',').map(Number);
  const boardingText = boarding[locale];
  const showBoarding = ['centro-turistico', 'puerto-asese', 'isletas', 'fuerte-san-pablo'].includes(slug);
  const guide = visitLabels[locale];
  const town = guide.towns[place.town as keyof typeof guide.towns] || place.town;
  const address = locale === 'zh' ? `${t.country}·${guide.department}·${town}，${name}`
    : `${name}, ${town}, ${guide.department}, ${t.country}`;
  const firstStop = visitPlan(slug, locale);
  const {type, access} = visitType(place.kind, locale);
  const related = nearby.filter((item) => item.slug !== slug && groupOf(item) === groupOf(place));
  const linked = lakeshoreLinks(slug).flatMap((target) => nearby.filter((item) => item.slug === target));
  const suggestions = linked.length ? linked : [
    ...related.filter((item) => item.town === place.town),
    ...related.filter((item) => item.town !== place.town),
  ].slice(0, 3);
  const observation = observationFor(slug, locale);
  const [tagline, ...introDetails] = description.split(/(?<=[.!?。！？])(?:\s+|(?=[㐀-鿿]))/u);
  const copy = {
    es: {about: `Sobre ${name}`, ask: '¿En qué detalles conviene fijarse?', rules: 'Planes de manejo ambiental', access: 'Consulta de acceso'},
    en: {about: `About ${name}`, ask: 'What details should I look for?', rules: 'Environmental management plans', access: 'Visitor information'},
    zh: {about: `关于${name}`, ask: '到现场有哪些细节值得看？', rules: '环境管理计划', access: '参观咨询'},
  }[locale];
  const reservePlan = ['laguna-apoyo', 'lagunas-mecatepe'].includes(slug)
    ? 'https://www.marena.gob.ni/planes-de-manejo/'
    : undefined;
  const faq = t.questions.map((question, index) => ({
    question,
    answer: [address, transport, hours, tickets, photo][index],
  }));
  if (observation) faq.push({question: copy.ask, answer: observation});
  if (firstStop) faq.push({question: guide.planQuestion, answer: firstStop});
  const facts = [
    [t.name, place.text.es.name],
    [guide.kind, type],
    [guide.local, `${town} · ${t.country}`],
    [guide.setting, t[groupOf(place)]],
    [t.hours, access],
    [t.tickets, tickets],
    ...(manager ? [[t.management, manager]] : []),
    ...(coords ? [[guide.coords, place.coordinates]] : []),
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristAttraction', '@id': site + nearbyPath('es', slug) + '#place',
        url, name, description, alternateName: place.text.es.name,
        image: site + img, hasMap: map,
        address: {'@type': 'PostalAddress', addressLocality: place.town, addressRegion: 'Granada', addressCountry: 'NI'},
        ...(coords && {geo: {'@type': 'GeoCoordinates', latitude: coords[0], longitude: coords[1]}}),
      },
      {
        '@type': 'BreadcrumbList', itemListElement: [
          {'@type': 'ListItem', position: 1, name: t.home, item: site + '/' + locale},
          {'@type': 'ListItem', position: 2, name: t.title, item: site + nearbyPath(locale)},
          {'@type': 'ListItem', position: 3, name, item: url},
        ],
      },
    ],
  };
  const linkStyle = 'font-semibold text-[var(--accent)] underline underline-offset-4';


  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}} />
      <Header />
      <main>
        <NearbyHero title={name} img={img}>
          <p className="mb-2 text-lg">{tagline}</p>
          <p className="mb-4 text-sm">{town} · {access}</p>
          {rating && <p className="mb-3"><a href={rating.source} className="underline">★ {rating.value}</a></p>}
          <a href={map} className="inline-block rounded-full bg-white/20 px-4 py-2 font-semibold hover:bg-white/30">{t.map}</a>
        </NearbyHero>
        <div className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6 sm:py-14">
          <nav className="flex flex-wrap gap-2 text-sm">
            <a className={linkStyle} href={`/${locale}`}>{t.home}</a><span aria-hidden="true">›</span>
            <a className={linkStyle} href={nearbyPath(locale)}>{t.title}</a>
          </nav>
          <Section title={t.about}><p>{introDetails.join(locale === 'zh' ? '' : ' ') || description}</p></Section>
          <Section title={guide.advice}><p>{firstStop}</p></Section>
          <Section title={guide.highlights}>
            <p>{tagline}</p>
            <p>{photo}</p>
          </Section>
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] p-5 sm:p-7">
            <Section title={copy.about}>
              {manager ? (
                <p><strong>{t.management}</strong> · <a className={linkStyle} href={managerSource}>{manager}</a></p>
              ) : (
                <p><strong>{reservePlan ? copy.rules : copy.access}</strong> · <a className={linkStyle} href={reservePlan || managerSource}>{reservePlan ? 'MARENA' : t.contact}</a></p>
              )}
              {slug === 'fortaleza-la-polvora' && <p><a className={linkStyle} href="https://granadaciudadcreativa.com/antigua-fortaleza-la-polvora-y-museo-de-la-revolucion/">{
                {es: 'La orden de construir el depósito de pólvora se emitió en 1748.', en: 'The order to build the gunpowder store was issued in 1748.', zh: '建造这座火药库的命令于 1748 年下达。'}[locale]
              }</a></p>}
            </Section>
          </div>
          <Section title={t.info}>
            <table className="w-full border-collapse rounded-xl bg-[var(--bg-tertiary)] text-left">
              <tbody className="divide-y divide-[var(--border-color)]">
                {facts.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row" className="w-1/3 p-3 align-top font-semibold sm:p-4">{label}</th>
                    <td className="p-3 align-top sm:p-4">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Section>
          <Section title={t.hours}><p>{hours}</p></Section>
          <Section title={t.tickets}><p>{tickets}</p></Section>
          <Section title={t.transport}><p>{transport}</p>{slug === 'isla-zapatera' && <p>{boardingText.zapatera}</p>}</Section>
          {showBoarding && <Section title={boardingText.title}>
            <p>{boardingText.intro}</p>
            <ul className="list-disc space-y-2 pl-5">
              {boardingText.places.slice(0, 2).map((name, index) => (
                <li key={name}><a className={linkStyle} href={boardingMaps[index]}>{name}</a></li>
              ))}
              <li><a className={linkStyle} href={slug === 'puerto-asese' ? directions(place) : nearbyPath(locale, 'puerto-asese')}>{boardingText.places[2]}</a></li>
            </ul>
            {slug === 'fuerte-san-pablo' && <p>{boardingText.fort}</p>}
            <a className={linkStyle} href={boardingSource}>{t.source}</a>
          </Section>}

          <Section title={guide.discovery}><p>{observation}</p></Section>
          <Section title={t.route}>
            <ol className="list-decimal space-y-2 pl-6">
              <li>{firstStop || transport}</li>
              <li>{photo}</li>
              <li>{guide.next} · <a className={linkStyle} href={nearbyPath(locale, suggestions[0].slug)}>{suggestions[0].text[locale].name}</a></li>
            </ol>
          </Section>
          <Section title={guide.notes}><p>{hours}</p>{showBoarding && <p>{boardingText.intro}</p>}</Section>
          <Section title={t.photos}>
            <p>{photo}</p>
            {place.photoCredit ? (
              <p>{creditNote[locale]} · <a href={place.photoSource} className={linkStyle}>{place.photoCredit.author}</a>
                {' · '}<a href={place.photoCredit.license} className={linkStyle}>CC BY-SA</a></p>
            ) : <a className={linkStyle} href={place.photoSource}>{t.photoCredit}</a>}
          </Section>
          <Section title={t.stay}><p>{t.stayText}</p></Section>
          <Section title={t.reviews}>
            {rating && <p><strong>★ {rating.value}</strong> · <a className={linkStyle} href={rating.source}>{rating.detail}</a></p>}
            <a className={linkStyle} href={map}>{t.reviewLink}</a>
          </Section>
          <Section title={t.faq}>
            {faq.map(({question, answer}) => (
              <details key={question} className="rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] p-4">
                <summary className="cursor-pointer font-semibold">{question}</summary><p className="pt-3">{answer}</p>
              </details>
            ))}
            <details className="rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] p-4">
              <summary className="cursor-pointer font-semibold">{guide.nextQuestion}</summary>
              <ul className="list-disc space-y-1 pl-5 pt-3">
                {suggestions.map((stop) => <li key={stop.slug}><a className={linkStyle} href={nearbyPath(locale, stop.slug)}>{stop.text[locale].name}</a></li>)}
              </ul>
            </details>
          </Section>
          <Section title={t.directions}>
            <p>{address}</p>
            <p><a className={linkStyle} href={map}>{t.map}</a></p>
            {coords && place.kind !== 'boat' && <p><a className={linkStyle} href={directions(place)}>{t.directions}</a></p>}
            <p><a className={linkStyle} href={place.visitSource || source}>{place.visitSource ? t.contact : t.source}</a></p>
          </Section>
          <Section title={t.more}>
            <NearbyCards places={suggestions} locale={locale} />
            <a className={linkStyle} href={nearbyPath(locale)}>{t.title}</a>
          </Section>
        </div>
      </main>
      <Footer />
    </>
  );
}
