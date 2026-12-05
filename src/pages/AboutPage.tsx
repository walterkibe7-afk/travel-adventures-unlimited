import { ArrowRight } from 'lucide-react';
import { AGENCY_CONTACT, PHOTOS } from '../data/editorialData';
import { NavigateFn } from '../components/editorial/EditorialLayout';
import {
  CircularRevealImage,
  EditorialEmblemRing,
  EditorialHeading,
  FadeInBlock,
  RevealImage,
} from '../components/editorial/MotionPrimitives';

interface AboutPageProps {
  onNavigate: NavigateFn;
}

const APPROACH_PLACEHOLDERS = [
  {
    index: '01',
    title: 'Listening First',
    placeholder:
      '[Editable agency approach note: describe how itineraries are tailored individually around traveller interests, travel dates, and preferred pace rather than fixed templates.]',
  },
  {
    index: '02',
    title: 'Curated Kenyan Focus',
    placeholder:
      '[Editable agency approach note: outline direct local coordination across Nairobi, the Rift Valley lakes, Amboseli plains, and the Maasai Mara.]',
  },
  {
    index: '03',
    title: 'Transparent Quotations',
    placeholder:
      '[Editable agency approach note: clarify how every safari or day trip is quoted individually based on season, accommodation preferences, and group size.]',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Section 1: Introduction */}
      <section className="mx-auto max-w-[1440px] px-6 pb-16 pt-12 md:px-10 md:pb-24 md:pt-16 lg:px-12 lg:pb-28 lg:pt-20">
        <div className="grid items-end gap-10 md:grid-cols-12 lg:gap-12">
          <div className="md:col-span-7">
            <FadeInBlock>
              <p className="ed-label text-[#A86438]">Our Story</p>
            </FadeInBlock>
            <EditorialHeading
              lines={['Beyond', 'The Journey']}
              immediate
              className="mt-5 text-[clamp(2.8rem,7.8vw,6.6rem)] leading-[0.94] tracking-[-0.02em] text-[#1F1918]"
            />
            <FadeInBlock delayMs={220} className="mt-7 max-w-xl">
              <p className="ed-body text-[15px] md:text-base lg:text-lg">
                Travel Adventures Unlimited invites visitors to experience Kenya through patient
                observation, open horizons, and thoughtfully paced journeys.
              </p>
            </FadeInBlock>
          </div>

          <div className="md:col-span-5">
            <RevealImage
              src={PHOTOS.maraSavannahSafari}
              alt="Open safari vehicle framed against Maasai Mara sunset plains"
              variant="vertical"
              immediate
              parallaxPx={16}
              className="aspect-[16/10] w-full"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Our Story — Split tall portrait & editable copy */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#E6DCC8]/65 py-16 md:py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 md:grid-cols-12 md:px-10 lg:gap-16 lg:px-12">
          <div className="md:col-span-5">
            <RevealImage
              src={PHOTOS.acaciaGiraffePortrait}
              alt="Giraffe beneath an acacia tree across Kenyan grasslands"
              variant="vertical"
              parallaxPx={20}
              className="aspect-[4/5] w-full md:aspect-[3/4]"
              caption="Acacia woodlands on the Kenyan plains."
            />
          </div>

          <div className="md:col-span-7">
            <FadeInBlock>
              <p className="ed-label text-[#A86438]">Agency Profile</p>
            </FadeInBlock>
            <EditorialHeading
              as="h2"
              lines={['The Story Behind', 'Adventures Unlimited']}
              className="mt-4 text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] text-[#1F1918]"
            />
            <FadeInBlock delayMs={150} className="mt-8 max-w-2xl space-y-5">
              <p className="ed-body text-[15px] md:text-base">
                [Company Story Placeholder — Replace with {AGENCY_CONTACT.companyName}’s genuine
                founding background, inspiration, and connection to Kenya’s national parks once
                finalised by the agency team.]
              </p>
              <p className="ed-body text-[15px] md:text-base">
                [Editorial Narrative Placeholder — Detail what led the agency to curate Kenyan day
                trips and multi-day safaris across Amboseli National Park, the Maasai Mara National
                Reserve, and Lake Naivasha.]
              </p>
            </FadeInBlock>
          </div>
        </div>
      </section>

      {/* Section 3: Our Philosophy — Oversized statement with circular inserts */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#ECE3D1] py-20 md:py-28 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
          <div className="mb-10 flex items-center justify-between">
            <p className="ed-label text-[#A86438]">Our Philosophy</p>
            <EditorialEmblemRing className="h-14 w-14" />
          </div>

          <div className="font-editorial text-[clamp(1.85rem,5vw,4.6rem)] font-medium leading-[1.16] text-[#1F1918]">
            <span>We believe travel across </span>
            <CircularRevealImage
              src={PHOTOS.amboseliKilimanjaro}
              alt="Amboseli elephants beneath Kilimanjaro"
              className="mx-2 h-[1.15em] w-[1.15em]"
            />
            <span className="italic text-[#43282A]">Kenya’s landscapes </span>
            <span>deserves unhurried stillness, deep respect for </span>
            <CircularRevealImage
              src={PHOTOS.naivashaLake}
              alt="Blue waters of Lake Naivasha beneath Rift Valley hills"
              className="mx-2 h-[1.15em] w-[1.15em]"
            />
            <span className="italic text-[#A86438]">living wilderness, </span>
            <span>and journeys shaped around real curiosity.</span>
          </div>
        </div>
      </section>

      {/* Section 4: Our Approach */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#E6DCC8]/55 py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-12">
          <div className="max-w-xl">
            <p className="ed-label text-[#A86438]">How Journeys Are Crafted</p>
            <EditorialHeading
              as="h2"
              lines={['Our Approach']}
              className="mt-3 text-[clamp(2rem,4vw,3.4rem)] leading-tight text-[#1F1918]"
            />
          </div>

          <div className="mt-12 grid gap-10 border-t border-[rgba(31,25,24,0.16)] pt-10 md:mt-14 md:grid-cols-3">
            {APPROACH_PLACEHOLDERS.map((pillar, idx) => (
              <FadeInBlock key={pillar.index} delayMs={idx * 100}>
                <span className="ed-label tabular-nums text-[#A86438]">{pillar.index}</span>
                <h3 className="mt-3 font-editorial text-2xl text-[#1F1918]">{pillar.title}</h3>
                <p className="ed-body mt-4 text-sm leading-relaxed">{pillar.placeholder}</p>
              </FadeInBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Closing Full-Width Photographic Statement */}
      <section className="relative overflow-hidden bg-[#43282A] text-[#ECE3D1]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-24 lg:px-12 lg:py-28">
          <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-12">
            <div className="md:col-span-6">
              <p className="ed-label text-[#C9A97E]">Begin A Conversation</p>
              <EditorialHeading
                as="h2"
                lines={['Speak With Our', 'Kenya Desk']}
                className="mt-4 text-[clamp(2.2rem,4.5vw,3.9rem)] leading-[0.98] text-[#ECE3D1]"
              />
              <FadeInBlock delayMs={150} className="mt-6 max-w-md">
                <p className="text-[15px] leading-relaxed text-[#ECE3D1]/78 md:text-base">
                  Reach out by phone, WhatsApp, or quotation enquiry to start shaping your route.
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
                    onClick={() => onNavigate('/contact')}
                    className="inline-flex min-h-[44px] items-center border border-[#ECE3D1]/35 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#ECE3D1] transition-colors hover:border-[#ECE3D1]"
                  >
                    <span>Contact Us</span>
                  </button>
                </div>
              </FadeInBlock>
            </div>
            <div className="md:col-span-6">
              <RevealImage
                src={PHOTOS.savannahSunset}
                alt="Kenyan savannah horizon at twilight"
                variant="vertical"
                parallaxPx={16}
                className="aspect-[16/9] w-full"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
