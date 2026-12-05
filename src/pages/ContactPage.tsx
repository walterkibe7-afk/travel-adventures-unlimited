import React, { useState } from 'react';
import { ArrowRight, Check, MessageCircle, Phone } from 'lucide-react';
import { AGENCY_CONTACT, PHOTOS } from '../data/editorialData';
import {
  EditorialHeading,
  FadeInBlock,
  RevealImage,
} from '../components/editorial/MotionPrimitives';

export function ContactPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.message.trim()) return;
    setSubmitted(true);
  };

  const buildWhatsappMessageHref = () => {
    const text = `Hello Travel Adventures Unlimited,\nName: ${form.fullName}\nPhone: ${form.phone || 'N/A'}\nEmail: ${form.email || 'N/A'}\nSubject: ${form.subject || 'General Enquiry'}\nMessage: ${form.message}`;
    return `https://wa.me/254705486680?text=${encodeURIComponent(text)}`;
  };

  return (
    <div>
      {/* Section 1: Introduction */}
      <section className="mx-auto max-w-[1440px] px-6 pb-14 pt-12 md:px-10 md:pb-20 md:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
        <FadeInBlock>
          <p className="ed-label text-[#A86438]">Get In Touch</p>
        </FadeInBlock>
        <EditorialHeading
          lines={["Let's Begin", 'Your Journey']}
          immediate
          className="mt-5 text-[clamp(2.6rem,7.6vw,6.4rem)] leading-[0.94] tracking-[-0.02em] text-[#1F1918]"
        />
        <FadeInBlock delayMs={200} className="mt-7 max-w-xl">
          <p className="ed-body text-[15px] md:text-base lg:text-lg">
            Speak directly with our Kenya travel desk by phone, WhatsApp, or note below.
          </p>
        </FadeInBlock>
      </section>

      {/* Section 2 & 3: Contact Info + Form */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#E6DCC8]/55 py-16 md:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 md:grid-cols-12 md:gap-10 md:px-10 lg:gap-16 lg:px-12">
          {/* Contact Details */}
          <div className="md:col-span-5">
            <FadeInBlock>
              <p className="ed-label text-[#A86438]">Direct Channels</p>
              <h2 className="mt-3 font-editorial text-3xl text-[#1F1918]">
                Reach {AGENCY_CONTACT.companyName}
              </h2>
            </FadeInBlock>

            <div className="mt-10 divide-y divide-[rgba(31,25,24,0.16)] border-y border-[rgba(31,25,24,0.16)]">
              <div className="py-6">
                <p className="ed-label text-[rgba(31,25,24,0.58)]">Telephone</p>
                <a
                  href={AGENCY_CONTACT.phoneHref}
                  className="mt-2 inline-flex items-center gap-3 font-editorial text-2xl text-[#1F1918] transition-colors hover:text-[#A86438]"
                >
                  <Phone className="h-4 w-4 text-[#A86438]" />
                  <span className="tabular-nums">{AGENCY_CONTACT.phoneDisplay}</span>
                </a>
              </div>

              <div className="py-6">
                <p className="ed-label text-[rgba(31,25,24,0.58)]">WhatsApp</p>
                <a
                  href={AGENCY_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[40px] items-center gap-3 text-base font-medium text-[#43282A] underline decoration-[rgba(67,40,42,0.3)] underline-offset-4 transition-colors hover:text-[#A86438]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#A86438]" />
                  <span>Message on WhatsApp ({AGENCY_CONTACT.phoneDisplay})</span>
                </a>
              </div>

              <div className="py-6">
                <p className="ed-label text-[rgba(31,25,24,0.58)]">Email Address</p>
                <p className="mt-2 text-sm text-[rgba(31,25,24,0.68)]">
                  {AGENCY_CONTACT.emailPlaceholder}
                </p>
              </div>

              <div className="py-6">
                <p className="ed-label text-[rgba(31,25,24,0.58)]">Office Address</p>
                <p className="mt-2 text-sm text-[rgba(31,25,24,0.68)]">
                  {AGENCY_CONTACT.addressPlaceholder}
                </p>
              </div>

              <div className="py-6">
                <p className="ed-label text-[rgba(31,25,24,0.58)]">Social Channels</p>
                <ul className="mt-2 space-y-1.5 text-sm text-[rgba(31,25,24,0.68)]">
                  {AGENCY_CONTACT.socialsPlaceholder.map((item) => (
                    <li key={item.label}>
                      <span className="font-medium text-[#1F1918]">{item.label}:</span> {item.value}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-7">
            <FadeInBlock delayMs={100} className="border border-[rgba(31,25,24,0.16)] bg-[#ECE3D1] p-6 sm:p-8 lg:p-12">
              <p className="ed-label text-[#A86438]">Write To Us</p>
              <h2 className="mt-3 font-editorial text-3xl text-[#1F1918]">Send A Note</h2>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="ed-label block text-[#1F1918]">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="mt-2 min-h-[44px] w-full border-b border-[rgba(31,25,24,0.28)] bg-transparent py-2.5 text-sm text-[#1F1918] placeholder:text-[rgba(31,25,24,0.38)] transition-colors focus:border-[#43282A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="ed-label block text-[#1F1918]">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@example.com"
                        className="mt-2 min-h-[44px] w-full border-b border-[rgba(31,25,24,0.28)] bg-transparent py-2.5 text-sm text-[#1F1918] placeholder:text-[rgba(31,25,24,0.38)] transition-colors focus:border-[#43282A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="ed-label block text-[#1F1918]">
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+254..."
                        className="mt-2 min-h-[44px] w-full border-b border-[rgba(31,25,24,0.28)] bg-transparent py-2.5 text-sm text-[#1F1918] placeholder:text-[rgba(31,25,24,0.38)] transition-colors focus:border-[#43282A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="ed-label block text-[#1F1918]">
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="Destination or trip topic"
                        className="mt-2 min-h-[44px] w-full border-b border-[rgba(31,25,24,0.28)] bg-transparent py-2.5 text-sm text-[#1F1918] placeholder:text-[rgba(31,25,24,0.38)] transition-colors focus:border-[#43282A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="ed-label block text-[#1F1918]">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your questions or travel ideas across Kenya..."
                      className="mt-2 w-full border-b border-[rgba(31,25,24,0.28)] bg-transparent py-2.5 text-sm text-[#1F1918] placeholder:text-[rgba(31,25,24,0.38)] transition-colors focus:border-[#43282A] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center gap-3 bg-[#43282A] px-8 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#ECE3D1] transition-colors hover:bg-[#A86438]"
                    >
                      <span>Send Message</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mt-8 border-t border-[rgba(31,25,24,0.16)] pt-8">
                  <div className="inline-flex h-10 w-10 items-center justify-center border border-[#43282A] text-[#43282A]">
                    <Check className="h-4 w-4" />
                  </div>
                  <h3 className="mt-5 font-editorial text-2xl text-[#1F1918]">
                    Note Prepared for Our Desk
                  </h3>
                  <p className="ed-body mt-3 text-sm">
                    Thank you, {form.fullName}. Send this message directly to our WhatsApp desk on{' '}
                    {AGENCY_CONTACT.phoneDisplay} or call us to discuss your plans immediately.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-4">
                    <a
                      href={buildWhatsappMessageHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-3 bg-[#43282A] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#ECE3D1] hover:bg-[#A86438]"
                    >
                      <span>Send via WhatsApp</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ fullName: '', email: '', phone: '', subject: '', message: '' });
                      }}
                      className="inline-flex min-h-[44px] items-center border border-[rgba(31,25,24,0.28)] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1F1918] hover:border-[#43282A]"
                    >
                      <span>Write Another Note</span>
                    </button>
                  </div>
                </div>
              )}
            </FadeInBlock>
          </div>
        </div>
      </section>

      {/* Section 4: Closing Photography */}
      <section className="border-t border-[rgba(31,25,24,0.16)] bg-[#ECE3D1] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <RevealImage
            src={PHOTOS.savannahSunset}
            alt="Twilight descending over open Kenyan plains and acacia silhouettes"
            variant="vertical"
            parallaxPx={16}
            className="aspect-[21/9] w-full"
            caption="Kenyan savannah at dusk — open to direct telephone enquiries on 0705486680."
          />
        </div>
      </section>
    </div>
  );
}
