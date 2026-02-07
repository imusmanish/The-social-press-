import type { Metadata } from 'next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'The Social Press - Independent News Portal',
  description: 'A modern news portal inspired by ThePrint with Hindi editorial section, premium subscriptions, and more.',
  keywords: 'news, journalism, hindi, editorial, premium content, india',
  authors: [{ name: 'The Social Press' }],
  openGraph: {
    title: 'The Social Press - Independent News Portal',
    description: 'A modern news portal inspired by ThePrint',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="antialiased">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
