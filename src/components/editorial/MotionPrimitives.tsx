import React, { useEffect, useRef, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function useInViewOnce(
  ref: React.RefObject<HTMLElement | null>,
  threshold = 0.05
): boolean {
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(reduced);

  useEffect(() => {
    if (reduced || visible) {
      if (reduced) setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const revealIfInOrPassedViewport = () => {
      const target = ref.current;
      if (!target) return false;
      const rect = target.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.height > 0 && rect.top <= vh + 180) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInOrPassedViewport()) return;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= (window.innerHeight || 800) + 180) {
              setVisible(true);
              observer?.disconnect();
              break;
            }
          }
        },
        { threshold: Math.min(threshold, 0.02), rootMargin: '200px 0px 200px 0px' }
      );
      observer.observe(el);
    } else {
      setVisible(true);
    }

    let rafId = 0;
    const checkOnScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (revealIfInOrPassedViewport()) {
          observer?.disconnect();
          window.removeEventListener('scroll', checkOnScrollOrResize);
          window.removeEventListener('resize', checkOnScrollOrResize);
        }
      });
    };

    window.addEventListener('scroll', checkOnScrollOrResize, { passive: true });
    window.addEventListener('resize', checkOnScrollOrResize, { passive: true });

    const safetyTimer = window.setTimeout(() => {
      revealIfInOrPassedViewport();
    }, 650);

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', checkOnScrollOrResize);
      window.removeEventListener('resize', checkOnScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
    };
  }, [ref, threshold, reduced, visible]);

  return visible;
}

export function useScrollParallax(
  ref: React.RefObject<HTMLElement | null>,
  maxShiftPx = 28
): number {
  const reduced = usePrefersReducedMotion();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (reduced || maxShiftPx === 0) {
      setOffset(0);
      return;
    }
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const clamped = Math.max(-1, Math.min(1, progress));
      setOffset(Math.round(clamped * maxShiftPx * 10) / 10);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [ref, maxShiftPx, reduced]);

  return offset;
}

interface EditorialHeadingProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  staggerMs?: number;
  immediate?: boolean;
}

export function EditorialHeading({
  lines,
  as = 'h1',
  className = '',
  staggerMs = 28,
  immediate = false,
}: EditorialHeadingProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const inView = useInViewOnce(ref, 0.05);
  const visible = immediate || inView;

  let runningIndex = 0;

  const content = lines.map((line, lineIdx) => {
    const words = line.split(' ');
    return (
      <span key={lineIdx} className="block">
        {words.map((word, wordIdx) => {
          const chars = Array.from(word);
          return (
            <React.Fragment key={wordIdx}>
              <span className="inline-block whitespace-nowrap">
                {chars.map((char, charIdx) => {
                  const delay = runningIndex * staggerMs;
                  runningIndex += 1;
                  return (
                    <span key={charIdx} className="ed-char-wrap">
                      <span
                        className={`ed-char ${visible ? 'is-visible' : ''}`}
                        style={{ transitionDelay: `${delay}ms` }}
                      >
                        {char}
                      </span>
                    </span>
                  );
                })}
              </span>
              {wordIdx < words.length - 1 && (
                <span aria-hidden="true" className="inline-block w-[0.28em]">
                  {' '}
                </span>
              )}
            </React.Fragment>
          );
        })}
        {lineIdx < lines.length - 1 && <span className="sr-only"> </span>}
      </span>
    );
  });

  if (as === 'h2') {
    return (
      <h2 ref={ref} className={`font-editorial font-medium uppercase ${className}`}>
        {content}
      </h2>
    );
  }
  if (as === 'h3') {
    return (
      <h3 ref={ref} className={`font-editorial font-medium uppercase ${className}`}>
        {content}
      </h3>
    );
  }
  return (
    <h1 ref={ref} className={`font-editorial font-medium uppercase ${className}`}>
      {content}
    </h1>
  );
}

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  variant?: 'vertical' | 'left' | 'right' | 'pill';
  parallaxPx?: number;
  objectPosition?: string;
  caption?: string;
  immediate?: boolean;
}

export function RevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  variant = 'vertical',
  parallaxPx = 22,
  objectPosition = 'center center',
  caption,
  immediate = false,
}: RevealImageProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const inView = useInViewOnce(wrapRef, 0.04);
  const visible = immediate || inView;
  const shiftY = useScrollParallax(wrapRef, parallaxPx);
  const [failed, setFailed] = useState(false);

  const variantClass =
    variant === 'left'
      ? 'from-left'
      : variant === 'right'
        ? 'from-right'
        : variant === 'pill'
          ? 'rounded-full'
          : '';

  return (
    <figure className="m-0">
      <div
        ref={wrapRef}
        className={`ed-clip-frame ${variantClass} ${visible ? 'is-visible' : ''} bg-[#E6DCC8] ${className}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={immediate ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`ed-clip-img block h-full w-full object-cover ${imgClassName}`}
            style={{
              objectPosition,
              transform: visible
                ? `translate3d(0, ${shiftY}px, 0) scale(1.06)`
                : `translate3d(0, ${shiftY}px, 0) scale(1.25)`,
            }}
          />
        ) : (
          <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#ECE3D1] via-[#E6DCC8] to-[#D6C7B2] p-6 text-center">
            <span className="ed-label text-[#A86438]">Documentary Frame</span>
            <p className="mt-2 max-w-xs font-editorial text-lg text-[#43282A]">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 font-sans-editorial text-xs italic text-[rgba(31,25,24,0.62)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

interface CircularRevealImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function CircularRevealImage({ src, alt, className = 'w-16 h-16' }: CircularRevealImageProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const visible = useInViewOnce(ref, 0.05);
  const [failed, setFailed] = useState(false);

  return (
    <span
      ref={ref}
      className={`ed-circle-wrap ${visible ? 'is-visible' : ''} align-middle bg-[#E6DCC8] ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="ed-circle-img"
        />
      ) : (
        <span className="block h-full w-full bg-[#A86438]/30" aria-label={alt} />
      )}
    </span>
  );
}

interface FadeInBlockProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function FadeInBlock({ children, className = '', delayMs = 0 }: FadeInBlockProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewOnce(ref, 0.12);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 22px, 0)',
        transition: `opacity 850ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 850ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}

export function EditorialEmblemRing({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`ed-rotate-slow text-[#43282A]/55 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 5" />
      <circle cx="60" cy="60" r="38" stroke="currentColor" strokeWidth="0.6" />
      <line x1="60" y1="2" x2="60" y2="14" stroke="currentColor" strokeWidth="0.9" />
      <line x1="60" y1="106" x2="60" y2="118" stroke="currentColor" strokeWidth="0.9" />
      <line x1="2" y1="60" x2="14" y2="60" stroke="currentColor" strokeWidth="0.9" />
      <line x1="106" y1="60" x2="118" y2="60" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}
