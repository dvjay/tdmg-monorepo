import type { Metadata } from 'next';
import { fonts } from '@tdmg/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Clothing Store',
  description: 'Modern clothing for every occasion',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: fonts.sans }}>{children}</body>
    </html>
  );
}
