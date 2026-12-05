import { ArrowRight } from 'lucide-react';
import { PACKAGE_TEMPLATES } from '../data/editorialData';
import { NavigateFn } from '../components/editorial/EditorialLayout';
import {
  EditorialHeading,
  FadeInBlock,
  RevealImage,
} from '../components/editorial/MotionPrimitives';

interface PackagesPageProps {
  onNavigate: NavigateFn;
}

export function PackagesPage({ onNavigate }: PackagesPageProps) {
  return (
    <div>
      {/* Introduction */}
      <section className="mx-auto max-w-[1440px] px-6 pb-14 pt-12 md:px-10 md:pb-20 md:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
        <div className="grid items-end gap-10 md:grid-cols-12 lg:gap-12">
          <div className="md:col-span-7 lg:col-span-8">
            <FadeInBlock>
              <p className="ed-label text-[#A86438]">
                Future Package Structure · Editable Placeholder Index
              </p>
            </FadeInBlock>
            <EditorialHeading
              lines={['Tour Packages', 'Overview']}
              immediate
              className="mt-5 text-[clamp(2.6rem,7vw,6rem)] leading-[0.94] tracking-[-0.02em] text-[#1F1918]"
            />
          </div>
          <FadeInBlock delayMs={200} className="md:col-span-5 lg:col-span-4">
            <p className="ed-body text-sm leading-relaxed">
              The structured templates below reserve layout slots for upcoming itineraries. Confirmed
              prices, lodges, and day-by-day inclusions are intentionally left as editable
              placeholders and are supplied per custom quotation.
            </p>
          </FadeInBlock>
        </div>
      </section>

      {/* Reusable Package Template Rows */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#E6DCC8]/55 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] space-y-16 px-6 md:px-10 lg:px-12">
          {PACKAGE_TEMPLATES.map((pkg, idx) => (
            <article
              key={pkg.slug}
              className="grid items-center gap-8 border-b border-[rgba(31,25,24,0.16)] pb-16 last:border-b-0 last:pb-0 md:grid-cols-12 md:gap-10 lg:gap-14"
            >
              <div className={idx % 2 === 1 ? 'md:order-2 md:col-span-5' : 'md:col-span-5'}>
                <RevealImage
                  src={pkg.coverImage}
                  alt={pkg.coverAlt}
                  variant="vertical"
                  parallaxPx={16}
                  className="aspect-[16/10] w-full"
                />
              </div>

              <div className={idx % 2 === 1 ? 'md:order-1 md:col-span-7' : 'md:col-span-7'}>
                <FadeInBlock>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="ed-label tabular-nums text-[#A86438]">{pkg.index}</span>
                    <span aria-hidden="true" className="text-[rgba(31,25,24,0.3)]">/</span>
                    <span className="ed-label text-[rgba(31,25,24,0.68)]">{pkg.statusLabel}</span>
                  </div>
                </FadeInBlock>

                <h2 className="mt-4 font-editorial text-[clamp(1.85rem,3.4vw,2.9rem)] leading-[1.08] text-[#1F1918]">
                  {pkg.titlePlaceholder}
                </h2>

                <div className="mt-4 flex flex-wrap gap-6 text-xs text-[rgba(31,25,24,0.68)]">
                  <span>
                    <strong className="font-medium text-[#1F1918]">Destination Focus:</strong>{' '}
                    {pkg.regionFocus}
                  </span>
                  <span>
                    <strong className="font-medium text-[#1F1918]">Duration:</strong>{' '}
                    {pkg.durationPlaceholder}
                  </span>
                </div>

                <p className="ed-body mt-5 max-w-2xl text-base">{pkg.overviewPlaceholder}</p>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/packages/${pkg.slug}`)}
                    className="group inline-flex min-h-[44px] items-center gap-3 border-b border-[#43282A] pb-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#43282A] transition-colors hover:border-[#A86438] hover:text-[#A86438]"
                  >
                    <span>Inspect Package Template</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(`/enquire?destination=${encodeURIComponent(pkg.regionFocus)}`)
                    }
                    className="inline-flex min-h-[44px] items-center border border-[rgba(31,25,24,0.24)] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1F1918] transition-colors hover:border-[#43282A]"
                  >
                    <span>Request Quotation</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
