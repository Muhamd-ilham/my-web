'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

/* =========================================================
   TIPE STIKER & HALAMAN CURHAT
   Tempel link gambar (PNG/WebP transparan paling cakep) di `src`
   ========================================================= */
type StickerConfig = {
  src: string; // Contoh: 'https://...' atau '/images/kucing.png'
  alt?: string;
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  size?: number; // Lebar px di desktop (di HP otomatis ngecil 68%)
  rotate?: number; // Kemiringan derajat, misal -8 atau 6
  opacity?: number; // 0.1 - 1
  flip?: boolean; // true = balik arah kiri-kanan
  float?: boolean; // true = melayang pelan (enak buat awan/chibi)
  layer?: 'back' | 'front'; // 'back' di belakang tulisan, 'front' di depan/pojok
};

type DoodlePreset = 'cloud-tr' | 'cloud-bl' | 'moon-tr' | 'sparkles-tl' | 'paw-br';

type DiaryPage = {
  id: string;
  layout: 'cover-front' | 'cover-back' | 'preface' | 'entry' | 'outro';
  label: string; // Misal: 'Catatan 01 · Malam'
  jpLabel: string; // Misal: '独り言'
  title: string;
  paragraphs: string[];
  quote?: string; // Kalimat penekanan miring di bawah paragraf (tanpa kotak)
  sign?: string; // Tanda tangan kecil (untuk halaman awal)
  coverArt?: string; // Opsional: link ilustrasi sampul depan
  illustration?: string; // Opsional: link gambar selipan di dalam halaman
  illustrationAlign?: 'center' | 'right';
  pageNumber?: string;
  doodles?: DoodlePreset[];
  stickers?: StickerConfig[]; // Hiasan kucing, awan, karakter anime favorit
};

type DiarySheet = {
  front: DiaryPage;
  back: DiaryPage;
};

/* =========================================================
   EDIT CURHATAN & TEMPEL LINK STIKER KAMU DI SINI
   - Selama `src` masih '', stiker otomatis tidak ditampilkan
   - Teks langsung duduk di atas kertas bergaris, tanpa kotak/balon
   ========================================================= */
