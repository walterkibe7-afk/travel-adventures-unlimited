import { ArrowRight } from 'lucide-react';
import { DESTINATIONS, PHOTOS } from '../data/editorialData';
import { NavigateFn } from '../components/editorial/EditorialLayout';
import {
  CircularRevealImage,
  EditorialHeading,
  FadeInBlock,
  RevealImage,
} from '../components/editorial/MotionPrimitives';
import { SafariGallery } from '../components/editorial/SafariGallery';

interface DestinationsPageProps {
  onNavigate: NavigateFn;
}

export function DestinationsPage({ onNavigate }: DestinationsPageProps) {
  const [amboseli, mara, naivasha] = DESTINATIONS;

  return (
    <div>
      {/* SECTION 1: Editorial Introduction */}
      <section id="explore-the-wild" className="mx-auto max-w-[1440px] px-6 pb-16 pt-14 md:px-10 md:pb-24 md:pt-20 lg:px-12 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-12">
          <div className="min-w-0 md:col-span-6">
            <FadeInBlock>
              <p className="ed-label text-[#A86438]">Our Destinations</p>
            </FadeInBlock>
            <EditorialHeading
              lines={['Explore', 'The Wild']}
              immediate
              className="mt-4 max-w-full text-[clamp(2.4rem,4.8vw,5.1rem)] leading-[1.02] tracking-[-0.02em] text-[#1F1918]"
            />
            <FadeInBlock delayMs={240} className="mt-6 max-w-lg">
              <p className="ed-body text-[15px] md:text-base lg:text-[17px]">
                From the snow-capped silhouette rising behind Amboseli’s elephant herds to the vast
                savannah plateaus of the Maasai Mara and the still dawn waters of Lake Naivasha, each
                Kenyan landscape moves to its own quiet rhythm.
              </p>
            </FadeInBlock>
          </div>

          <div className="min-w-0 md:col-span-6">
            <RevealImage
              src={PHOTOS.maraSavannahSafari}
              alt="Open Kenyan savannah at golden hour with acacia silhouettes and safari Land Cruiser"
              variant="vertical"
              immediate
              parallaxPx={18}
              className="aspect-[16/10] w-full"
              caption="Maasai Mara grasslands — late afternoon light."
            />
          </div>
        </div>

        {/* Hairline Section Index */}
        <div className="mt-12 grid grid-cols-1 gap-3 border-t border-[rgba(31,25,24,0.16)] pt-6 md:mt-16 md:grid-cols-3 md:gap-5 lg:gap-8">
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.slug}
              type="button"
              onClick={() => onNavigate(`/destinations/${dest.slug}`)}
              className="group flex min-w-0 items-baseline justify-between gap-2.5 border-b border-[rgba(31,25,24,0.12)] py-2.5 text-left transition-colors hover:border-[#A86438] md:border-transparent"
            >
              <span className="flex min-w-0 items-baseline gap-2.5 lg:gap-3">
                <span className="ed-label shrink-0 tabular-nums text-[#A86438]">{dest.number}</span>
                <span className="whitespace-nowrap font-editorial text-[17px] text-[#1F1918] group-hover:text-[#43282A] lg:text-xl">
                  {dest.shortName}
                </span>
              </span>
              <span className="ed-label shrink-0 text-[rgba(31,25,24,0.55)] group-hover:text-[#A86438]">
                View
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 2: Destination Showcase — Alternating Editorial Compositions */}
      {/* 01 · Amboseli National Park */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#E6DCC8]/55 py-16 md:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
          <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-16">
            <div className="md:col-span-6 lg:col-span-7">
              <RevealImage
                src={amboseli.heroImage}
                alt={amboseli.heroAlt}
                variant="left"
                parallaxPx={20}
                className="aspect-[16/10] w-full"
                caption={amboseli.heroCaption}
              />
            </div>

            <div className="md:col-span-6 lg:col-span-5">
              <FadeInBlock>
                <div className="flex items-center gap-3">
                  <span className="ed-label tabular-nums text-[#A86438]">{amboseli.number}</span>
                  <span aria-hidden="true" className="text-[rgba(31,25,24,0.3)]">/</span>
                  <span className="ed-label text-[rgba(31,25,24,0.68)]">{amboseli.categoryLabel}</span>
                </div>
              </FadeInBlock>

              <EditorialHeading
                as="h2"
                lines={['Amboseli', 'National Park']}
                className="mt-5 text-[clamp(2.1rem,4.3vw,3.9rem)] leading-[0.98] text-[#1F1918]"
              />

              <FadeInBlock delayMs={150} className="mt-6">
                <p className="ed-body text-[15px] md:text-base">{amboseli.summary}</p>
                <div className="mt-8 flex items-center gap-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/destinations/${amboseli.slug}`)}
                    className="group inline-flex min-h-[44px] items-center gap-3 border-b border-[#43282A] pb-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#43282A] transition-colors hover:border-[#A86438] hover:text-[#A86438]"
                  >
                    <span>Explore Destination</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </FadeInBlock>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Maasai Mara National Reserve — Right-aligned tall composition */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#ECE3D1] py-16 md:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
          <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-16">
            <div className="order-2 md:order-1 md:col-span-6 lg:col-span-5">
              <FadeInBlock>
                <div className="flex items-center gap-3">
                  <span className="ed-label tabular-nums text-[#A86438]">{mara.number}</span>
                  <span aria-hidden="true" className="text-[rgba(31,25,24,0.3)]">/</span>
                  <span className="ed-label text-[rgba(31,25,24,0.68)]">{mara.categoryLabel}</span>
                </div>
              </FadeInBlock>

              <EditorialHeading
                as="h2"
                lines={['Maasai Mara', 'National Reserve']}
                className="mt-5 text-[clamp(2.1rem,4.3vw,3.9rem)] leading-[0.98] text-[#1F1918]"
              />

              <FadeInBlock delayMs={150} className="mt-6">
                <p className="ed-body text-[15px] md:text-base">{mara.summary}</p>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/destinations/${mara.slug}`)}
                    className="group inline-flex min-h-[44px] items-center gap-3 border-b border-[#43282A] pb-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#43282A] transition-colors hover:border-[#A86438] hover:text-[#A86438]"
                  >
                    <span>Explore Destination</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                  <CircularRevealImage
                    src={PHOTOS.maraMigration}
                    alt="Seasonal wildebeest river crossing in Maasai Mara"
                    className="h-16 w-16 border border-[rgba(31,25,24,0.2)]"
                  />
                </div>
              </FadeInBlock>
            </div>

            <div className="order-1 md:order-2 md:col-span-6 lg:col-span-7">
              <div className="grid items-end gap-5 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <RevealImage
                    src={mara.heroImage}
                    alt={mara.heroAlt}
                    variant="vertical"
                    parallaxPx={20}
                    className="aspect-[4/3] w-full"
                    caption={mara.heroCaption}
                  />
                </div>
                <div className="hidden lg:col-span-4 lg:block">
                  <RevealImage
                    src={PHOTOS.acaciaGiraffePortrait}
                    alt="Giraffe beneath umbrella acacia on open plain"
                    variant="vertical"
                    parallaxPx={-16}
                    className="aspect-[3/4] w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Lake Naivasha — Rounded pill showcase */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#E6DCC8]/75 py-16 md:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
          <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-16">
            <div className="md:col-span-6">
              <RevealImage
                src={naivasha.heroImage}
                alt={naivasha.heroAlt}
                variant="pill"
                parallaxPx={16}
                className="mx-auto aspect-[4/3] w-full max-w-[560px]"
              />
              <p className="mt-4 text-center font-sans-editorial text-xs italic text-[rgba(31,25,24,0.62)]">
                {naivasha.heroCaption}
              </p>
            </div>

            <div className="md:col-span-6">
              <FadeInBlock>
                <div className="flex items-center gap-3">
                  <span className="ed-label tabular-nums text-[#A86438]">{naivasha.number}</span>
                  <span aria-hidden="true" className="text-[rgba(31,25,24,0.3)]">/</span>
                  <span className="ed-label text-[rgba(31,25,24,0.68)]">{naivasha.categoryLabel}</span>
                </div>
              </FadeInBlock>

              <EditorialHeading
                as="h2"
                lines={['Lake Naivasha']}
                className="mt-5 text-[clamp(2.1rem,4.3vw,3.9rem)] leading-[0.98] text-[#1F1918]"
              />

              <FadeInBlock delayMs={150} className="mt-6 max-w-lg">
                <p className="ed-body text-[15px] md:text-base">{naivasha.summary}</p>
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/destinations/${naivasha.slug}`)}
                    className="group inline-flex min-h-[44px] items-center gap-3 border-b border-[#43282A] pb-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#43282A] transition-colors hover:border-[#A86438] hover:text-[#A86438]"
                  >
                    <span>Explore Destination</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </FadeInBlock>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2B: Responsive Wildlife Masonry Gallery */}
      <SafariGallery />

      {/* SECTION 3: Closing Enquiry Section */}
      <section className="relative overflow-hidden bg-[#43282A] text-[#ECE3D1]">
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-16 md:grid-cols-12 md:px-10 md:py-24 lg:gap-12 lg:px-12 lg:py-28">
          <div className="md:col-span-6">
            <FadeInBlock>
              <p className="ed-label text-[#C9A97E]">Tailored Itineraries</p>
            </FadeInBlock>
            <EditorialHeading
              as="h2"
              lines={['Design Your', 'Kenyan Route']}
              className="mt-5 text-[clamp(2.1rem,4.6vw,4.2rem)] leading-[0.96] text-[#ECE3D1]"
            />
            <FadeInBlock delayMs={180} className="mt-6 max-w-md">
              <p className="text-[15px] leading-relaxed text-[#ECE3D1]/78 md:text-base">
                Combine Amboseli, the Maasai Mara, and Lake Naivasha at your own pace. Share your
                preferred season and group size for a custom quotation.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/enquire')}
                  className="inline-flex min-h-[44px] items-center gap-3 bg-[#ECE3D1] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#43282A] transition-colors hover:bg-[#A86438] hover:text-[#ECE3D1]"
                >
                  <span>Request Quotation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/packages')}
                  className="inline-flex min-h-[44px] items-center border border-[#ECE3D1]/35 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#ECE3D1] transition-colors hover:border-[#ECE3D1]"
                >
                  <span>View Package Templates</span>
                </button>
              </div>
            </FadeInBlock>
          </div>

          <div className="md:col-span-6">
            <RevealImage
              src={PHOTOS.savannahSunset}
              alt="Twilight across the Kenyan savannah horizon"
              variant="vertical"
              parallaxPx={16}
              className="aspect-[16/10] w-full"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
