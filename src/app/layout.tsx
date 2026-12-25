import type { Metadata } from 'next';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import '@/styles/portal.css'; // sesuaikan jika CSS kamu ada di ./globals.css

export const metadata: Metadata = {
  title: 'Muhammad Ilham | Catatan & Ruang Pribadi',
description: 'Situs pribadi Muhammad Ilham. Berisi tulisan, cerita sehari-hari, daftar bacaan, dan catatan seputar hal yang lagi ditekuni.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
