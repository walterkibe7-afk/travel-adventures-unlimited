import { useCallback, useEffect, useMemo, useState } from 'react';
import { EditorialLayout } from './components/editorial/EditorialLayout';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { EnquiryPage } from './pages/EnquiryPage';
import { PackageDetailPage } from './pages/PackageDetailPage';
import { PackagesPage } from './pages/PackagesPage';

interface ParsedRoute {
  path: string;
  query: URLSearchParams;
}

function parseCurrentRoute(): ParsedRoute {
  const rawHash = window.location.hash;
  if (rawHash && rawHash.startsWith('#')) {
    const cleaned = rawHash.slice(1);
    const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
    const [pathPart, queryPart = ''] = normalized.split('?');
    const trimmedPath = pathPart === '/home' ? '/' : pathPart || '/';
    return {
      path: trimmedPath,
      query: new URLSearchParams(queryPart),
    };
  }

  const pathname = window.location.pathname;
  if (pathname && pathname !== '/' && pathname !== '/index.html') {
    return {
      path: pathname.replace(/\/+$/, '') || '/',
      query: new URLSearchParams(window.location.search),
    };
  }

  return {
    path: '/',
    query: new URLSearchParams(window.location.search),
  };
}

function getPageTitle(path: string): string {
  switch (path) {
    case '/destinations':
      return 'Destinations | Travel Adventures Unlimited';
    case '/destinations/amboseli':
      return 'Amboseli National Park | Travel Adventures Unlimited';
    case '/destinations/maasai-mara':
      return 'Maasai Mara National Reserve | Travel Adventures Unlimited';
    case '/destinations/lake-naivasha':
      return 'Lake Naivasha | Travel Adventures Unlimited';
    case '/about':
      return 'About Us | Travel Adventures Unlimited';
    case '/contact':
      return 'Contact Us | Travel Adventures Unlimited';
    case '/enquire':
      return 'Booking Enquiry | Travel Adventures Unlimited';
    case '/packages':
      return 'Tour Packages | Travel Adventures Unlimited';
    default:
      if (path.startsWith('/packages/')) {
        return 'Package Itinerary Template | Travel Adventures Unlimited';
      }
      return 'Travel Adventures Unlimited | Day Trips & Safaris in Kenya';
  }
}

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() => parseCurrentRoute());
  const [portalReady, setPortalReady] = useState<boolean>(() =>
    document.body.classList.contains('portal-ready')
  );

  const isHome = route.path === '/';
  const isLandingView = route.path === '/' || route.path === '/destinations';

  const navigate = useCallback((target: string) => {
    const normalized = target.startsWith('/') ? target : `/${target}`;
    const nextHash = normalized === '/' ? '#/' : `#${normalized}`;

    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(parseCurrentRoute());
    }

    if (normalized === '/') {
      window.dispatchEvent(new CustomEvent('tau:return-home'));
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else if (normalized === '/destinations') {
      window.dispatchEvent(new CustomEvent('tau:return-home'));
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      const next = parseCurrentRoute();
      setRoute(next);
      if (next.path === '/') {
        window.dispatchEvent(new CustomEvent('tau:return-home'));
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (next.path === '/destinations') {
        window.dispatchEvent(new CustomEvent('tau:return-home'));
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    const onPortalReady = () => setPortalReady(true);
    const onPortalReset = () => setPortalReady(false);

    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('tau:portal-ready', onPortalReady);
    window.addEventListener('tau:portal-reset', onPortalReset);

    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('tau:portal-ready', onPortalReady);
      window.removeEventListener('tau:portal-reset', onPortalReset);
    };
  }, []);

  useEffect(() => {
    document.title = getPageTitle(route.path);
    document.body.classList.toggle('is-subpage', !isLandingView);

    if (!isLandingView) {
      document.documentElement.classList.add('scroll-unlocked');
    } else if (!portalReady) {
      document.documentElement.classList.remove('scroll-unlocked');
    } else {
      document.documentElement.classList.add('scroll-unlocked');
    }

    if (route.path === '/destinations' && portalReady) {
      requestAnimationFrame(() => {
        const el = document.getElementById('explore-the-wild');
        if (el) {
          el.scrollIntoView({ behavior: 'auto' });
        }
      });
    }
  }, [isLandingView, portalReady, route.path]);

  const activeContent = useMemo(() => {
    if (route.path === '/' || route.path === '/destinations') {
      return <DestinationsPage onNavigate={navigate} />;
    }
    if (route.path === '/destinations/amboseli') {
      return <DestinationDetailPage slug="amboseli" onNavigate={navigate} />;
    }
    if (route.path === '/destinations/maasai-mara') {
      return <DestinationDetailPage slug="maasai-mara" onNavigate={navigate} />;
    }
    if (route.path === '/destinations/lake-naivasha') {
      return <DestinationDetailPage slug="lake-naivasha" onNavigate={navigate} />;
    }
    if (route.path === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (route.path === '/contact') {
      return <ContactPage />;
    }
    if (route.path === '/enquire') {
      return <EnquiryPage initialDestination={route.query.get('destination') ?? undefined} />;
    }
    if (route.path === '/packages') {
      return <PackagesPage onNavigate={navigate} />;
    }
    if (route.path.startsWith('/packages/')) {
      const slug = route.path.replace('/packages/', '').split('/')[0];
      return <PackageDetailPage slug={slug} onNavigate={navigate} />;
    }
    return <DestinationsPage onNavigate={navigate} />;
  }, [navigate, route]);

  // Preserve the homepage opening sequence & approved hero untouched;
  // editorial sections appear naturally below the 100vh hero once portalReady is true,
  // or immediately on dedicated inner subpage routes.
  if (isLandingView && !portalReady) {
    return null;
  }

  return (
    <EditorialLayout
      currentRoute={isHome ? '/destinations' : route.path}
      onNavigate={navigate}
      hideHeader={isLandingView}
    >
      {activeContent}
    </EditorialLayout>
  );
}
