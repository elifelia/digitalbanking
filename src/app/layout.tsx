import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'NovaBank — Digital Banking Reinvented',
  description: 'Modern digital banking app for everyday money management.',
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: 'NovaBank — Digital Banking Reinvented',
    description: 'Modern digital banking app for everyday money management.',
    url: 'https://example.com',
    siteName: 'NovaBank',
    locale: 'en_US',
    type: 'website'
  },
  themeColor: '#2f85ff'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} bg-ink text-white h-full`}> 
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">{children}</main>
      </body>
    </html>
  );
}