const DIARY_SHEETS: DiarySheet[] = [
  {
    front: {
      id: 'cover-front',
      layout: 'cover-front',
      label: 'VOL. 01',
      jpLabel: '独り言ノート',
      title: 'SEMUA BERAWAL',
      coverArt: '', // Opsional: isi URL gambar anime atau '/images/cover.webp'
      paragraphs: [
        'Bukannya semua orang punya tempat untuk mencurahkan hatinya?.',
      ],
      doodles: ['moon-tr', 'sparkles-tl'],
      stickers: [
        {
          src: '', // Contoh: link awan PNG transparan
          alt: 'Awan',
          top: '68px',
          right: '24px',
          size: 76,
          float: true,
          opacity: 0.92,
          layer: 'front',
        },
        {
          src: '', // Contoh: link chibi karakter anime favorit
          alt: 'Karakter anime',
          bottom: '76px',
          right: '22px',
          size: 92,
          rotate: -4,
          float: true,
          layer: 'front',
        },
      ],
    },
    back: {
      id: 'preface',
      layout: 'preface',
      label: 'Halaman Awal · 2026',
      jpLabel: '序章',
      title: 'Sebelum Mulai Baca',
      paragraphs: [
        'Ada hal-hal yang males banget diceritain ke orang lain. Bukan karena rahasia besar, kadang cuma takut nggak nyambung aja—atau capek harus ngejelasin dari awal.',
        'Makanya buku kecil ini ada. Buat naruh pikiran yang lagi berisik, rasa capek yang jarang kelihatan, sampai hal-hal sepele yang ternyata cukup bikin hari kerasa ringan.',
        'Nggak perlu dibaca buru-buru. Kalau lagi sama-sama bingung atau lagi butuh jeda, geser aja pelan ke kanan.',
      ],

      doodles: ['cloud-tr', 'paw-br'],
      stickers: [
        {
          src: '', // Contoh: link kucing kecil santai
          alt: 'Kucing',
          bottom: '44px',
          right: '20px',
          size: 78,
          rotate: -5,
          layer: 'front',
        },
      ],
      pageNumber: '01',
    },
  },
  {
    front: {
      id: 'entry-1',
      layout: 'entry',
      label: 'Catatan 01 · Tenang',
      jpLabel: '疲れた夜',
      title: 'Capek yang Nggak Kelihatan',
      paragraphs: [
        'Lucunya, capek paling berat itu sering bukan karena kerjaan fisik. Tapi karena kepala yang nggak mau berhenti mikir bahkan pas badan udah rebahan.',
        'Dari luar kelihatan biasa aja—tetap jalan, tetap ketawa, tetap ngelarin tanggung jawab. Padahal di dalam cuma pengin diem sebentar tanpa ditanya macem-macem.',
        'Sekarang mulai belajar pelan: nggak apa-apa kalau sesekali nggak baik-baik aja. Nggak harus selalu kelihatan kuat setiap hari.',
      ],
      quote: '“Kadang yang dibutuhin cuma malam yang sepi dan izin buat istirahat.”',
      doodles: ['moon-tr', 'cloud-bl'],
      stickers: [
        {
          src: '', // Contoh: link awan malam / bintang
          alt: 'Awan malam',
          top: '34px',
          right: '20px',
          size: 72,
          float: true,
          opacity: 0.85,
          layer: 'back',
        },
      ],
      pageNumber: '02',
    },
    back: {
      id: 'entry-2',
      layout: 'entry',
      label: 'Catatan 02 · Larut Malam',
      jpLabel: '午前二時',
      title: 'Isi Kepala Jam Dua Pagi',
      paragraphs: [
        'Entah kenapa malam selalu bikin semua hal terasa lebih gede dari aslinya. Pertanyaan yang siang tadi nggak kepikiran, pas jam dua pagi malah muter terus.',
        'Soal masa depan bakal gimana, langkah sekarang udah bener apa belum, atau kenapa waktu tiba-tiba kerasa cepet banget jalan.',
        'Ujung-ujungnya selalu sadar satu hal: masalah jarang selesai di jam segini. Yang paling masuk akal biasanya ya tidur dulu, besok dipikirin lagi pakai kepala dingin.',
      ],
      quote: '“Jangan ambil kesimpulan tentang hidup pas lagi ngantuk.”',
      doodles: ['sparkles-tl', 'paw-br'],
      stickers: [
        {
          src: '', // Contoh: link kucing tidur
          alt: 'Kucing tidur',
          bottom: '42px',
          right: '18px',
          size: 86,
          rotate: 4,
          layer: 'front',
        },
      ],
      pageNumber: '03',
    },
  },
  {
    front: {
      id: 'entry-3',
      layout: 'entry',
      label: 'Catatan 03 · Kendali Diri',
      jpLabel: '静かな心',
      title: 'Nggak Semua Harus Direspons',
      paragraphs: [
        'Dulu gampang banget kebawa emosi sama hal kecil—komentar orang, rencana yang meleset, atau ekspektasi yang nggak kesampaian.',
        'Lama-lama capek sendiri. Energi yang seharusnya bisa dipakai buat hal penting malah habis di hal-hal yang besok juga udah lupa.',
        'Ternyata tenang itu bukan berarti nggak peduli. Cuma mulai sadar aja mana yang emang perlu diurus, dan mana yang mending dibiarin lewat.',
      ],
      quote: '“Yang nggak kita tanggepin, sering nggak punya kuasa buat ngerusak hari.”',
      doodles: ['cloud-tr'],
      stickers: [
        {
          src: '', // Contoh: link chibi Frieren / karakter tenang
          alt: 'Karakter tenang',
          bottom: '42px',
          right: '18px',
          size: 88,
          float: true,
          layer: 'front',
        },
      ],
      pageNumber: '04',
    },
    back: {
      id: 'entry-4',
      layout: 'entry',
      label: 'Catatan 04 · Sederhana',
      jpLabel: '小さな幸せ',
      title: 'Hal Kecil yang Bikin Bertahan',
      paragraphs: [
        'Nggak harus nunggu pencapaian gede buat ngerasa lega. Kadang sore yang nggak terlalu panas, lagu yang pas di telinga, atau secangkir minuman hangat udah cukup banget.',
        'Duduk sebentar sambil nonton anime kesukaan atau ngulik sesuatu tanpa kejaran waktu—hal-hal kayak gitu yang diem-diem bikin kepala balik waras.',
        'Sederhana banget, tapi justru itu yang paling sering dilupain pas lagi sibuk.',
      ],
      illustration: '', // Opsional: isi link foto / gambar langit atau anime favorit
      illustrationAlign: 'right',
      doodles: ['sparkles-tl', 'cloud-bl'],
      stickers: [
        {
          src: '', // Contoh: link awan kecil
          alt: 'Awan',
          top: '36px',
          right: '24px',
          size: 68,
          float: true,
          opacity: 0.9,
          layer: 'back',
        },
        {
          src: '', // Contoh: link kucing lucu
          alt: 'Kucing kecil',
          bottom: '42px',
          left: '18px',
          size: 74,
          rotate: -6,
          layer: 'front',
        },
      ],
      pageNumber: '05',
    },
  },
  {
    front: {
      id: 'entry-5',
      layout: 'entry',
      label: 'Catatan 05 · Jalan Pelan',
      jpLabel: '焦らないで',
      title: 'Nggak Ada Lomba Cepat-Cepatan',
      paragraphs: [
        'Kadang pas buka sosmed, rasanya kayak semua orang udah jauh banget di depan. Jadi ikut panik, ikut ngerasa kurang, padahal hidup bukan lintasan lari bareng.',
        'Tiap orang punya mulainya sendiri, beban sendiri, dan waktu sendiri-sendiri. Kalau langkahku hari ini kelihatan pelan, selama masih maju ya nggak masalah.',
        'Yang penting besok masih mau nyoba lagi. Pelan nggak berarti gagal.',
      ],
      quote: '“Bandingin diri sama versi kemarin jauh lebih waras daripada sama layar orang lain.”',
      doodles: ['cloud-tr', 'paw-br'],
      stickers: [
        {
          src: '', // Contoh: link karakter jalan / awan
          alt: 'Karakter chibi',
          bottom: '44px',
          right: '20px',
          size: 84,
          rotate: 5,
          float: true,
          layer: 'front',
        },
      ],
      pageNumber: '06',
    },
    back: {
      id: 'entry-6',
      layout: 'entry',
      label: 'Catatan 06 · Catatan Kecil',
      jpLabel: '未来の自分へ',
      title: 'Buat Diri Sendiri Nanti',
      paragraphs: [
        'Kalau suatu hari kamu baca halaman ini lagi, semoga hal-hal yang sekarang bikin pusing udah ketemu jalan keluarnya. Atau minimal, udah nggak seseram sekarang.',
        'Makasih udah bertahan sejauh ini tanpa terlalu banyak drama. Meski sering ragu, ternyata masih terus jalan juga.',
        'Jangan lupa tidur cukup, jangan terlalu keras sama diri sendiri, dan kalau capek—balik lagi ke sini buat nulis.',
      ],
      quote: '“Nggak harus semuanya terjawab hari ini.”',
      doodles: ['moon-tr', 'sparkles-tl'],
      stickers: [
        {
          src: '', // Contoh: link awan / karakter anime favorit
          alt: 'Stiker karakter',
          bottom: '44px',
          left: '20px',
          size: 82,
          rotate: -4,
          layer: 'front',
        },
      ],
      pageNumber: '07',
    },
  },
  {
    front: {
      id: 'outro',
      layout: 'outro',
      label: 'Halaman Terakhir (Sementara)',
      jpLabel: 'つづく',
      title: 'Belum Selesai Ditulis',
      paragraphs: [
        'Buku ini sengaja dibiarkan belum tamat. Nanti kalau kepala lagi penuh lagi, tinggal tambahin catatan baru di halaman berikutnya.',
        'Makasih sudah mampir dan ikut baca sampai akhir.',
      ],
      doodles: ['cloud-tr', 'sparkles-tl', 'paw-br'],
      stickers: [
        {
          src: '', // Contoh: link karakter anime melambai
          alt: 'Karakter melambai',
          bottom: '46px',
          right: '20px',
          size: 92,
          rotate: -5,
          float: true,
          layer: 'front',
        },
        {
          src: '', // Contoh: link kucing kecil
          alt: 'Kucing',
          top: '60px',
          left: '20px',
          size: 70,
          rotate: 8,
          layer: 'front',
        },
      ],
      pageNumber: '08',
    },
    back: {
      id: 'cover-back',
      layout: 'cover-back',
      label: 'VOL. 01',
      jpLabel: '独り言ノート',
      title: 'SEMUA BERAWAL',
      paragraphs: [
        'Bukannya semua orang punya tempat untuk mencurahkan hatinya?.',
      ],
      doodles: ['cloud-tr'],
      stickers: [
        {
          src: '', // Contoh: link awan penutup
          alt: 'Awan',
          top: '84px',
          left: '24px',
          size: 78,
          float: true,
          opacity: 0.85,
          layer: 'front',
        },
      ],
    },
  },
];

