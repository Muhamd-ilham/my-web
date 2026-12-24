import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';
import '@/styles/subpages.css';

export const metadata: Metadata = {
  title: 'Kontak | mhmdilham.my.id',
  description:
    'Hubungi Muhammad Ilham untuk diskusi, pertanyaan seputar artikel, atau kerja sama pengembangan web.',
};

/* Isi email aktif kalau mau kartu Email ikut tampil */
const CONTACT_EMAIL = '';
const INSTAGRAM_URL = 'https://www.instagram.com/milhm24/';

export default function KontakPage() {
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
              {/* Kalau nanti bikin KONTAK.webp, tinggal ganti div.sp-stamp ini ke img.sp-brush-img */}
              <div className="sp-stamp">
                <span className="sp-stamp-main">KONTAK</span>
                <span className="sp-stamp-sub">ngobrol</span>
              </div>
            </header>

            <div className="sp-breadcrumb-wrap">
              <nav className="sp-breadcrumb" aria-label="Breadcrumb">
                <span className="sp-breadcrumb-item">
                  <Link className="sp-breadcrumb-link" href="/">
                    Beranda
                  </Link>
                </span>
                <span className="sp-breadcrumb-item">
                  <span className="sp-breadcrumb-sep"> / </span>
                  <Link className="sp-breadcrumb-link" href="/kontak">
                    Kontak
                  </Link>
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
              <p className="sp-lead">
                Mau tanya soal tulisan, diskusi proyek Laravel / Next.js, atau
                sekadar menyapa? Pilih jalur di kiri atau langsung kirim lewat
                form di samping.
              </p>

              <div className="sp-divider" />

              <div className="sp-contact-grid">
                <div className="sp-contact-info">
                  <h2 className="sp-section-heading">Jalur Cepat</h2>

                  <div className="sp-channel-list">
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sp-channel-card"
                    >
                      <span className="sp-channel-icon" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="3" width="18" height="18" rx="5" />
                          <circle cx="12" cy="12" r="4" />
                          <circle
                            cx="17.3"
                            cy="6.7"
                            r="1.25"
                            fill="currentColor"
                            stroke="none"
                          />
                        </svg>
                      </span>
                      <span className="sp-channel-text">
                        <span className="sp-channel-label">Instagram</span>
                        <span className="sp-channel-value">@milhm24</span>
                      </span>
                    </a>

                    {CONTACT_EMAIL && (
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="sp-channel-card"
                      >
                        <span className="sp-channel-icon" aria-hidden="true">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                            <polyline points="22,6 12,13 2,6" />
                          </svg>
                        </span>
                        <span className="sp-channel-text">
                          <span className="sp-channel-label">Email</span>
                          <span className="sp-channel-value">
                            {CONTACT_EMAIL}
                          </span>
                        </span>
                      </a>
                    )}

                    <div className="sp-channel-card">
                      <span className="sp-channel-icon" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <line x1="2" y1="12" x2="22" y2="12" />
                          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                        </svg>
                      </span>
                      <span className="sp-channel-text">
                        <span className="sp-channel-label">Website</span>
                        <span className="sp-channel-value">
                          mhmdilham.my.id
                        </span>
                      </span>
                    </div>

                    <div className="sp-channel-card">
                      <span className="sp-channel-icon" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                      </span>
                      <span className="sp-channel-text">
                        <span className="sp-channel-label">Domisili</span>
                        <span className="sp-channel-value">
                          Sukabumi, Jawa Barat
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                <ContactForm
                  instagramUrl={INSTAGRAM_URL}
                  contactEmail={CONTACT_EMAIL || undefined}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="sp-bottom-spacer" />
    </main>
  );
}
