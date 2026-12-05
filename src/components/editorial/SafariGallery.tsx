import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import {
  EditorialHeading,
  FadeInBlock,
  RevealImage,
} from './MotionPrimitives';

export interface SafariGalleryItem {
  id: string;
  plate: string;
  src: string;
  alt: string;
  caption: string;
  orientation: 'landscape' | 'portrait';
  locationHint?: string;
}

export const DEFAULT_SAFARI_GALLERY_ITEMS: SafariGalleryItem[] = [
  {
    id: 'sg-01',
    plate: 'Fig. 01',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_1.46.59_PM__1__0416950f.jpeg',
    alt: 'Two African elephants standing beneath a lone umbrella acacia tree on golden savannah grass',
    caption: 'Midday shade beneath an acacia tree across open Kenyan grasslands.',
    orientation: 'portrait',
    locationHint: 'Open Savannah',
  },
  {
    id: 'sg-02',
    plate: 'Fig. 02',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_1.47.00_PM__2__31e26bf0.jpeg',
    alt: 'Herd of African elephants with a calf and white egrets moving together across golden grass',
    caption: 'Matriarchal elephant herd crossing the flats accompanied by cattle egrets.',
    orientation: 'landscape',
    locationHint: 'Southern Plains',
  },
  {
    id: 'sg-03',
    plate: 'Fig. 03',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_1.46.58_PM_00261c2c.jpeg',
    alt: 'Cheetah resting quietly in dry savannah grass framed from a safari vehicle window',
    caption: 'Quiet afternoon sighting of a resting cheetah along the grass margin.',
    orientation: 'portrait',
    locationHint: 'Savannah Ridge',
  },
  {
    id: 'sg-04',
    plate: 'Fig. 04',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_1.46.58_PM__1__5bf8f897.jpeg',
    alt: 'Pod of hippos surfaced in calm olive-green river waters beneath an earthen riverbank',
    caption: 'Hippo pod keeping cool along slow-moving river bends.',
    orientation: 'landscape',
    locationHint: 'River Corridor',
  },
  {
    id: 'sg-05',
    plate: 'Fig. 05',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_1.46.59_PM_662196e6.jpeg',
    alt: 'Secretary bird striding across open scrub grassland beneath wide blue skies',
    caption: 'A solitary secretary bird foraging across sweeping highland plains.',
    orientation: 'portrait',
    locationHint: 'Highland Plains',
  },
  {
    id: 'sg-06',
    plate: 'Fig. 06',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_1.46.59_PM__2__e891f615.jpeg',
    alt: 'Three elephants grazing through golden savannah grass beneath distant blue hills',
    caption: 'Three bulls feeding slowly beneath distant Rift Valley escarpments.',
    orientation: 'landscape',
    locationHint: 'Savannah Basin',
  },
  {
    id: 'sg-07',
    plate: 'Fig. 07',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_1.47.01_PM_4a784c04.jpeg',
    alt: 'Glowing golden African sunset framed by tree branches and seen from a safari vehicle window',
    caption: 'Final light settling behind lone savannah branches at the end of a drive.',
    orientation: 'portrait',
    locationHint: 'Dusk Horizon',
  },
  {
    id: 'sg-08',
    plate: 'Fig. 08',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_1.46.59_PM__3__28878532.jpeg',
    alt: 'Two Cape buffalo standing in golden grass beside wooded foothills',
    caption: 'Cape buffalo pausing along marshy grass near wooded valley slopes.',
    orientation: 'landscape',
    locationHint: 'Valley Escarpment',
  },
];

interface SafariGalleryProps {
  items?: SafariGalleryItem[];
  kicker?: string;
  headingLines?: string[];
  introCopy?: string;
  className?: string;
}

