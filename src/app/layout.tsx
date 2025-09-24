import type { Metadata } from 'next';

import { Header } from '@/shared/ui';

import './globals.css';

export const metadata: Metadata = {
  title: 'Next.js Test App - FSD Architecture',
  description: 'Демонстрация различных видов рендеринга в Next.js с Feature-Sliced Design архитектурой',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
