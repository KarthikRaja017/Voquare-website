import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import Nav from '@/components/layout/Nav';
import Footer from '@/components/layout/Footer';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://Voqare.com'),
  title: {
    default: 'Voqare - Calm Health Care management software',
    template: '%s | Voqare',
  },
  description:
    'Voqare is web software for clinics in India: patients, appointments, medical records, billing, staff and permissions - in one calm, auditable place.',
  keywords: [
    'Voqare',
    'clinic management software',
    'clinic software India',
    'patient records',
    'appointment scheduling',
    'clinic billing',
  ],
  openGraph: {
    type: 'website',
    siteName: 'Voqare',
    title: 'Voqare - Calm Health Care management software',
    description:
      'Patients, appointments, medical records, billing, staff and permissions - one calm system for your clinic.',
    images: [
      {
        url: '/favicon.png?v=2',
        width: 512,
        height: 512,
        alt: 'Voqare logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Voqare - Calm Health Care management software',
    description:
      'Patients, appointments, medical records, billing, staff and permissions - one calm system for your clinic.',
    images: ['/favicon.png?v=2'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: 'any' },
      { url: '/favicon.png?v=2', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico?v=2',
    apple: '/apple-touch-icon.png?v=2',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-cream font-sans text-ink">
        <Providers>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
