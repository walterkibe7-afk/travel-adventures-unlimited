import { useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { DESTINATIONS, DestinationEntry, DestinationGalleryItem } from '../data/editorialData';
import { NavigateFn } from '../components/editorial/EditorialLayout';
import {
  CircularRevealImage,
  EditorialHeading,
  FadeInBlock,
  RevealImage,
} from '../components/editorial/MotionPrimitives';

interface DestinationDetailPageProps {
  slug: DestinationEntry['slug'];
  onNavigate: NavigateFn;
}

export function DestinationDetailPage({ slug, onNavigate }: DestinationDetailPageProps) {
  const dest = DESTINATIONS.find((d) => d.slug === slug) ?? DESTINATIONS[0];
  const others = DESTINATIONS.filter((d) => d.slug !== dest.slug);
  const [lightbox, setLightbox] = useState<DestinationGalleryItem | null>(null);

  const isMara = dest.slug === 'maasai-mara';
  const isNaivasha = dest.slug === 'lake-naivasha';

  return (
    <div>
      {/* Destination Editorial Header / Hero — bespoke layout per destination */}
      <section className="mx-auto max-w-[1440px] px-6 pb-16 pt-12 lg:px-12 lg:pb-24 lg:pt-16">
        <div className="mb-8 flex items-center justify-between border-b border-[rgba(31,25,24,0.16)] pb-4">
          <button
            type="button"
            onClick={() => onNavigate('/destinations')}
            className="inline-flex min-h-[40px] items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[rgba(31,25,24,0.7)] transition-colors hover:text-[#43282A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Destinations</span>
          </button>
          <span className="ed-label text-[#A86438]">{dest.region}</span>
        </div>

        {isNaivasha ? (
          /* Lake Naivasha bespoke centered arched/pill-accent composition */
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <FadeInBlock>
                <p className="ed-label text-[#A86438]">{dest.categoryLabel}</p>
              </FadeInBlock>
              <EditorialHeading
                lines={['Lake', 'Naivasha']}
                immediate
                className="mt-4 text-[clamp(3rem,7vw,6.2rem)] leading-[0.94] text-[#1F1918]"
              />
              <FadeInBlock delayMs={200} className="mt-6 max-w-lg">
                <p className="ed-body text-base lg:text-lg">{dest.summary}</p>
              </FadeInBlock>
            </div>
            <div className="lg:col-span-6">
              <RevealImage
                src={dest.heroImage}
                alt={dest.heroAlt}
                variant="vertical"
                immediate
                parallaxPx={18}
                className="aspect-[4/3] w-full rounded-t-[180px]"
                caption={dest.heroCaption}
              />
            </div>
          </div>
        ) : (
          /* Amboseli & Maasai Mara layered title over expansive cinema frame */
          <div>
            <FadeInBlock>
              <p className="ed-label text-[#A86438]">{dest.categoryLabel}</p>
            </FadeInBlock>
            <EditorialHeading
              lines={
                isMara
                  ? ['Maasai Mara', 'National Reserve']
                  : ['Amboseli', 'National Park']
              }
              immediate
              className="mt-4 text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.93] tracking-[-0.02em] text-[#1F1918]"
            />
            <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-9">
                <RevealImage
                  src={dest.heroImage}
                  alt={dest.heroAlt}
                  variant="vertical"
                  immediate
                  parallaxPx={24}
                  className="aspect-[16/9] w-full"
                  caption={dest.heroCaption}
                />
              </div>
              <FadeInBlock delayMs={240} className="lg:col-span-3">
                <p className="ed-body text-sm leading-relaxed">{dest.summary}</p>
              </FadeInBlock>
            </div>
          </div>
        )}
      </section>

      {/* Section 2: Landscape / Wilderness / Lake */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#E6DCC8]/65 py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <RevealImage
              src={dest.landscapeImage}
              alt={dest.landscapeAlt}
              variant="vertical"
              parallaxPx={20}
              className="aspect-[3/4] w-full"
            />
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <FadeInBlock>
              <p className="ed-label text-[#A86438]">Setting &amp; Terrain</p>
            </FadeInBlock>
            <EditorialHeading
              as="h2"
              lines={[dest.landscapeHeading]}
              className="mt-4 text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] text-[#1F1918]"
            />
            <FadeInBlock delayMs={140} className="mt-6 max-w-2xl space-y-5">
              {dest.landscapeBody.map((para, idx) => (
                <p key={idx} className="ed-body text-base">
                  {para}
                </p>
              ))}
            </FadeInBlock>
          </div>
        </div>
      </section>

      {/* Section 3: Wildlife Focus */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#ECE3D1] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 lg:grid-cols-12 lg:px-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <FadeInBlock>
              <p className="ed-label text-[#A86438]">Ecosystem</p>
            </FadeInBlock>
            <EditorialHeading
              as="h2"
              lines={[dest.wildlifeHeading]}
              className="mt-4 text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] text-[#1F1918]"
            />
            <FadeInBlock delayMs={140} className="mt-6 max-w-xl space-y-5">
              {dest.wildlifeBody.map((para, idx) => (
                <p key={idx} className="ed-body text-base">
                  {para}
                </p>
              ))}
            </FadeInBlock>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <RevealImage
              src={dest.wildlifeImage}
              alt={dest.wildlifeAlt}
              variant="right"
              parallaxPx={18}
              className="aspect-[16/10] w-full"
            />
          </div>
        </div>
      </section>

      {/* Optional Seasonal Section: Great Migration (Maasai Mara only) */}
      {dest.seasonalFeature && (
        <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#43282A] py-20 text-[#ECE3D1] lg:py-28">
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 lg:grid-cols-12 lg:px-12">
            <div className="lg:col-span-6">
              <RevealImage
                src={dest.seasonalFeature.image}
                alt={dest.seasonalFeature.alt}
                variant="vertical"
                parallaxPx={22}
                className="aspect-[4/3] w-full"
              />
            </div>

            <div className="lg:col-span-6 lg:pl-8">
              <FadeInBlock>
                <p className="ed-label text-[#C9A97E]">{dest.seasonalFeature.label}</p>
              </FadeInBlock>
              <EditorialHeading
                as="h2"
                lines={['The Great', 'Migration']}
                className="mt-4 text-[clamp(2.2rem,4.5vw,3.9rem)] leading-[0.98] text-[#ECE3D1]"
              />
              <FadeInBlock delayMs={160} className="mt-6 max-w-xl space-y-5">
                {dest.seasonalFeature.body.map((para, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-[#ECE3D1]/80">
                    {para}
                  </p>
                ))}
              </FadeInBlock>
            </div>
          </div>
        </section>
      )}

      {/* Section 4: Experiences */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#E6DCC8]/55 py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[rgba(31,25,24,0.16)] pb-8 md:flex-row md:items-end">
            <div>
              <p className="ed-label text-[#A86438]">In The Field</p>
              <EditorialHeading
                as="h2"
                lines={[isMara ? 'Safari Experiences' : 'Field Experiences']}
                className="mt-3 text-[clamp(2rem,4vw,3.2rem)] leading-tight text-[#1F1918]"
              />
            </div>
            <CircularRevealImage
              src={dest.heroImage}
              alt={dest.shortName}
              className="h-20 w-20 border border-[rgba(31,25,24,0.16)]"
            />
          </div>

          <div className="mt-10 divide-y divide-[rgba(31,25,24,0.16)]">
            {dest.experiences.map((exp, idx) => (
              <FadeInBlock
                key={exp.index}
                delayMs={idx * 90}
                className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline"
              >
                <span className="ed-label tabular-nums text-[#A86438] md:col-span-2">
                  {exp.index}
                </span>
                <h3 className="font-editorial text-2xl text-[#1F1918] md:col-span-4">
                  {exp.title}
                </h3>
                <p className="ed-body text-base md:col-span-6">{exp.detail}</p>
              </FadeInBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Photography Gallery with Varied Editorial Proportions */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#ECE3D1] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <FadeInBlock>
            <p className="ed-label text-[#A86438]">Field Plate Studies</p>
            <EditorialHeading
              as="h2"
              lines={['Photography', 'Gallery']}
              className="mt-3 text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] text-[#1F1918]"
            />
          </FadeInBlock>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
            {dest.gallery.map((item, i) => {
              const spanClass =
                item.aspect === 'wide'
                  ? 'lg:col-span-6'
                  : item.aspect === 'portrait' || item.aspect === 'tall'
                    ? 'lg:col-span-3'
                    : 'lg:col-span-3';
              const aspectClass =
                item.aspect === 'wide'
                  ? 'aspect-[16/10]'
                  : item.aspect === 'portrait'
                    ? 'aspect-[3/4]'
                    : item.aspect === 'tall'
                      ? 'aspect-[3/4]'
                      : 'aspect-square';

              return (
                <div key={item.id} className={`${spanClass} ${i === 2 ? 'lg:mt-14' : ''}`}>
                  <button
                    type="button"
                    onClick={() => setLightbox(item)}
                    className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#43282A]"
                    aria-label={`Inspect photograph: ${item.alt}`}
                  >
                    <RevealImage
                      src={item.src}
                      alt={item.alt}
                      variant="vertical"
                      parallaxPx={12}
                      objectPosition={item.objectPosition ?? 'center center'}
                      className={`${aspectClass} w-full cursor-zoom-in transition-opacity hover:opacity-90`}
                      caption={item.caption}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Enquiry CTA + Next Destination */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#E6DCC8] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <FadeInBlock>
              <p className="ed-label text-[#A86438]">Quotation &amp; Planning</p>
            </FadeInBlock>
            <EditorialHeading
              as="h2"
              lines={[dest.enquiryHeadline]}
              className="mt-4 text-[clamp(2.1rem,4.2vw,3.6rem)] leading-[1.0] text-[#1F1918]"
            />
            <FadeInBlock delayMs={140} className="mt-5 max-w-lg">
              <p className="ed-body text-base">{dest.enquiryCopy}</p>
              <button
                type="button"
                onClick={() => onNavigate(`/enquire?destination=${encodeURIComponent(dest.name)}`)}
                className="mt-8 inline-flex min-h-[44px] items-center gap-3 bg-[#43282A] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#ECE3D1] transition-colors hover:bg-[#A86438]"
              >
                <span>Request {dest.shortName} Quotation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </FadeInBlock>
          </div>

          <div className="border-t border-[rgba(31,25,24,0.16)] pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="ed-label text-[rgba(31,25,24,0.58)]">Continue Reading</p>
            <div className="mt-6 space-y-6">
              {others.map((other) => (
                <button
                  key={other.slug}
                  type="button"
                  onClick={() => onNavigate(`/destinations/${other.slug}`)}
                  className="group flex w-full items-center justify-between border-b border-[rgba(31,25,24,0.16)] pb-4 text-left"
                >
                  <div>
                    <span className="ed-label text-[#A86438]">{other.number}</span>
                    <p className="mt-1 font-editorial text-2xl text-[#1F1918] group-hover:text-[#43282A]">
                      {other.name}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#43282A] transition-transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Viewer */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1918]/92 p-6"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close photograph"
            className="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center border border-[#ECE3D1]/35 text-[#ECE3D1] hover:bg-[#ECE3D1] hover:text-[#1F1918]"
          >
            <X className="h-5 w-5" />
          </button>
          <figure className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto object-contain"
            />
            <figcaption className="mt-4 text-center font-sans-editorial text-sm italic text-[#ECE3D1]/80">
              {lightbox.caption}
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
