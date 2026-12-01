'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

import { metaPixelId } from '@/lib/metaPixel';

export default function MetaPixel() {
  const pathname = usePathname();

  useEffect(() => {
    const pixelWindow = window as typeof window & {
      fbq?: (command: 'track', event: 'PageView') => void;
      grainNestPixelPath?: string;
    };
    if (!pathname || !pixelWindow.fbq || pixelWindow.grainNestPixelPath === pathname) return;
    pixelWindow.fbq('track', 'PageView');
    pixelWindow.grainNestPixelPath = pathname;
  }, [pathname]);

  return (
    <noscript>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        height={1}
        width={1}
        style={{ display: 'none' }}
        src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
      />
    </noscript>
  );
}
