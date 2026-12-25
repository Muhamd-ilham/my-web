import type { Metadata } from 'next';
import Link from 'next/link';
import LifeStoryBook from '@/components/LifeStoryBook';
import '@/styles/life-book.css';

export const metadata: Metadata = {
  title: 'Jejak Hidup 2004–2026 | mhmdilham.my.id',
  description:
    'Buku cerita hidup interaktif Muhammad Ilham — dari 2004 hingga sekarang.',
};

export default function LifeStoryPage() {
  return (
    <main className="lb-main">
      <picture className="lb-bg-picture" aria-hidden="true">
        <source
          srcSet="/images/mobilee.webp"
          media="screen and (max-width: 1023px)"
        />
        <img
          src="/images/destop.webp"
          alt=""
          className="lb-bg-img"
        />
      </picture>

      <div className="lb-hero-header">
        <div className="lb-container">
          <div className="lb-hero-row">
            <div className="lb-stamp">
              <span className="lb-stamp-main">CURAHAN HATI</span>
              <span className="lb-stamp-sub">2026</span>
            </div>

            <nav className="lb-breadcrumb" aria-label="Breadcrumb">
              <Link className="lb-breadcrumb-link" href="/">
                Beranda
              </Link>
              <span className="lb-breadcrumb-sep"> / </span>
              <Link className="lb-breadcrumb-link" href="/about">
                Profil
              </Link>
              <span className="lb-breadcrumb-sep"> / </span>
              <Link className="lb-breadcrumb-link" href="/about/story">
                Curahan Hati
              </Link>
            </nav>
          </div>
        </div>
      </div>

      <section>
        <div className="lb-container">
          <LifeStoryBook />
        </div>
      </section>
    </main>
  );
}
