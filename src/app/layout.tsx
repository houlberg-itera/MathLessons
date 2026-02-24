import type { Metadata } from 'next';
import { Fredoka, Quicksand, Comic_Neue, Nunito, Inter } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getLocale } from 'next-intl/server';
import './globals.css';

// Inter font for Nordic design (Grade 1+)
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const fredoka = Fredoka({
  subsets: ['latin'],
  variable: '--font-fredoka',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-quicksand',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const comicNeue = Comic_Neue({
  subsets: ['latin'],
  variable: '--font-comic-neue',
  display: 'swap',
  weight: ['400', '700'],
});

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
  weight: ['400', '600', '700'],
});

export const metadata: Metadata = {
  title: 'MathLessons - Sjov Matematiklæring for Børn',
  description: 'Interaktive matematikøvelser og spil for børn i klasse 1-5 (alder 6-11). Lær matematik gennem engagerende, gamificerede oplevelser.',
  keywords: 'matematik, læring, uddannelse, børn, kids, klasse 1-5, interaktiv, spil',
  authors: [{ name: 'MathLessons Team' }],
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    title: 'MathLessons - Sjov Matematiklæring for Børn',
    description: 'Interaktive matematikøvelser og spil for børn i klasse 1-5',
    type: 'website',
    locale: 'da_DK',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${fredoka.variable} ${quicksand.variable} ${comicNeue.variable} ${nunito.variable}`}>
      <head>
        <meta charSet="utf-8" />
      </head>
      <body className="font-body antialiased bg-gray-50">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
