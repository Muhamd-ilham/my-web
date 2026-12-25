import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/subpages.css';

export const metadata: Metadata = {
  title: 'BUKU Pilihan | mhmdilham.my.id',
  description:
    'Daftar buku pilihan yang dibaca dan direkomendasikan.',
};

type BookItem = {
  id: string;
  title: string;
  author: string;
  category: string;
  year: string;
  summary: string;
  accent: string;
};

const BOOKS: BookItem[] = [
  {
    id: 'sirah-nabawiyah',
    title: 'Sirah Nabawiyah',
    author: 'Syaikh Shafiyyurrahman al-Mubarakfuri',
    category: 'Sejarah & Islam',
    year: 'Ar-Rahiq Al-Makhtum',
    summary:
      'Kisah lengkap perjalanan hidup Nabi Muhammad SAW dari sebelum kenabian hingga wafat, penuh pelajaran kepemimpinan dan keteguhan.',
    accent: '#22c55e',
  },
  {
    id: 'bersikap-bodo-amat',
    title: 'Sebuah Seni untuk Bersikap Bodo Amat',
    author: 'Mark Manson',
    category: 'Pengembangan Diri',
    year: '2016',
    summary:
      'Ngajak fokus cuma ke hal yang benar-benar penting dan berhenti membuang energi buat hal di luar kendali kita.',
    accent: '#fa9427',
  },
  {
    id: 'how-to-win-friends',
    title: 'How to Win Friends and Influence People',
    author: 'Dale Carnegie',
    category: 'Komunikasi',
    year: '1936',
    summary:
      'Klasik soal cara membangun relasi, jadi pendengar yang baik, dan ngobrol supaya orang merasa dihargai.',
    accent: '#38bdf8',
  },
  {
    id: 'minna-no-nihongo',
    title: 'Minna no Nihongo',
    author: '3A Corporation',
    category: 'Bahasa Jepang',
    year: 'Shokyu I & II',
    summary:
      'Buku pegangan wajib buat mulai belajar grammar, kosakata, dan percakapan dasar bahasa Jepang dari nol.',
    accent: '#f43f5e',
  },
];

export default function BooksPage() {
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
    <img
      src="/images/BUKU.webp"
      alt="Buku Pilihan"
      className="sp-brush-img"
    />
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
                  <Link className="sp-breadcrumb-link" href="/comics">
                    Buku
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
                Beberapa buku yang lumayan ngebentuk cara mikir, ngobrol, sampai
                bantu belajar bahasa Jepang.
              </p>

              <div className="sp-divider" />

              <div className="sp-book-grid">
                {BOOKS.map((book, idx) => (
                  <article
                    key={book.id}
                    className="sp-book-card"
                    style={
                      { '--book-accent': book.accent } as React.CSSProperties
                    }
                  >
                    <div className="sp-book-spine">
                      <span className="sp-book-num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="sp-book-cat">{book.category}</span>
                    </div>

                    <div className="sp-book-body">
                      <h2 className="sp-book-title">{book.title}</h2>
                      <p className="sp-book-author">
                        {book.author} · {book.year}
                      </p>
                      <p className="sp-book-summary">{book.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="sp-bottom-spacer" />
    </main>
  );
}
