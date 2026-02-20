import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { seo, brand } from '@/lib/config';

export const metadata: Metadata = {
  title: {
    default: seo.defaultTitle,
    template: `%s | ${brand.name} Machinery`,
  },
  description: seo.defaultDescription,
  keywords: [
    brand.name,
    'industrial floor scrubber',
    'industrial floor sweeper',
    'ride-on scrubber',
    'walk-behind scrubber',
    'industrial cleaning equipment',
    'floor cleaning machine',
    'commercial floor cleaner',
    'warehouse cleaning equipment',
    'factory floor scrubber',
    'floor sweeper machine',
    'road sweeper',
    'street cleaning machine',
  ],
  authors: [{ name: brand.fullName }],
  generator: 'Next.js',
  openGraph: {
    title: seo.defaultTitle,
    description: seo.defaultDescription,
    url: seo.siteUrl,
    siteName: seo.siteName,
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.NODE_ENV === 'development';

  return (
    <html lang="en">
      <body className={`antialiased`}>
        {isDev && <Inspector />}
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