const ALL_PAGES: DiaryPage[] = DIARY_SHEETS.flatMap((s) => [s.front, s.back]);
const TOTAL_SHEETS = DIARY_SHEETS.length;
const TOTAL_PAGES = ALL_PAGES.length;
const DESKTOP_STEP_PX = 430;

function ArrowRightIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5M11 19l-7-7 7-7" />
    </svg>
  );
}

/* Ornamen garis tipis bawaan (awan, bulan sabit, kilau, tapak kucing) */
function PageDoodle({ preset }: { preset: DoodlePreset }) {
  if (preset === 'cloud-tr' || preset === 'cloud-bl') {
    return (
      <svg
        className={`lb-doodle lb-doodle--${preset}`}
        viewBox="0 0 80 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 36h44a12 12 0 0 0 2-23.8A16 16 0 0 0 33 10a13 13 0 0 0-24 6A10 10 0 0 0 18 36z" />
      </svg>
    );
  }

  if (preset === 'moon-tr') {
    return (
      <svg
        className="lb-doodle lb-doodle--moon-tr"
        viewBox="0 0 44 44"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M27 6a16 16 0 1 0 11 27.2A12.5 12.5 0 0 1 27 6z" />
      </svg>
    );
  }

  if (preset === 'sparkles-tl') {
    return (
      <svg
        className="lb-doodle lb-doodle--sparkles-tl"
        viewBox="0 0 40 40"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 2l2.5 9.5L28 14l-9.5 2.5L16 26l-2.5-9.5L4 14l9.5-2.5z" />
        <path d="M31 24l1.4 4.6L37 30l-4.6 1.4L31 36l-1.4-4.6L25 30l4.6-1.4z" />
      </svg>
    );
  }

  return (
    <svg
      className="lb-doodle lb-doodle--paw-br"
      viewBox="0 0 48 48"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="14" cy="18" r="4.2" />
      <circle cx="24" cy="12" r="4.2" />
      <circle cx="34" cy="18" r="4.2" />
      <circle cx="38" cy="27" r="3.8" />
      <path d="M24 22c-6.5 0-12 5-12 10.5 0 4.2 3.4 6.5 7 6.5 2.2 0 3.6-1 5-1s2.8 1 5 1c3.6 0 7-2.3 7-6.5C36 27 30.5 22 24 22z" />
    </svg>
  );
}

