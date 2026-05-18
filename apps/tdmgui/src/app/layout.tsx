import type { Metadata } from 'next';
import { fonts } from '@tdmg/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'tdmgui',
  description: 'TDMG main UI application',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: fonts.sans }}>{children}</body>
    </html>
  );
}
