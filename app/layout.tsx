import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pavitri Hospital | Advanced Healthcare with Compassion',
  description:
    'Pavitri Hospital in Pandardih, Sihodih, Jharkhand provides modern healthcare, orthopedic expertise, diagnostics, and patient-centered care.',
  keywords: [
    'Pavitri Hospital',
    'Giridih hospital',
    'orthopedic surgeon',
    'healthcare',
    'diagnostics',
    'Jharkhand hospital'
  ],
  openGraph: {
    title: 'Pavitri Hospital',
    description:
      'Premium hospital website demo for Pavitri Hospital with modern healthcare branding.',
    type: 'website'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}