import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/subpages.css';

export const metadata: Metadata = {
  title: 'Tentang | mhmdilham.my.id',
  description:
    'Profil singkat Muhammad Ilham — mahasiswa Teknik Informatika dan pengembang web dari Sukabumi.',
};

const SKILLS = [
  'Laravel',
  'Next.js',
  'React',
  'TypeScript',
  'PHP',
  'Flutter',
  'WordPress',
  'MySQL',
  'Cloudflare R2',
];

const PROJECTS = [
  {
    name: 'YoreDaze',
    stack: 'Laravel 12 · Next.js 16 · Android',
    desc: 'Platform streaming anime dengan API terpisah, frontend Next.js produksi, dan aplikasi mobile pendamping.',
  },
  {
    name: 'Duitku',
    stack: 'Laravel 12 · Mobile-First UI',
    desc: 'Aplikasi pencatatan keuangan pribadi multi-dompet lengkap dengan manajemen kategori dan grafik arus kas.',
  },
  {
    name: 'Wisata Alam OASIS Sukabumi',
    stack: 'Laravel 12 · Ticketing',
    desc: 'Portal wisata dengan galeri destinasi, filter kategori, dan panel pengelolaan paket tiket.',
  },
];

export default function AboutPage() {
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
              <div className="sp-stamp">
                <span className="sp-stamp-main">TENTANG</span>
                <span className="sp-stamp-sub">profil</span>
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
                  <Link className="sp-breadcrumb-link" href="/about">
                    Tentang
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
              <div className="sp-divider" />

              <div className="sp-about-hero">
                <div className="sp-about-avatar-wrap">
                  <img
                    src="/images/avatar.webp"
                    alt="Muhammad Ilham"
                    className="sp-about-avatar"
                  />
                </div>

                <div className="sp-about-intro">
                  <span className="sp-about-kicker">PROFIL</span>
                  <h1 className="sp-about-name">Muhammad Ilham</h1>
                  <p className="sp-about-role">
                    Web Developer · Mahasiswa Teknik Informatika
                  </p>
                  <p className="sp-about-bio">
                    Suka ngulik aplikasi web dan mobile mulai dari backend
                    Laravel, frontend Next.js, sampai otomasi dan pengelolaan
                    server sendiri. Situs ini dipakai buat nyimpen dokumentasi
                    proyek, catatan teknis, dan cerita santai sehari-hari.
                  </p>
                </div>
              </div>

              <div className="sp-about-block">
                <h2 className="sp-section-heading">Ringkasan</h2>
                <div className="sp-spec-list">
                  <div className="sp-spec-row">
                    <span className="sp-spec-key">Nama</span>
                    <span className="sp-spec-val">Muhammad Ilham</span>
                  </div>
                  <div className="sp-spec-row">
                    <span className="sp-spec-key">Domisili</span>
                    <span className="sp-spec-val">Sukabumi, Jawa Barat</span>
                  </div>
                  <div className="sp-spec-row">
                    <span className="sp-spec-key">Pendidikan</span>
                    <span className="sp-spec-val">
                      Teknik Informatika — Universitas Nusa Putra
                    </span>
                  </div>
                  <div className="sp-spec-row">
                    <span className="sp-spec-key">Fokus</span>
                    <span className="sp-spec-val">
                      Full-Stack Web, REST API & Mobile App
                    </span>
                  </div>
                </div>
              </div>

              <div className="sp-about-block">
                <h2 className="sp-section-heading">Stack yang Sering Dipakai</h2>
                <div className="sp-skill-list">
                  {SKILLS.map((skill) => (
                    <span key={skill} className="sp-skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="sp-about-block">
                <h2 className="sp-section-heading">Proyek Pilihan</h2>
                <div className="sp-project-grid">
                  {PROJECTS.map((proj) => (
                    <article key={proj.name} className="sp-project-card">
                      <div className="sp-project-top">
                        <h3 className="sp-project-title">{proj.name}</h3>
                        <svg
                          width="26"
                          height="7"
                          viewBox="0 0 26 7"
                          className="sp-arrow-icon"
                          aria-hidden="true"
                        >
                          <path d="M16.172,7,26,3.412,16.213,0l-4,2.66H5.692A2.913,2.913,0,0,0,2.912.527,2.942,2.942,0,0,0,0,3.5,2.942,2.942,0,0,0,2.912,6.473,2.913,2.913,0,0,0,5.692,4.34h6.431ZM2.912,4.792a1.293,1.293,0,0,1,0-2.584,1.293,1.293,0,0,1,0,2.584" />
                        </svg>
                      </div>
                      <p className="sp-project-stack">{proj.stack}</p>
                      <p className="sp-project-desc">{proj.desc}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className="sp-ribbon">
              <div className="sp-ribbon-grid">
                <div className="sp-ribbon-copy">
                  <p className="sp-ribbon-eyebrow">TERTARIK NGOBROL?</p>
                  <p className="sp-ribbon-title">
                    Kirim pesan atau sapa lewat Instagram.
                  </p>
                </div>

                <div className="sp-ribbon-chara" aria-hidden="true">
                  <img src="/images/ilham.webp" alt="" />
                </div>

                <div className="sp-ribbon-actions">
                  <Link
                    href="/kontak"
                    className="sp-ribbon-btn sp-ribbon-btn--dark"
                  >
                    KE KONTAK
                  </Link>
                  <a
                    href="https://www.instagram.com/milhm24/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sp-ribbon-btn"
                  >
                    @milhm24
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="sp-bottom-spacer" />
    </main>
  );
}
