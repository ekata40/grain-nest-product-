'use client';

export default function OrderNowLink({ href, className }: { href: string; className: string }) {
  function trackClick() {
    const pixelWindow = window as typeof window & {
      fbq?: (command: 'trackCustom', event: 'OrderNowClick') => void;
    };
    pixelWindow.fbq?.('trackCustom', 'OrderNowClick');
  }

  return (
    <a href={href} className={className} onClick={trackClick}>
      Order Now <span aria-hidden="true">→</span>
    </a>
  );
}
