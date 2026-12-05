import { useEffect, useState } from 'react';
import { getTransparentKuduLogo } from '../../utils/logoProcessor';

interface BrandLogoProps {
  tint?: 'dark' | 'light';
  className?: string;
}

export function BrandLogo({ tint = 'dark', className = 'h-10 w-auto' }: BrandLogoProps) {
  const [src, setSrc] = useState<string>('');

  useEffect(() => {
    let active = true;
    getTransparentKuduLogo(tint).then((resolved) => {
      if (active) setSrc(resolved);
    });
    return () => {
      active = false;
    };
  }, [tint]);

  if (!src) {
    return <span className={`inline-block ${className}`} aria-hidden="true" />;
  }

  return (
    <img
      src={src}
      alt="Travel Adventures Unlimited Logo"
      className={`block object-contain ${className}`}
    />
  );
}
