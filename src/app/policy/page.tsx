import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/subpages.css';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi | mhmdilham.my.id',
  description: 'Informasi mengenai pengelolaan data dan privasi pengunjung mhmdilham.my.id.',
};

export default function PolicyPage() {
  return (
    <main className="sp-main">
      <picture className="sp-bg-picture" aria-hidden="true">
        <source
          srcSet="/images/mobile.webp"
          media="screen and (max-width: 1023px)"
        />
        <img
          src="/images/dekstop.webp"
          alt=""
          className="sp-bg-img"
        />
      </picture>

      <div className="sp-hero-header">
        <div className="sp-container">
          <div className="sp-hero-row">
            <header>
              <div className="sp-brush-wrap">
                <span className="sp-brush-title">KEBIJAKAN PRIVASI</span>
              </div>
            </header>
            <div className="sp-breadcrumb-wrap">
              <nav className="sp-breadcrumb" aria-label="Breadcrumb">
                <span className="sp-breadcrumb-item">
                  <Link className="sp-breadcrumb-link" href="/">Beranda</Link>
                </span>
                <span className="sp-breadcrumb-item">
                  <span className="sp-breadcrumb-sep"> / </span>
                  <Link className="sp-breadcrumb-link" href="/policy">Kebijakan Privasi</Link>
                </span>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <section className="sp-card-section">
        <div className="sp-container">
          <div className="sp-card">
            <div className="sp-card-inner">
              <h1 className="sp-page-title">Kebijakan Privasi</h1>
              <p className="sp-lead">
                Privasi kamu penting. Situs ini tidak menjual atau memperdagangkan data pengunjung kepada pihak ketiga.
              </p>
              <div className="sp-divider" />

              <div className="sp-prose">
                <h2>1. Data yang Mungkin Tercatat</h2>
                <p>
                  Secara standar, server hosting dan CDN dapat mencatat log teknis dasar (seperti alamat IP singkat, jenis browser, dan waktu akses) untuk keamanan serta pencegahan penyalahgunaan.
                </p>

                <h2>2. Layanan Eksternal</h2>
                <p>
                  Beberapa halaman memuat data atau aset dari layanan pihak ketiga (seperti API backend portal dan AniList). Permintaan ke layanan tersebut mengikuti kebijakan privasi masing-masing penyedia.
                </p>

                <h2>3. Pertanyaan & Penghapusan Data</h2>
                <p>
                  Jika kamu pernah mengirim pesan dan ingin meminta koreksi atau penghapusan, silakan hubungi lewat halaman{' '}
                  <Link href="/kontak">Kontak Kami</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="sp-bottom-spacer" />
    </main>
  );
}