export function SafariGallery({
  items = DEFAULT_SAFARI_GALLERY_ITEMS,
  kicker = 'Field Notes · Wildlife Archive',
  headingLines = ['Captured In', 'The Field'],
  introCopy = 'Unscripted encounters across Kenyan reserves—elephants beneath lone acacias, riverine hippos, resting big cats, and dusk horizons seen directly from the track.',
  className = '',
}: SafariGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  };

  return (
    <section
      aria-label="Safari Wildlife Masonry Gallery"
      className={`border-t border-[rgba(31,25,24,0.16)] bg-[#ECE3D1] py-20 lg:py-32 ${className}`}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
        {/* Editorial Section Header */}
        <div className="grid items-end gap-8 border-b border-[rgba(31,25,24,0.16)] pb-12 md:grid-cols-12">
          <div className="min-w-0 md:col-span-7">
            <FadeInBlock>
              <p className="ed-label text-[#A86438]">{kicker}</p>
            </FadeInBlock>
            <EditorialHeading
              as="h2"
              lines={headingLines}
              className="mt-4 text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[0.98] tracking-[-0.02em] text-[#1F1918]"
            />
          </div>

          <FadeInBlock delayMs={150} className="md:col-span-5">
            <p className="ed-body max-w-md text-sm lg:text-base">{introCopy}</p>
          </FadeInBlock>
        </div>

        {/* Responsive Editorial Masonry Stacks (1 col mobile, 2 cols tablet, 3 cols desktop) */}
        {/* Mobile single column */}
        <div className="mt-12 flex flex-col gap-10 md:hidden">
          {items.map((item, idx) => {
            const aspectClass =
              item.orientation === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]';
            const revealVariant =
              idx % 3 === 1 ? 'left' : idx % 3 === 2 ? 'right' : 'vertical';

            return (
              <article
                key={item.id}
                className="border-b border-[rgba(31,25,24,0.16)] pb-6 last:border-b-0 last:pb-0"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Inspect ${item.plate}: ${item.alt}`}
                  className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#43282A]"
                >
                  <RevealImage
                    src={item.src}
                    alt={item.alt}
                    variant={revealVariant}
                    parallaxPx={8}
                    className={`${aspectClass} w-full cursor-zoom-in transition-opacity duration-300 group-hover:opacity-92`}
                  />

                  <div className="mt-3.5 flex items-baseline justify-between gap-4">
                    <span className="ed-label tabular-nums text-[#A86438]">{item.plate}</span>
                    {item.locationHint && (
                      <span className="ed-label text-[rgba(31,25,24,0.52)]">
                        {item.locationHint}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 font-sans-editorial text-[13px] leading-relaxed text-[rgba(31,25,24,0.72)] transition-colors group-hover:text-[#1F1918]">
                    {item.caption}
                  </p>
                </button>
              </article>
            );
          })}
        </div>

        {/* Tablet 2-column masonry */}
        <div className="mt-14 hidden grid-cols-2 items-start gap-7 md:grid lg:hidden">
          {[0, 1].map((colIdx) => (
            <div key={colIdx} className={`flex flex-col gap-8 ${colIdx === 1 ? 'mt-10' : ''}`}>
              {items
                .map((item, idx) => ({ item, idx }))
                .filter(({ idx }) => idx % 2 === colIdx)
                .map(({ item, idx }) => {
                  const aspectClass =
                    item.orientation === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]';
                  const revealVariant =
                    idx % 3 === 1 ? 'left' : idx % 3 === 2 ? 'right' : 'vertical';

                  return (
                    <article
                      key={item.id}
                      className="border-b border-[rgba(31,25,24,0.16)] pb-6"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Inspect ${item.plate}: ${item.alt}`}
                        className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#43282A]"
                      >
                        <RevealImage
                          src={item.src}
                          alt={item.alt}
                          variant={revealVariant}
                          parallaxPx={10}
                          className={`${aspectClass} w-full cursor-zoom-in transition-opacity duration-300 group-hover:opacity-92`}
                        />

                        <div className="mt-3.5 flex items-baseline justify-between gap-4">
                          <span className="ed-label tabular-nums text-[#A86438]">
                            {item.plate}
                          </span>
                          {item.locationHint && (
                            <span className="ed-label text-[rgba(31,25,24,0.52)]">
                              {item.locationHint}
                            </span>
                          )}
                        </div>

                        <p className="mt-2 font-sans-editorial text-[13px] leading-relaxed text-[rgba(31,25,24,0.72)] transition-colors group-hover:text-[#1F1918]">
                          {item.caption}
                        </p>
                      </button>
                    </article>
                  );
                })}
            </div>
          ))}
        </div>

        {/* Desktop 3-column masonry */}
        <div className="mt-14 hidden grid-cols-3 items-start gap-8 lg:grid">
          {[0, 1, 2].map((colIdx) => (
            <div key={colIdx} className={`flex flex-col gap-9 ${colIdx === 1 ? 'mt-8' : ''}`}>
              {items
                .map((item, idx) => ({ item, idx }))
                .filter(({ idx }) => idx % 3 === colIdx)
                .map(({ item, idx }) => {
                  const aspectClass =
                    item.orientation === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]';
                  const revealVariant =
                    idx % 3 === 1 ? 'left' : idx % 3 === 2 ? 'right' : 'vertical';

                  return (
                    <article
                      key={item.id}
                      className="border-b border-[rgba(31,25,24,0.16)] pb-6"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Inspect ${item.plate}: ${item.alt}`}
                        className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#43282A]"
                      >
                        <RevealImage
                          src={item.src}
                          alt={item.alt}
                          variant={revealVariant}
                          parallaxPx={12}
                          className={`${aspectClass} w-full cursor-zoom-in transition-opacity duration-300 group-hover:opacity-92`}
                        />

                        <div className="mt-3.5 flex items-baseline justify-between gap-4">
                          <span className="ed-label tabular-nums text-[#A86438]">
                            {item.plate}
                          </span>
                          {item.locationHint && (
                            <span className="ed-label text-[rgba(31,25,24,0.52)]">
                              {item.locationHint}
                            </span>
                          )}
                        </div>

                        <p className="mt-2 font-sans-editorial text-[13px] leading-relaxed text-[rgba(31,25,24,0.72)] transition-colors group-hover:text-[#1F1918]">
                          {item.caption}
                        </p>
                      </button>
                    </article>
                  );
                })}
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1F1918]/94 p-6"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close photograph"
            className="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center border border-[#ECE3D1]/35 text-[#ECE3D1] transition-colors hover:bg-[#ECE3D1] hover:text-[#1F1918]"
          >
            <X className="h-5 w-5" />
          </button>

          <figure
            className="flex max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto object-contain"
            />
            <figcaption className="mt-5 flex w-full max-w-2xl flex-col items-center gap-2 text-center">
              <span className="ed-label text-[#C9A97E]">
                {activeItem.plate}
                {activeItem.locationHint ? ` · ${activeItem.locationHint}` : ''}
              </span>
              <p className="font-sans-editorial text-sm leading-relaxed text-[#ECE3D1]/82">
                {activeItem.caption}
              </p>
            </figcaption>
          </figure>

          <div
            className="mt-6 flex items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photograph"
              className="inline-flex min-h-[42px] items-center gap-2 border border-[#ECE3D1]/30 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#ECE3D1] transition-colors hover:border-[#ECE3D1] hover:bg-[#ECE3D1] hover:text-[#1F1918]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>
            <span className="ed-label tabular-nums text-[#ECE3D1]/65">
              {(activeIndex ?? 0) + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photograph"
              className="inline-flex min-h-[42px] items-center gap-2 border border-[#ECE3D1]/30 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#ECE3D1] transition-colors hover:border-[#ECE3D1] hover:bg-[#ECE3D1] hover:text-[#1F1918]"
            >
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
