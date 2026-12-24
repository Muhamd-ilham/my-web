import type { Metadata } from 'next';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import '@/styles/portal.css'; // sesuaikan jika CSS kamu ada di ./globals.css

export const metadata: Metadata = {
  title: 'mhmdilham.my.id — Portal & Catatan Muhammad Ilham',
  description: 'Seluruh isi situs ini adalah curhatan dari lubuk hati yang paling dalam.',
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
