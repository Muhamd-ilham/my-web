import type { Metadata } from 'next';
import Link from 'next/link';
import { buildQueryHref, fetchPostsList } from '@/lib/portal-api';
import '@/styles/subpages.css';

export const metadata: Metadata = {
  title: 'CERITA aja sih | mhmdilham.my.id',
  description:
    'Kumpulan cerita, catatan perjalanan, dan opini santai dari Muhammad Ilham.',
};

/* Ubah jika slug kategori cerita di backend Laravel kamu berbeda (misal 'goods') */
const STORY_CATEGORY_SLUG = 'cerita';

type PageProps = {
  searchParams: Promise<{ page?: string; tag?: string }>;
};

export default async function StoryPage({ searchParams }: PageProps) {
  const resolved = await searchParams;
  const page = Math.max(1, Number(resolved.page) || 1);
  const tag = (resolved.tag || '').trim();

  const { items, currentPage, lastPage, total } = await fetchPostsList({
    page,
    category: STORY_CATEGORY_SLUG,
    tag,
    perPage: 9,
  });

  const featured = currentPage === 1 && items.length > 0 ? items[0] : null;
  const gridItems = featured ? items.slice(1) : items;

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
                  src="/images/CERITA.webp"
                  alt="CERITA aja sih"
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
                  <Link className="sp-breadcrumb-link" href="/story">
                    Cerita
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
                Ruang buat numpahin cerita santai, pengalaman kuliah, kerja,
                sampai hal-hal random yang sayang kalau cuma lewat di kepala.
              </p>

              <div className="sp-divider" />

              {tag && (
                <div className="sp-toolbar">
                  <div className="sp-filter-row">
                    <span className="sp-active-tag">
                      #{tag}
                      <Link
                        href="/story"
                        className="sp-active-tag-clear"
                        aria-label="Hapus filter tag"
                      >
                        x
                      </Link>
                    </span>
                    <p className="sp-result-count">{total} cerita ditemukan</p>
                  </div>
                </div>
              )}

              {items.length === 0 ? (
                <div className="sp-empty">
                  <h2 className="sp-empty-title">Belum ada cerita di sini</h2>
                  <p className="sp-empty-desc">
                    Nanti kalau ada cerita baru yang masuk kategori{' '}
                    <strong>{STORY_CATEGORY_SLUG}</strong>, otomatis muncul di
                    halaman ini.
                  </p>
                  <Link href="/news" className="sp-empty-link">
                    Lihat Post Terbaru
                  </Link>
                </div>
              ) : (
                <>
                  {featured && (
                    <Link
                      href={`/posts/${featured.slug}`}
                      className="sp-story-featured"
                    >
                      <div className="sp-story-featured-thumb">
                        {featured.isPickup && (
                          <img
                            src="/images/PINNED.webp"
                            alt="Pinned"
                            className="sp-pinned-sticker"
                          />
                        )}
                        <img
                          src={featured.thumbnail}
                          alt={featured.title}
                          className="sp-post-thumb-img"
                        />
                      </div>

                      <div className="sp-story-featured-body">
                        <div className="sp-badge-group" style={{ marginBottom: 10 }}>
                          {featured.isNew && (
                            <span className="sp-badge-new">BARU</span>
                          )}
                          <span className="sp-badge-cat">
                            {featured.category}
                          </span>
                        </div>

                        <div className="sp-post-title-row">
                          <h2 className="sp-post-title">{featured.title}</h2>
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

                        {featured.excerpt && (
                          <p className="sp-post-excerpt">{featured.excerpt}</p>
                        )}

                        {featured.date && (
                          <p className="sp-post-date">{featured.date}</p>
                        )}
                      </div>
                    </Link>
                  )}

                  {gridItems.length > 0 && (
                    <div className="sp-story-grid">
                      {gridItems.map((story) => (
                        <Link
                          key={story.id}
                          href={`/posts/${story.slug}`}
                          className="sp-story-card"
                        >
                          <div className="sp-story-thumb">
                            {story.isPickup && (
                              <img
                                src="/images/PINNED.webp"
                                alt="Pinned"
                                className="sp-pinned-sticker"
                              />
                            )}
                            <img
                              src={story.thumbnail}
                              alt={story.title}
                              className="sp-post-thumb-img"
                              loading="lazy"
                            />
                          </div>

                          <div className="sp-story-body">
                            <div className="sp-post-title-row">
                              <h2 className="sp-post-title">{story.title}</h2>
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

                            {story.excerpt && (
                              <p className="sp-post-excerpt">{story.excerpt}</p>
                            )}

                            <div className="sp-post-meta">
                              <div className="sp-badge-group">
                                {story.isNew && (
                                  <span className="sp-badge-new">BARU</span>
                                )}
                                <span className="sp-badge-cat">
                                  {story.category}
                                </span>
                              </div>
                              {story.date && (
                                <p className="sp-post-date">{story.date}</p>
                              )}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}

                  {lastPage > 1 && (
                    <nav className="sp-pagination" aria-label="Halaman cerita">
                      <Link
                        href={buildQueryHref('/story', {
                          tag,
                          page: currentPage - 1,
                        })}
                        className={`sp-page-btn${currentPage <= 1 ? ' sp-page-btn--disabled' : ''}`}
                      >
                        Prev
                      </Link>
                      {Array.from({ length: lastPage }, (_, i) => i + 1).map(
                        (num) => (
                          <Link
                            key={num}
                            href={buildQueryHref('/story', { tag, page: num })}
                            className={`sp-page-btn${num === currentPage ? ' sp-page-btn--active' : ''}`}
                          >
                            {num}
                          </Link>
                        )
                      )}
                      <Link
                        href={buildQueryHref('/story', {
                          tag,
                          page: currentPage + 1,
                        })}
                        className={`sp-page-btn${currentPage >= lastPage ? ' sp-page-btn--disabled' : ''}`}
                      >
                        Next
                      </Link>
                    </nav>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="sp-bottom-spacer" />
    </main>
  );
}
