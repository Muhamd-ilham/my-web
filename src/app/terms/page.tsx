import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/subpages.css';

export const metadata: Metadata = {
  title: 'Aturan Pakai | mhmdilham.my.id',
  description: 'Ketentuan penggunaan situs personal dan catatan Muhammad Ilham.',
};

export default function TermsPage() {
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
                <span className="sp-brush-title">ATURAN PAKAI</span>
              </div>
            </header>
            <div className="sp-breadcrumb-wrap">
              <nav className="sp-breadcrumb" aria-label="Breadcrumb">
                <span className="sp-breadcrumb-item">
                  <Link className="sp-breadcrumb-link" href="/">Beranda</Link>
                </span>
                <span className="sp-breadcrumb-item">
                  <span className="sp-breadcrumb-sep"> / </span>
                  <Link className="sp-breadcrumb-link" href="/terms">Aturan Pakai</Link>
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
              <h1 className="sp-page-title">Aturan Pakai</h1>
              <p className="sp-lead">
                Terakhir diperbarui: Desember 2026. Situs ini adalah ruang catatan pribadi, opini, dan eksperimen web milik Muhammad Ilham.
              </p>
              <div className="sp-divider" />

              <div className="sp-prose">
                <h2>1. Sifat Konten</h2>
                <p>
                  Sebagian besar tulisan di situs ini bersifat catatan pribadi, ulasan, dan dokumentasi teknis. Informasi dapat berubah sewaktu-waktu tanpa pemberitahuan sebelumnya.
                </p>

                <h2>2. Hak Cipta & Referensi</h2>
                <p>
                  Teks asli dan kode buatan sendiri berada di bawah hak cipta mhmdilham.my.id. Aset visual, merek, atau referensi pihak ketiga (termasuk metadata AniList dan inspirasi antarmuka) tetap menjadi milik pemiliknya masing-masing.
                </p>

                <h2>3. Penggunaan yang Wajar</h2>
                <p>
                  Kamu boleh mengutip bagian tulisan dengan mencantumkan sumber ke halaman terkait. Dilarang menyalin penuh konten untuk publikasi komersial tanpa izin atau melakukan tindakan yang mengganggu ketersediaan server.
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
