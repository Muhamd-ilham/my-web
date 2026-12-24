'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const THRESHOLD = 40;
    let ticking = false;

    const syncHeader = () => {
      ticking = false;
      setScrolled(window.scrollY > THRESHOLD);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(syncHeader);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    syncHeader();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-locked', menuOpen);
    return () => document.body.classList.remove('menu-locked');
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`site-header${scrolled ? ' is-scrolled' : ''}`}
        id="site-header"
      >
        <Link className="header-logo" href="/" onClick={closeMenu}>
          <img
            src="https://naruto-official.com/common/logo_ja.webp"
            alt="mhmdilham.my.id"
            className="header-logo__img"
          />
        </Link>

        <div className="header-inner">
          <nav className="header-nav" aria-label="Navigasi utama">
            <Link aria-label="POST" className="header-nav__item" href="/news">
              <img
                src="https://naruto-official.com/common/header/icon/news_wh.svg"
                alt="post"
                className="header-nav__icon"
              />
              <p className="header-nav__label">POST</p>
            </Link>

            <Link
              aria-label="CERITA"
              className="header-nav__item"
              href="/story"
            >
              <img
                src="https://naruto-official.com/common/header/icon/special_wh.svg"
                alt="cerita"
                className="header-nav__icon"
              />
              <p className="header-nav__label">CERITA</p>
            </Link>

            <Link aria-label="BUKU" className="header-nav__item" href="/comics">
              <img
                src="https://naruto-official.com/common/header/icon/comics_wh.svg"
                alt="buku"
                className="header-nav__icon"
              />
              <p className="header-nav__label">BUKU</p>
            </Link>

            <Link aria-label="ANIME" className="header-nav__item" href="/anime">
              <img
                src="https://naruto-official.com/common/header/icon/anime_wh.svg"
                alt="anime"
                className="header-nav__icon"
              />
              <p className="header-nav__label">ANIME</p>
            </Link>

            <Link
              aria-label="JEJAK"
              className="header-nav__item"
              href="/about"
            >
              <svg
                className="header-nav__icon header-nav__icon--svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20.2C4 16.2 7.5 13.5 12 13.5s8 2.7 8 6.7c0 .44-.36.8-.8.8H4.8a.8.8 0 0 1-.8-.8z" />
              </svg>
              <p className="header-nav__label">PROFIL</p>
            </Link>

            <Link
              aria-label="KONTAK"
              className="header-nav__item"
              href="/kontak"
            >
              <svg
                className="header-nav__icon header-nav__icon--svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v.1L12 12.4 3 6.6v-.1z" />
                <path d="M3 8.6v8.9A1.5 1.5 0 0 0 4.5 19h15a1.5 1.5 0 0 0 1.5-1.5V8.6L12 14.4 3 8.6z" />
              </svg>
              <p className="header-nav__label">KONTAK</p>
            </Link>
          </nav>
        </div>
      </header>

      {/* Tombol Menu & Overlay Drawer */}
      <div className="menu-btn-wrap">
        <button
          type="button"
          className={`menu-btn${menuOpen ? ' is-open' : ''}`}
          id="menu-btn"
          aria-expanded={menuOpen}
          aria-controls="menu"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          onClick={toggleMenu}
        >
          <img
            className="menu-btn__icon icon-open"
            src="https://naruto-official.com/common/header/menu_btn_new.svg"
            alt="menu"
          />
          <svg
            className="menu-btn__close icon-close"
            viewBox="0 0 24 24"
            width="26"
            height="26"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="square"
            aria-hidden="true"
          >
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>

      <div
        id="menu"
        className={`menu-overlay${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu();
        }}
      >
        <div
          className="menu-panel"
          id="menu-panel"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMenu();
          }}
        >
          <div className="menu-grid" id="menu-grid" aria-hidden={!menuOpen}>
            {/* Kolom 1: BERANDA */}
            <div className="menu-col">
              <div className="menu-group">
                <div className="menu-eyebrow">BERANDA</div>
                <Link
                  tabIndex={menuOpen ? 0 : -1}
                  className="menu-link"
                  href="/"
                  onClick={closeMenu}
                >
                  Halaman Utama
                </Link>
                <Link
                  tabIndex={menuOpen ? 0 : -1}
                  className="menu-sublink"
                  href="/#ranking"
                  onClick={closeMenu}
                >
                  <span className="menu-sublink__branch" />
                  <span className="menu-sublink__text">Ranking Mingguan</span>
                </Link>
              </div>
            </div>

            {/* Kolom 2: POST */}
            <div className="menu-col">
              <div className="menu-group">
                <div className="menu-eyebrow">POST</div>
                <Link
                  tabIndex={menuOpen ? 0 : -1}
                  className="menu-link"
                  href="/news"
                  onClick={closeMenu}
                >
                  Post Terbaru
                </Link>
                <Link
                  tabIndex={menuOpen ? 0 : -1}
                  className="menu-sublink"
                  href="/story"
                  onClick={closeMenu}
                >
                  <span className="menu-sublink__branch" />
                  <span className="menu-sublink__text">Cerita Aja Sih</span>
                </Link>
              </div>
            </div>

            {/* Kolom 3: PROFIL & BUKU */}
            <div className="menu-col">
              <div className="menu-group">
                <div className="menu-eyebrow">PROFIL</div>
                <Link
                  tabIndex={menuOpen ? 0 : -1}
                  className="menu-link"
                  href="/about"
                  onClick={closeMenu}
                >
                  <span className="menu-naruto-en">ILHAM</span>
                  <span className="menu-naruto-ja">siapa sih?</span>
                </Link>
                <Link
                  tabIndex={menuOpen ? 0 : -1}
                  className="menu-sublink"
                  href="/about"
                  onClick={closeMenu}
                >
                  <span className="menu-sublink__branch" />
                  <span className="menu-sublink__text">
                    Jejak Hidup{' '}
                    <span className="menu-sublink__subtitle">2004–2026</span>
                  </span>
                </Link>
              </div>

              <div className="menu-group">
                <div className="menu-eyebrow">BUKU</div>
                <Link
                  tabIndex={menuOpen ? 0 : -1}
                  className="menu-link"
                  href="/comics"
                  onClick={closeMenu}
                >
                  Buku Pilihan
                </Link>
              </div>
            </div>

            {/* Kolom 4: ANIME & Pintasan */}
            <div className="menu-col">
              <div className="menu-group">
                <div className="menu-eyebrow">ANIME</div>
                <Link
                  tabIndex={menuOpen ? 0 : -1}
                  className="menu-link"
                  href="/anime"
                  onClick={closeMenu}
                >
                  Deretan Anime Favorit
                </Link>
              </div>

              <div className="menu-related">
                <div className="menu-related__label">
                  <span>Pintasan</span>
                </div>
                <div className="menu-related__list">
                  <div className="menu-group menu-group--tight">
                    <div className="menu-eyebrow">TERATAS</div>
                    <Link
                      tabIndex={menuOpen ? 0 : -1}
                      className="menu-link"
                      href="/#ranking"
                      onClick={closeMenu}
                    >
                      Artikel Paling Rame
                    </Link>
                  </div>
                  <div className="menu-group menu-group--tight">
                    <div className="menu-eyebrow">CATATAN</div>
                    <Link
                      tabIndex={menuOpen ? 0 : -1}
                      className="menu-link"
                      href="/story"
                      onClick={closeMenu}
                    >
                      Cerita Aja Sih
                    </Link>
                  </div>
                </div>
              </div>

              {/* SPESIAL versi mobile */}
              <div className="menu-special-sp">
                <div className="menu-group">
                  <div className="menu-eyebrow">SPESIAL</div>
                  <Link
                    tabIndex={menuOpen ? 0 : -1}
                    className="menu-link"
                    href="/story"
                    onClick={closeMenu}
                  >
                    Halaman Spesial
                  </Link>
                </div>
              </div>
            </div>

            {/* Kolom 5: SPESIAL (Desktop), Kontak, Sosmed */}
            <div className="menu-col">
              <div className="menu-special-pc">
                <div className="menu-group">
                  <div className="menu-eyebrow">SPESIAL</div>
                  <Link
                    tabIndex={menuOpen ? 0 : -1}
                    className="menu-link"
                    href="/story"
                    onClick={closeMenu}
                  >
                    Halaman Spesial
                  </Link>
                </div>
              </div>

              <div className="menu-contact">
                <Link
                  tabIndex={menuOpen ? 0 : -1}
                  className="menu-contact__link"
                  href="/kontak"
                  onClick={closeMenu}
                >
                  Hubungi Gw
                </Link>
              </div>

              <div className="menu-sns">
                <div className="menu-sns__label">SOSMED</div>
                <div className="menu-sns__list">
                  <a
                    tabIndex={menuOpen ? 0 : -1}
                    rel="noreferrer noopener"
                    target="_blank"
                    aria-label="Instagram @milhm24"
                    href="https://www.instagram.com/milhm24/"
                    className="menu-sns__item"
                  >
                    <span className="menu-sns__circle">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#000000"
                        strokeWidth={2.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle
                          cx="17.3"
                          cy="6.7"
                          r="1.25"
                          fill="#000000"
                          stroke="none"
                        />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