/* Renderer Stiker Dekoratif (hanya tampil kalau `src` diisi) */
function StickersLayer({
  stickers,
  layer,
}: {
  stickers?: StickerConfig[];
  layer: 'back' | 'front';
}) {
  const active = (stickers ?? []).filter(
    (s) => s.src.trim().length > 0 && (s.layer ?? 'front') === layer
  );
  if (active.length === 0) return null;

  return (
    <div
      className={`lb-stickers-layer${layer === 'front' ? ' lb-stickers-layer--front' : ''}`}
      aria-hidden="true"
    >
      {active.map((st, idx) => {
        const style = {
          top: st.top,
          right: st.right,
          bottom: st.bottom,
          left: st.left,
          '--st-size': `${st.size ?? 76}px`,
          '--st-rotate': `${st.rotate ?? 0}deg`,
          '--st-flip': st.flip ? -1 : 1,
          '--st-opacity': st.opacity ?? 1,
        } as CSSProperties;

        return (
          <img
            key={`${st.src}-${idx}`}
            src={st.src}
            alt={st.alt || ''}
            className={`lb-sticker${st.float ? ' lb-sticker--float' : ''}`}
            style={style}
            draggable={false}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        );
      })}
    </div>
  );
}

function OptionalImage({
  src,
  alt,
  className,
}: {
  src?: string;
  alt?: string;
  className: string;
}) {
  const [failed, setFailed] = useState(false);
  const cleanSrc = src?.trim();
  if (!cleanSrc || failed) return null;

  return (
    <img
      src={cleanSrc}
      alt={alt || ''}
      className={className}
      draggable={false}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function renderDiaryPage(page: DiaryPage, isMobileCard = false) {
  if (page.layout === 'cover-front') {
    const hasCoverArt = Boolean(page.coverArt?.trim());
    return (
      <>
        {page.doodles?.map((preset) => (
          <PageDoodle key={preset} preset={preset} />
        ))}
        <StickersLayer stickers={page.stickers} layer="back" />

        <div className="lb-cover-top">
          <span className="lb-cover-vol">{page.label}</span>
          <span>2026</span>
        </div>

        <div className="lb-cover-center">
          <div className="lb-cover-title-row">
            <div>
              <span className="lb-cover-kicker">Catatan</span>
              <h2 className="lb-cover-title">{page.title}</h2>
            </div>
            <span className="lb-cover-jp-vert">{page.jpLabel}</span>
          </div>

          {hasCoverArt && (
            <div className="lb-cover-art-wrap">
              <OptionalImage
                src={page.coverArt}
                alt="Sampul Tempat Curhat"
                className="lb-cover-art-img"
              />
            </div>
          )}

          <div className="lb-cover-rule" />
          {page.paragraphs.map((text, idx) => (
            <p key={idx} className="lb-cover-subtitle">
              {text}
            </p>
          ))}
        </div>

        <div className="lb-cover-bottom">
          
          <span className="lb-cover-cue">
            {isMobileCard ? 'Geser kanan' : 'Scroll kanan'}
            <span className="lb-hint-arrow">
              <ArrowRightIcon />
            </span>
          </span>
        </div>

        <StickersLayer stickers={page.stickers} layer="front" />
      </>
    );
  }

  if (page.layout === 'cover-back') {
    return (
      <>
        {page.doodles?.map((preset) => (
          <PageDoodle key={preset} preset={preset} />
        ))}
        <StickersLayer stickers={page.stickers} layer="back" />

        <div className="lb-cover-top">
          <span>2026</span>
          <span className="lb-cover-vol">{page.label}</span>
        </div>

        <div className="lb-back-body">
          <span className="lb-back-jp">{page.jpLabel}</span>
          <h2 className="lb-back-title">{page.title}</h2>
          {page.paragraphs.map((text, idx) => (
            <p key={idx} className="lb-back-desc">
              {text}
            </p>
          ))}
        </div>

        <div className="lb-back-footer">
          <span>mhmdilham.my.id</span>
          <div className="lb-back-mark">
            <strong>つづく</strong>
            <span>Vol. 01</span>
          </div>
        </div>

        <StickersLayer stickers={page.stickers} layer="front" />
      </>
    );
  }

  return (
    <>
      {page.doodles?.map((preset) => (
        <PageDoodle key={preset} preset={preset} />
      ))}
      <StickersLayer stickers={page.stickers} layer="back" />

      <div className="lb-entry">
        <div className="lb-entry-meta">
          <span className="lb-entry-label">{page.label}</span>
          <span className="lb-entry-jp">{page.jpLabel}</span>
        </div>

        {page.layout === 'preface' && (
          <div className="lb-preface-wrap">
            <h3 className="lb-entry-title">{page.title}</h3>
            {page.paragraphs.map((text, idx) => (
              <p key={idx} className="lb-entry-p">
                {text}
              </p>
            ))}
            {page.sign && <p className="lb-preface-sign">{page.sign}</p>}
          </div>
        )}

        {page.layout === 'entry' && (
          <>
            <h3 className="lb-entry-title">{page.title}</h3>
            <div className="lb-entry-body">
              {page.paragraphs.map((text, idx) => (
                <p key={idx} className="lb-entry-p">
                  {text}
                </p>
              ))}

              {page.illustration?.trim() && (
                <div
                  className={`lb-entry-img-wrap${
                    page.illustrationAlign === 'right'
                      ? ' lb-entry-img-wrap--right'
                      : ''
                  }`}
                >
                  <OptionalImage
                    src={page.illustration}
                    alt={page.title}
                    className="lb-entry-img"
                  />
                </div>
              )}

              {page.quote && <p className="lb-entry-quote">{page.quote}</p>}
            </div>
          </>
        )}

        {page.layout === 'outro' && (
          <div className="lb-outro-wrap">
            <p className="lb-outro-jp">{page.jpLabel}</p>
            <h3 className="lb-outro-title">{page.title}</h3>
            {page.paragraphs.map((text, idx) => (
              <p key={idx} className="lb-outro-text">
                {text}
              </p>
            ))}
            
          </div>
        )}

        <div className="lb-entry-foot">
          <span>PAGE</span>
          <span className="lb-entry-num">{page.pageNumber}</span>
        </div>
      </div>

      <StickersLayer stickers={page.stickers} layer="front" />
    </>
  );
}

export default function LifeStoryBook() {
  const [desktopProgress, setDesktopProgress] = useState(0);
  const [mobileProgress, setMobileProgress] = useState(0);

  const desktopScrollRef = useRef<HTMLDivElement | null>(null);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);
  const desktopRafRef = useRef<number | null>(null);
  const mobileRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (desktopRafRef.current !== null) {
        window.cancelAnimationFrame(desktopRafRef.current);
      }
      if (mobileRafRef.current !== null) {
        window.cancelAnimationFrame(mobileRafRef.current);
      }
    };
  }, []);

  // Scroll wheel vertikal diubah jadi scroll horizontal saat kursor di atas buku
  useEffect(() => {
    const el = desktopScrollRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;

      const goingForward = e.deltaY > 0;
      const canGoRight = el.scrollLeft < maxScroll - 1;
      const canGoLeft = el.scrollLeft > 1;

      if ((goingForward && canGoRight) || (!goingForward && canGoLeft)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY * 1.1;
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Navigasi tombol panah keyboard
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
        return;
      }
      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      const el = isMobile ? mobileScrollRef.current : desktopScrollRef.current;
      if (!el) return;
      const step = isMobile ? el.clientWidth : DESKTOP_STEP_PX;

      if (e.key === 'ArrowRight') {
        el.scrollBy({ left: step, behavior: 'smooth' });
      } else if (e.key === 'ArrowLeft') {
        el.scrollBy({ left: -step, behavior: 'smooth' });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const onDesktopScroll = () => {
    if (desktopRafRef.current !== null) return;
    desktopRafRef.current = window.requestAnimationFrame(() => {
      desktopRafRef.current = null;
      const el = desktopScrollRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      const next =
        maxScroll > 0 ? (el.scrollLeft / maxScroll) * TOTAL_SHEETS : 0;
      setDesktopProgress(Math.max(0, Math.min(TOTAL_SHEETS, next)));
    });
  };

  const onMobileScroll = () => {
    if (mobileRafRef.current !== null) return;
    mobileRafRef.current = window.requestAnimationFrame(() => {
      mobileRafRef.current = null;
      const el = mobileScrollRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      const next =
        maxScroll > 0 ? (el.scrollLeft / maxScroll) * (TOTAL_PAGES - 1) : 0;
      setMobileProgress(Math.max(0, Math.min(TOTAL_PAGES - 1, next)));
    });
  };

  const openShift = Math.max(0, Math.min(1, desktopProgress)) * 25;
  const closeShift =
    Math.max(0, Math.min(1, desktopProgress - (TOTAL_SHEETS - 1))) * 25;
  const bookTranslateX = -25 + openShift + closeShift;
  const spineOpacity = Math.max(
    0,
    Math.min(1, desktopProgress) -
      Math.max(0, desktopProgress - (TOTAL_SHEETS - 1))
  );

  const roundedSpread = Math.round(desktopProgress);
  const isDesktopEnd = roundedSpread >= TOTAL_SHEETS;
  const desktopStatus =
    roundedSpread === 0
      ? 'Sampul Depan'
      : isDesktopEnd
        ? 'Sampul Belakang'
        : `Halaman ${roundedSpread * 2 - 1}–${roundedSpread * 2} dari ${TOTAL_PAGES - 2}`;

  const roundedMobile = Math.round(mobileProgress);
  const isMobileEnd = roundedMobile >= TOTAL_PAGES - 1;
  const mobileStatus =
    roundedMobile === 0
      ? 'Sampul Depan'
      : isMobileEnd
        ? 'Sampul Belakang'
        : `Hal ${roundedMobile} / ${TOTAL_PAGES - 2}`;

  const desktopPct = (desktopProgress / TOTAL_SHEETS) * 100;
  const mobilePct = (mobileProgress / (TOTAL_PAGES - 1)) * 100;

  return (
    <div className="lb-shell">
      <div className="lb-intro-bar">
        <div className="lb-intro-left">
          <span className="lb-vol-chip">VOL. 01</span>
          <p className="lb-intro-text">
            Catatan kecil & isi kepala yang nggak selalu sempat diceritakan.
          </p>
        </div>

        <span className="lb-hint">
          Scroll ke kanan
          <span className="lb-hint-arrow">
            <ArrowRightIcon />
          </span>
        </span>
      </div>

      {/* Desktop View: Spread 2 Halaman 3D */}
      <div className="lb-desktop-wrap">
        <div
          ref={desktopScrollRef}
          className="lb-scroller"
          onScroll={onDesktopScroll}
          aria-label="Buku Tempat Curhat, scroll ke kanan untuk membuka halaman"
        >
          <div
            className="lb-scroller-track"
            style={{ width: `calc(100% + ${TOTAL_SHEETS * DESKTOP_STEP_PX}px)` }}
            aria-hidden="true"
          />

          <div className="lb-sticky-stage">
            <div
              className="lb-book"
              style={{ transform: `translateX(${bookTranslateX}%)` }}
            >
              <div
                className="lb-spine-glow"
                style={{ opacity: spineOpacity }}
                aria-hidden="true"
              />

              {DIARY_SHEETS.map((sheet, idx) => {
                const t = Math.max(0, Math.min(1, desktopProgress - idx));
                const angle = -180 * t;
                const shadeOpacity = Math.sin(t * Math.PI) * 0.22;

                let zIndex: number;
                if (t > 0 && t < 1) {
                  zIndex = TOTAL_SHEETS + 10;
                } else if (t >= 1) {
                  zIndex = idx + 1;
                } else {
                  zIndex = TOTAL_SHEETS - idx;
                }

                const isFrontCover = sheet.front.layout === 'cover-front';
                const isBackCover = sheet.back.layout === 'cover-back';

                return (
                  <div
                    key={sheet.front.id}
                    className="lb-sheet"
                    style={{
                      zIndex,
                      transform: `rotateY(${angle}deg)`,
                    }}
                  >
                    <div
                      className={`lb-face lb-face--front ${
                        isFrontCover ? 'lb-cover' : 'lb-paper'
                      }`}
                      style={{ pointerEvents: t < 0.5 ? 'auto' : 'none' }}
                    >
                      {renderDiaryPage(sheet.front)}
                      <div
                        className="lb-face-shade"
                        style={{ opacity: shadeOpacity }}
                        aria-hidden="true"
                      />
                    </div>

                    <div
                      className={`lb-face lb-face--back ${
                        isBackCover ? 'lb-cover lb-cover--back' : 'lb-paper'
                      }`}
                      style={{ pointerEvents: t >= 0.5 ? 'auto' : 'none' }}
                    >
                      {renderDiaryPage(sheet.back)}
                      <div
                        className="lb-face-shade"
                        style={{ opacity: shadeOpacity }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lb-scroll-meta">
          <span className="lb-status-text">{desktopStatus}</span>

          <div className="lb-progress-track" aria-hidden="true">
            <div
              className="lb-progress-fill"
              style={{ width: `${desktopPct}%` }}
            />
          </div>

          <span className="lb-scroll-cue">
            {isDesktopEnd ? (
              <>
                <span className="lb-hint-arrow lb-hint-arrow--back">
                  <ArrowLeftIcon />
                </span>
                Scroll ke kiri untuk kembali
              </>
            ) : (
              <>
                Scroll ke kanan
                <span className="lb-hint-arrow">
                  <ArrowRightIcon />
                </span>
              </>
            )}
          </span>
        </div>
      </div>

      {/* Mobile View: 1 Halaman Swipe / Scroll ke Kanan */}
      <div className="lb-mobile-wrap">
        <div
          ref={mobileScrollRef}
          className="lb-scroller lb-scroller--mobile"
          onScroll={onMobileScroll}
          aria-label="Buku Tempat Curhat, geser ke kanan untuk membuka halaman"
        >
          <div
            className="lb-scroller-track"
            style={{ width: `${TOTAL_PAGES * 100}%` }}
            aria-hidden="true"
          >
            {ALL_PAGES.map((page, idx) => (
              <span
                key={page.id}
                className="lb-snap-mark"
                style={{ left: `${(idx * 100) / TOTAL_PAGES}%` }}
              />
            ))}
          </div>

          <div className="lb-sticky-stage lb-sticky-stage--mobile">
            <div className="lb-mobile-stage">
              {ALL_PAGES.map((page, idx) => {
                const t = Math.max(0, Math.min(1, mobileProgress - idx));
                const behind = Math.max(0, Math.min(1, idx - mobileProgress));
                const angle = -118 * t;
                const scale = 1 - behind * 0.025;
                const tx = behind * 5;
                const opacity =
                  t < 0.72 ? 1 : Math.max(0, 1 - (t - 0.72) / 0.28);
                const zIndex = t >= 1 ? idx + 1 : TOTAL_PAGES - idx + 10;
                const isCover =
                  page.layout === 'cover-front' || page.layout === 'cover-back';

                return (
                  <article
                    key={page.id}
                    className={`lb-m-card ${
                      isCover
                        ? `lb-cover${page.layout === 'cover-back' ? ' lb-cover--back' : ''}`
                        : 'lb-paper'
                    }`}
                    style={{
                      zIndex,
                      opacity,
                      pointerEvents: t < 0.5 && behind < 0.5 ? 'auto' : 'none',
                      transform:
                        t > 0
                          ? `rotateY(${angle}deg)`
                          : `scale(${scale}) translateX(${tx}px)`,
                    }}
                  >
                    {renderDiaryPage(page, true)}
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lb-scroll-meta">
          <span className="lb-status-text">{mobileStatus}</span>

          <div className="lb-progress-track" aria-hidden="true">
            <div
              className="lb-progress-fill"
              style={{ width: `${mobilePct}%` }}
            />
          </div>

          <span className="lb-scroll-cue">
            {isMobileEnd ? (
              <>
                <span className="lb-hint-arrow lb-hint-arrow--back">
                  <ArrowLeftIcon />
                </span>
                Geser ke kiri untuk kembali
              </>
            ) : (
              <>
                Geser ke kanan
                <span className="lb-hint-arrow">
                  <ArrowRightIcon />
                </span>
              </>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
