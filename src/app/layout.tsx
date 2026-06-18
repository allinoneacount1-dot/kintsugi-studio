import type { Metadata, Viewport } from 'next';
import { Fraunces, Space_Grotesk } from 'next/font/google';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz'],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://kintsugi.studio'),
  title: {
    default: 'Kintsugi — Mended by Design. Built to Last.',
    template: '%s | Kintsugi',
  },
  description:
    'A studio grounded in the Japanese philosophy of Kintsugi — treating imperfection as beauty, structure as honesty. We turn flaws into features, fragments into wholeness.',
  keywords: ['kintsugi', 'design studio', 'brand identity', 'digital craft', 'editorial design'],
  authors: [{ name: 'Kintsugi Studio' }],
  creator: 'Kintsugi Studio',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://kintsugi.studio',
    siteName: 'Kintsugi Studio',
    title: 'Kintsugi — Mended by Design. Built to Last.',
    description:
      'A studio grounded in the Japanese philosophy of Kintsugi — treating imperfection as beauty, structure as honesty.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Kintsugi Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kintsugi — Mended by Design. Built to Last.',
    description:
      'A studio grounded in the Japanese philosophy of Kintsugi — treating imperfection as beauty, structure as honesty.',
    images: ['/og-image.svg'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-touch-icon.svg' },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#F4F1EA',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${spaceGrotesk.variable}`}>
      <body className="font-body bg-bone text-ink antialiased">
        {/* Grain overlay */}
        <div className="grain-overlay" aria-hidden="true" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Kintsugi Studio',
              alternateName: 'Kintsugi',
              url: 'https://kintsugi.studio',
              logo: 'https://kintsugi.studio/favicon.svg',
              description:
                'A studio grounded in the Japanese philosophy of Kintsugi — treating imperfection as beauty, structure as honesty.',
              foundingDate: '2020',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Tokyo',
                addressCountry: 'JP',
              },
              sameAs: [
                'https://twitter.com/kintsugi',
                'https://instagram.com/kintsugi',
                'https://linkedin.com/company/kintsugi',
              ],
            }),
          }}
        />

        <Navigation />

        <main id="main-content">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
