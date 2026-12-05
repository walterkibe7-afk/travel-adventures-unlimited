import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PACKAGE_TEMPLATES } from '../data/editorialData';
import { NavigateFn } from '../components/editorial/EditorialLayout';
import {
  EditorialHeading,
  FadeInBlock,
  RevealImage,
} from '../components/editorial/MotionPrimitives';

interface PackageDetailPageProps {
  slug: string;
  onNavigate: NavigateFn;
}

export function PackageDetailPage({ slug, onNavigate }: PackageDetailPageProps) {
  const pkg = PACKAGE_TEMPLATES.find((p) => p.slug === slug) ?? PACKAGE_TEMPLATES[0];

  return (
    <div>
      {/* Header */}
      <section className="mx-auto max-w-[1440px] px-6 pb-16 pt-12 lg:px-12 lg:pb-24 lg:pt-16">
        <div className="mb-8 flex items-center justify-between border-b border-[rgba(31,25,24,0.16)] pb-4">
          <button
            type="button"
            onClick={() => onNavigate('/packages')}
            className="inline-flex min-h-[40px] items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[rgba(31,25,24,0.7)] hover:text-[#43282A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Package Templates</span>
          </button>
          <span className="ed-label text-[#A86438]">{pkg.statusLabel}</span>
        </div>

        <EditorialHeading
          lines={[pkg.regionFocus, 'Template']}
          immediate
          className="text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.95] text-[#1F1918]"
        />

        <FadeInBlock delayMs={180} className="mt-6 max-w-3xl">
          <h2 className="font-editorial text-2xl text-[#43282A]">{pkg.titlePlaceholder}</h2>
          <p className="ed-body mt-4 text-base">{pkg.overviewPlaceholder}</p>
        </FadeInBlock>

        <div className="mt-10 grid gap-8 border-y border-[rgba(31,25,24,0.16)] py-6 text-sm sm:grid-cols-3">
          <div>
            <p className="ed-label text-[#A86438]">Primary Destination</p>
            <p className="mt-1.5 font-medium text-[#1F1918]">{pkg.regionFocus}</p>
          </div>
          <div>
            <p className="ed-label text-[#A86438]">Duration Slot</p>
            <p className="mt-1.5 text-[rgba(31,25,24,0.72)]">{pkg.durationPlaceholder}</p>
          </div>
          <div>
            <p className="ed-label text-[#A86438]">Pricing Basis</p>
            <p className="mt-1.5 text-[rgba(31,25,24,0.72)]">[Quoted individually upon enquiry]</p>
          </div>
        </div>

        <div className="mt-10">
          <RevealImage
            src={pkg.coverImage}
            alt={pkg.coverAlt}
            variant="vertical"
            immediate
            parallaxPx={18}
            className="aspect-[16/9] w-full"
          />
        </div>
      </section>

      {/* Reusable Itinerary Outline Slots */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#E6DCC8]/65 py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <p className="ed-label text-[#A86438]">Itinerary Outline Slots</p>
          <EditorialHeading
            as="h2"
            lines={['Day-By-Day', 'Structure']}
            className="mt-3 text-[clamp(2rem,4vw,3.2rem)] leading-tight text-[#1F1918]"
          />

          <div className="mt-10 divide-y divide-[rgba(31,25,24,0.16)] border-t border-[rgba(31,25,24,0.16)]">
            {pkg.itinerarySlots.map((slot, idx) => (
              <FadeInBlock
                key={slot.dayLabel}
                delayMs={idx * 90}
                className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline"
              >
                <span className="ed-label tabular-nums text-[#A86438] md:col-span-2">
                  {slot.dayLabel}
                </span>
                <h3 className="font-editorial text-2xl text-[#1F1918] md:col-span-4">
                  {slot.headingPlaceholder}
                </h3>
                <p className="ed-body text-base md:col-span-6">{slot.descriptionPlaceholder}</p>
              </FadeInBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Inclusions & Exclusions Placeholder Structure */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#ECE3D1] py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 md:grid-cols-2 lg:px-12">
          <FadeInBlock>
            <p className="ed-label text-[#A86438]">Confirmed Later</p>
            <h3 className="mt-3 font-editorial text-2xl text-[#1F1918]">
              Inclusions Placeholder
            </h3>
            <ul className="mt-5 space-y-3 border-t border-[rgba(31,25,24,0.16)] pt-5 text-sm text-[rgba(31,25,24,0.72)]">
              {pkg.inclusionsPlaceholder.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </FadeInBlock>

          <FadeInBlock delayMs={100}>
            <p className="ed-label text-[#A86438]">Confirmed Later</p>
            <h3 className="mt-3 font-editorial text-2xl text-[#1F1918]">
              Exclusions Placeholder
            </h3>
            <ul className="mt-5 space-y-3 border-t border-[rgba(31,25,24,0.16)] pt-5 text-sm text-[rgba(31,25,24,0.72)]">
              {pkg.exclusionsPlaceholder.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </FadeInBlock>
        </div>

        <div className="mx-auto mt-14 max-w-[1440px] border-t border-[rgba(31,25,24,0.16)] px-6 pt-10 lg:px-12">
          <button
            type="button"
            onClick={() =>
              onNavigate(`/enquire?destination=${encodeURIComponent(pkg.regionFocus)}`)
            }
            className="inline-flex min-h-[46px] items-center gap-3 bg-[#43282A] px-8 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#ECE3D1] transition-colors hover:bg-[#A86438]"
          >
            <span>Request Quotation For This Route</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
