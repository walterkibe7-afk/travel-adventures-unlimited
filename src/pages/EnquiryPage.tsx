import React, { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AGENCY_CONTACT, PHOTOS } from '../data/editorialData';
import {
  EditorialHeading,
  FadeInBlock,
  RevealImage,
} from '../components/editorial/MotionPrimitives';

interface EnquiryPageProps {
  initialDestination?: string;
}

const DESTINATION_OPTIONS = [
  'Amboseli National Park',
  'Maasai Mara National Reserve',
  'Lake Naivasha',
  'Not sure yet',
] as const;

export function EnquiryPage({ initialDestination }: EnquiryPageProps) {
  const resolveInitial = (): string => {
    if (
      initialDestination &&
      DESTINATION_OPTIONS.includes(initialDestination as (typeof DESTINATION_OPTIONS)[number])
    ) {
      return initialDestination;
    }
    return 'Amboseli National Park';
  };

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    destination: resolveInitial(),
    travelDate: '',
    travellers: '2',
    requirements: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (
      initialDestination &&
      DESTINATION_OPTIONS.includes(initialDestination as (typeof DESTINATION_OPTIONS)[number])
    ) {
      setForm((prev) => ({ ...prev, destination: initialDestination }));
    }
  }, [initialDestination]);

  const previewPhoto =
    form.destination === 'Maasai Mara National Reserve'
      ? {
          src: PHOTOS.maraSavannahSafari,
          alt: 'Maasai Mara savannah sunset and open safari vehicle',
          caption: 'Maasai Mara National Reserve · Open Savannah',
        }
      : form.destination === 'Lake Naivasha'
        ? {
            src: PHOTOS.naivashaLake,
            alt: 'Blue waters of Lake Naivasha with an island, shoreline marsh, and acacia tree under Rift Valley hills',
            caption: 'Lake Naivasha · Rift Valley Waters',
          }
        : form.destination === 'Not sure yet'
          ? {
              src: PHOTOS.acaciaGiraffePortrait,
              alt: 'Giraffe beside acacia tree on Kenyan savannah',
              caption: 'Bespoke Kenyan Routing · Quotation Upon Request',
            }
          : {
              src: PHOTOS.amboseliKilimanjaro,
              alt: 'Elephant herd in Amboseli beneath Mount Kilimanjaro',
              caption: 'Amboseli National Park · Kilimanjaro Plains',
            };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  const buildWhatsappQuotationHref = () => {
    const lines = [
      'Hello Travel Adventures Unlimited, I would like to request a safari quotation:',
      `Full Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Preferred Destination: ${form.destination}`,
      `Preferred Travel Date: ${form.travelDate || 'Flexible'}`,
      `Number of Travellers: ${form.travellers}`,
      `Additional Requirements: ${form.requirements || 'None specified'}`,
    ];
    return `https://wa.me/254705486680?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section className="mx-auto max-w-[1440px] px-6 pb-20 pt-10 md:px-10 md:pb-24 md:pt-14 lg:px-12 lg:pt-16">
      <div className="grid items-stretch gap-10 md:grid-cols-12 md:gap-10 lg:gap-16">
        {/* Left: Split Destination Photograph */}
        <div className="flex flex-col justify-between md:col-span-5">
          <div className="md:sticky md:top-24">
            <RevealImage
              key={previewPhoto.src}
              src={previewPhoto.src}
              alt={previewPhoto.alt}
              variant="vertical"
              immediate
              parallaxPx={12}
              className="aspect-[16/10] w-full md:aspect-[3/4]"
              caption={previewPhoto.caption}
            />
            <div className="mt-6 border-t border-[rgba(31,25,24,0.16)] pt-4 text-xs leading-relaxed text-[rgba(31,25,24,0.68)]">
              Every trip is quoted individually by season and routing. Submitting this form initiates a
              custom quotation—no payment is taken online and availability is confirmed personally.
            </div>
          </div>
        </div>

        {/* Right: Quotation Request Form */}
        <div className="md:col-span-7">
          <FadeInBlock>
            <p className="ed-label text-[#A86438]">Booking Enquiry · Quotation Request</p>
          </FadeInBlock>
          <EditorialHeading
            lines={['Request A', 'Custom Quotation']}
            immediate
            className="mt-4 text-[clamp(2.4rem,5.5vw,4.6rem)] leading-[0.96] text-[#1F1918]"
          />
          <FadeInBlock delayMs={180} className="mt-5 max-w-xl">
            <p className="ed-body text-[15px] md:text-base">
              Share your preferred Kenyan park, travel dates, and party size. Our desk prepares an
              itemised quotation tailored to your trip.
            </p>
          </FadeInBlock>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="mt-10 space-y-7 border-t border-[rgba(31,25,24,0.16)] pt-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="enq-name" className="ed-label block text-[#1F1918]">
                    Full Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Your full name"
                    className="mt-2 min-h-[44px] w-full border-b border-[rgba(31,25,24,0.28)] bg-transparent py-2.5 text-sm text-[#1F1918] placeholder:text-[rgba(31,25,24,0.38)] focus:border-[#43282A] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="enq-email" className="ed-label block text-[#1F1918]">
                    Email Address *
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                    className="mt-2 min-h-[44px] w-full border-b border-[rgba(31,25,24,0.28)] bg-transparent py-2.5 text-sm text-[#1F1918] placeholder:text-[rgba(31,25,24,0.38)] focus:border-[#43282A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="enq-phone" className="ed-label block text-[#1F1918]">
                    Phone Number *
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. 0705486680"
                    className="mt-2 min-h-[44px] w-full border-b border-[rgba(31,25,24,0.28)] bg-transparent py-2.5 text-sm text-[#1F1918] placeholder:text-[rgba(31,25,24,0.38)] focus:border-[#43282A] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="enq-destination" className="ed-label block text-[#1F1918]">
                    Preferred Destination
                  </label>
                  <select
                    id="enq-destination"
                    value={form.destination}
                    onChange={(e) => setForm({ ...form, destination: e.target.value })}
                    className="mt-2 min-h-[44px] w-full border-b border-[rgba(31,25,24,0.28)] bg-transparent py-2.5 text-sm text-[#1F1918] focus:border-[#43282A] focus:outline-none"
                  >
                    {DESTINATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#ECE3D1] text-[#1F1918]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="enq-date" className="ed-label block text-[#1F1918]">
                    Preferred Travel Date
                  </label>
                  <input
                    id="enq-date"
                    type="date"
                    value={form.travelDate}
                    onChange={(e) => setForm({ ...form, travelDate: e.target.value })}
                    className="mt-2 min-h-[44px] w-full border-b border-[rgba(31,25,24,0.28)] bg-transparent py-2.5 text-sm text-[#1F1918] focus:border-[#43282A] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="enq-travellers" className="ed-label block text-[#1F1918]">
                    Number of Travellers
                  </label>
                  <input
                    id="enq-travellers"
                    type="number"
                    min={1}
                    max={40}
                    value={form.travellers}
                    onChange={(e) => setForm({ ...form, travellers: e.target.value })}
                    className="mt-2 min-h-[44px] w-full border-b border-[rgba(31,25,24,0.28)] bg-transparent py-2.5 text-sm tabular-nums text-[#1F1918] focus:border-[#43282A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enq-requirements" className="ed-label block text-[#1F1918]">
                  Additional Requirements or Message
                </label>
                <textarea
                  id="enq-requirements"
                  rows={5}
                  value={form.requirements}
                  onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                  placeholder="Share pacing preferences, airport or Nairobi pickup details, or questions..."
                  className="mt-2 w-full border-b border-[rgba(31,25,24,0.28)] bg-transparent py-2.5 text-sm text-[#1F1918] placeholder:text-[rgba(31,25,24,0.38)] focus:border-[#43282A] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center gap-3 bg-[#43282A] px-8 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#ECE3D1] transition-colors hover:bg-[#A86438]"
                >
                  <span>Submit Quotation Request</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href={AGENCY_CONTACT.phoneHref}
                  className="text-xs tracking-wide text-[rgba(31,25,24,0.68)] hover:text-[#43282A]"
                >
                  Or call <span className="tabular-nums font-medium">{AGENCY_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </form>
          ) : (
            <div className="mt-10 border border-[rgba(31,25,24,0.16)] bg-[#E6DCC8] p-8 sm:p-10">
              <div className="inline-flex h-10 w-10 items-center justify-center border border-[#43282A] text-[#43282A]">
                <Check className="h-4 w-4" />
              </div>
              <h2 className="mt-5 font-editorial text-3xl text-[#1F1918]">
                Quotation Request Prepared
              </h2>
              <p className="ed-body mt-3 text-sm">
                Thank you, {form.fullName}. Your quotation request for{' '}
                <strong className="font-medium text-[#1F1918]">{form.destination}</strong> ({form.travellers}{' '}
                {Number(form.travellers) === 1 ? 'traveller' : 'travellers'}) is ready to send to our
                agency desk. Availability and pricing are confirmed upon personal review rather than
                automated instant booking.
              </p>

              <dl className="mt-6 grid gap-3 border-y border-[rgba(31,25,24,0.16)] py-5 text-xs sm:grid-cols-2">
                <div>
                  <dt className="ed-label text-[#A86438]">Preferred Date</dt>
                  <dd className="mt-1 text-sm text-[#1F1918]">{form.travelDate || 'Flexible dates'}</dd>
                </div>
                <div>
                  <dt className="ed-label text-[#A86438]">Direct Contact</dt>
                  <dd className="mt-1 text-sm text-[#1F1918]">{form.phone}</dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap gap-4">
                <a
                  href={buildWhatsappQuotationHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-3 bg-[#43282A] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#ECE3D1] hover:bg-[#A86438]"
                >
                  <span>Forward to WhatsApp ({AGENCY_CONTACT.phoneDisplay})</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex min-h-[44px] items-center border border-[rgba(31,25,24,0.28)] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1F1918] hover:border-[#43282A]"
                >
                  <span>Edit Details</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
