import React, { useEffect, useState } from 'react';
import { AGENCY_CONTACT } from '../../data/editorialData';
import { BrandLogo } from './BrandLogo';

export type NavigateFn = (route: string) => void;

interface EditorialLayoutProps {
  currentRoute: string;
  onNavigate: NavigateFn;
  hideHeader?: boolean;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { label: 'Destinations', route: '/destinations' },
  { label: 'Packages', route: '/packages' },
  { label: 'About', route: '/about' },
  { label: 'Contact', route: '/contact' },
];

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;

export function EditorialLayout({
  currentRoute,
  onNavigate,
  hideHeader = false,
  children,
}: EditorialLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentRoute]);

  const isRouteActive = (target: string) => {
    if (target === '/destinations') {
      return currentRoute === '/destinations' || currentRoute.startsWith('/destinations/');
    }
    if (target === '/packages') {
      return currentRoute === '/packages' || currentRoute.startsWith('/packages/');
    }
    return currentRoute === target;
  };

  const handleLinkClick = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <div className="editorial-shell relative min-h-screen bg-[#ECE3D1] text-[#1F1918]">
      {/* Fixed Paper Grain Texture Overlay */}
      <div
        className="ed-grain-overlay"
        style={{ backgroundImage: GRAIN_SVG }}
        aria-hidden="true"
      />

      {/* Editorial Top Bar — omitted on Explore the Wild / Destinations page */}
      {!hideHeader && (
        <header className="sticky top-0 z-40 border-b border-[rgba(31,25,24,0.16)] bg-[#ECE3D1]/92 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-4 md:gap-8 md:px-10 lg:px-12">
            {/* Zone 1: Standalone Logo Mark */}
            <a
              href="#/"
              onClick={(e) => handleLinkClick(e, '/')}
              aria-label="Return to Homepage"
              className="inline-flex shrink-0 items-center transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#43282A]"
            >
              <BrandLogo tint="dark" className="h-9 w-auto md:h-10" />
            </a>

            {/* Zone 2: Single-line Text Nav Links */}
            <nav
              aria-label="Primary Editorial Navigation"
              className="hidden items-center gap-6 md:flex lg:gap-8"
            >
              {NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.route);
                return (
                  <a
                    key={item.route}
                    href={`#${item.route}`}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    className={`whitespace-nowrap shrink-0 border-b py-1 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#43282A] ${
                      active
                        ? 'border-[#43282A] text-[#43282A]'
                        : 'border-transparent text-[rgba(31,25,24,0.72)] hover:border-[rgba(31,25,24,0.35)] hover:text-[#1F1918]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action Link / Mobile Toggle */}
            <div className="flex shrink-0 items-center gap-4">
              <a
                href="#/enquire"
                onClick={(e) => handleLinkClick(e, '/enquire')}
                className="hidden whitespace-nowrap shrink-0 border border-[#43282A] bg-[#43282A] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#ECE3D1] transition-colors hover:bg-[#A86438] hover:border-[#A86438] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#43282A] md:inline-flex"
              >
                Enquire
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label="Toggle Menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[rgba(31,25,24,0.24)] px-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1F1918] md:hidden"
              >
                {menuOpen ? 'Close' : 'Menu'}
              </button>
            </div>
          </div>

          {/* Mobile Menu Panel (<= 760px) */}
          {menuOpen && (
            <div className="border-t border-[rgba(31,25,24,0.16)] bg-[#ECE3D1] px-6 py-8 md:hidden">
              <nav aria-label="Mobile Editorial Navigation" className="flex flex-col gap-5">
                <a
                  href="#/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="font-editorial text-2xl uppercase tracking-wide text-[#43282A]"
                >
                  Home
                </a>
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.route}
                    href={`#${item.route}`}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    className="font-editorial text-2xl uppercase tracking-wide text-[#1F1918]"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#/enquire"
                  onClick={(e) => handleLinkClick(e, '/enquire')}
                  className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center bg-[#43282A] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#ECE3D1]"
                >
                  Request Quotation
                </a>
              </nav>
            </div>
          )}
        </header>
      )}

      {/* Main Page Content */}
      <main key={currentRoute} className="ed-page-transition relative z-10">
        {children}
      </main>

      {/* Editorial Publication Footer */}
      <footer className="relative z-10 border-t border-[rgba(31,25,24,0.16)] bg-[#E6DCC8] px-6 py-16 md:px-10 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <a
              href="#/"
              onClick={(e) => handleLinkClick(e, '/')}
              aria-label="Return to Homepage"
              className="inline-block"
            >
              <BrandLogo tint="dark" className="h-12 w-auto" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[rgba(31,25,24,0.72)]">
              Curated Kenyan safari journeys and Rift Valley day trips by{' '}
              {AGENCY_CONTACT.companyName}. Every enquiry is handled personally with tailored routing
              and quotations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <p className="ed-label text-[#A86438]">Destinations</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="#/destinations"
                    onClick={(e) => handleLinkClick(e, '/destinations')}
                    className="text-[rgba(31,25,24,0.72)] transition-colors hover:text-[#43282A]"
                  >
                    Destinations Overview
                  </a>
                </li>
                <li>
                  <a
                    href="#/destinations/amboseli"
                    onClick={(e) => handleLinkClick(e, '/destinations/amboseli')}
                    className="text-[rgba(31,25,24,0.72)] transition-colors hover:text-[#43282A]"
                  >
                    Amboseli National Park
                  </a>
                </li>
                <li>
                  <a
                    href="#/destinations/maasai-mara"
                    onClick={(e) => handleLinkClick(e, '/destinations/maasai-mara')}
                    className="text-[rgba(31,25,24,0.72)] transition-colors hover:text-[#43282A]"
                  >
                    Maasai Mara Reserve
                  </a>
                </li>
                <li>
                  <a
                    href="#/destinations/lake-naivasha"
                    onClick={(e) => handleLinkClick(e, '/destinations/lake-naivasha')}
                    className="text-[rgba(31,25,24,0.72)] transition-colors hover:text-[#43282A]"
                  >
                    Lake Naivasha
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="ed-label text-[#A86438]">Publication</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="#/about"
                    onClick={(e) => handleLinkClick(e, '/about')}
                    className="text-[rgba(31,25,24,0.72)] transition-colors hover:text-[#43282A]"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#/packages"
                    onClick={(e) => handleLinkClick(e, '/packages')}
                    className="text-[rgba(31,25,24,0.72)] transition-colors hover:text-[#43282A]"
                  >
                    Tour Packages
                  </a>
                </li>
                <li>
                  <a
                    href="#/enquire"
                    onClick={(e) => handleLinkClick(e, '/enquire')}
                    className="text-[rgba(31,25,24,0.72)] transition-colors hover:text-[#43282A]"
                  >
                    Booking Enquiry
                  </a>
                </li>
                <li>
                  <a
                    href="#/contact"
                    onClick={(e) => handleLinkClick(e, '/contact')}
                    className="text-[rgba(31,25,24,0.72)] transition-colors hover:text-[#43282A]"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="ed-label text-[#A86438]">Enquiries</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[rgba(31,25,24,0.72)]">
                <li>
                  <a
                    href={AGENCY_CONTACT.phoneHref}
                    className="font-medium text-[#1F1918] hover:text-[#A86438]"
                  >
                    {AGENCY_CONTACT.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={AGENCY_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[rgba(31,25,24,0.3)] underline-offset-4 hover:text-[#43282A]"
                  >
                    WhatsApp Direct
                  </a>
                </li>
                <li className="text-xs text-[rgba(31,25,24,0.55)]">
                  {AGENCY_CONTACT.emailPlaceholder}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 flex max-w-[1440px] flex-col items-start justify-between gap-4 border-t border-[rgba(31,25,24,0.16)] pt-6 text-xs text-[rgba(31,25,24,0.62)] sm:flex-row sm:items-center">
          <span>Travel Adventures Unlimited · Kenya</span>
          <span>Quotations arranged individually upon enquiry</span>
        </div>
      </footer>
    </div>
  );
}
