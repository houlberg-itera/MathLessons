import type { Metadata } from 'next';
import { Fredoka, Quicksand, Comic_Neue, Nunito } from 'next/font/google';
import './globals.css';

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
  title: 'MathLessons - Fun Math Learning for Kids',
  description: 'Interactive math exercises and games for children in grades 1-5 (ages 6-11). Learn math through engaging, gamified experiences.',
  keywords: 'math, learning, education, children, kids, grades 1-5, interactive, games',
  authors: [{ name: 'MathLessons Team' }],
  openGraph: {
    title: 'MathLessons - Fun Math Learning for Kids',
    description: 'Interactive math exercises and games for children in grades 1-5',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${quicksand.variable} ${comicNeue.variable} ${nunito.variable}`}>
      <body className="font-body antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}
