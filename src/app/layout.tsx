import type { Metadata } from 'next';
import MetaPixel from '@/components/MetaPixel';
import { metaPixelId } from '@/lib/metaPixel';
import './globals.css';

export const metadata: Metadata = {
  title: 'Grain Nest | A calmer, tidier kitchen',
  description: 'Discover a compact rotating dry food dispenser for everyday grains. Order with Cash on Delivery.',
};

const metaPixelScript = `
  (function () {
  // The layout script can be evaluated again in the same document.
  if (window.grainNestPixelPath !== undefined) return;
  window.grainNestPixelPath = window.location.pathname;

  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  // Next.js route changes are tracked explicitly by the MetaPixel component.
  fbq.disablePushState = true;
  fbq('init', '${metaPixelId}');
  fbq('track', 'PageView');
  })();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script id="meta-pixel" dangerouslySetInnerHTML={{ __html: metaPixelScript }} />
      </head>
      <body>
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
