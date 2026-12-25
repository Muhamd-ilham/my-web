import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/subpages.css';

export const revalidate = 86400; // cache 24 jam

export const metadata: Metadata = {
  title: 'ANIME Favorit | mhmdilham.my.id',
  description:
    'Deretan anime favorit pilihan.',
};

type AniListMedia = {
  id: number;
  title: {
    romaji: string;
    english: string | null;
  };
  coverImage: {
    large: string;
    extraLarge: string | null;
  };
  averageScore: number | null;
  episodes: number | null;
  seasonYear: number | null;
  status: string | null;
  format: string | null;
  genres: string[];
  siteUrl: string;
};

/* Daftar anime sesuai pilihan (pakai ID resmi AniList biar akurat & cepat) */
const FAVORITE_ANIME_IDS = [
  154587, // Sousou no Frieren
  16498, // Attack on Titan
  20, // Naruto
  98659, // Classroom of the Elite
  177709, // Sakamoto Days
  1535, // Death Note
  108465, // Mushoku Tensei: Jobless Reincarnation
];

const ANILIST_QUERY = `
  query ($ids: [Int]) {
    Page(page: 1, perPage: 20) {
      media(id_in: $ids, type: ANIME) {
        id
        title {
          romaji
          english
        }
        coverImage {
          large
          extraLarge
        }
        averageScore
        episodes
        seasonYear
        status
        format
        genres
        siteUrl
      }
    }
  }
`;

function formatStatus(status: string | null): string {
  switch (status) {
    case 'RELEASING':
      return 'Ongoing';
    case 'FINISHED':
      return 'Tamat';
    case 'NOT_YET_RELEASED':
      return 'Segera Tayang';
    case 'CANCELLED':
      return 'Dibatalkan';
    default:
      return status || 'Anime';
  }
}

async function fetchFavoriteAnime(): Promise<AniListMedia[]> {
  try {
    const res = await fetch('https://graphql.anilist.co', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        query: ANILIST_QUERY,
        variables: { ids: FAVORITE_ANIME_IDS },
      }),
      next: { revalidate: 86400 },
    });

    if (!res.ok) return [];

    const json = (await res.json()) as {
      data?: { Page?: { media?: AniListMedia[] } };
    };

    const list = json?.data?.Page?.media ?? [];
    const orderMap = new Map(FAVORITE_ANIME_IDS.map((id, i) => [id, i]));

    return [...list].sort(
      (a, b) => (orderMap.get(a.id) ?? 99) - (orderMap.get(b.id) ?? 99)
    );
  } catch (err) {
    console.error('[AnimePage] Gagal fetch AniList:', err);
    return [];
  }
}

export default async function AnimePage() {
  const animeList = await fetchFavoriteAnime();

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
      src="/images/ANIME.webp"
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
                  <Link className="sp-breadcrumb-link" href="/anime">
                    Anime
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
                Berikut adalah daftar anime favorit gue!.
              </p>

              <div className="sp-divider" />

              {animeList.length === 0 ? (
                <div className="sp-empty">
                  <h2 className="sp-empty-title">
                    Gagal memuat data dari AniList
                  </h2>
                  <p className="sp-empty-desc">
                    Coba refresh beberapa saat lagi. Koneksi ke API AniList
                    sedang sibuk.
                  </p>
                  <Link href="/" className="sp-empty-link">
                    Kembali ke Beranda
                  </Link>
                </div>
              ) : (
                <div className="sp-media-grid">
                  {animeList.map((anime) => {
                    const displayTitle =
                      anime.title.english || anime.title.romaji;
                    const poster =
                      anime.coverImage.extraLarge || anime.coverImage.large;

                    return (
                      <a
                        key={anime.id}
                        href={anime.siteUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="sp-media-card"
                      >
                        <div className="sp-media-poster">
                          <img
                            src={poster}
                            alt={displayTitle}
                            className="sp-media-poster-img"
                            loading="lazy"
                          />
                          {anime.averageScore && (
                            <span className="sp-media-score">
                              {anime.averageScore}%
                            </span>
                          )}
                          <span className="sp-media-status">
                            {formatStatus(anime.status)}
                          </span>
                        </div>

                        <div className="sp-media-body">
                          <h2 className="sp-media-title">{displayTitle}</h2>
                          <p className="sp-media-meta">
                            {[
                              anime.format,
                              anime.seasonYear,
                              anime.episodes ? `${anime.episodes} Eps` : null,
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                          {anime.genres.length > 0 && (
                            <div className="sp-media-genres">
                              {anime.genres.slice(0, 2).map((genre) => (
                                <span key={genre} className="sp-media-genre">
                                  {genre}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="sp-bottom-spacer" />
    </main>
  );
}
