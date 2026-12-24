import type { Metadata } from 'next';
import Link from 'next/link';
import { buildQueryHref, fetchPostsList } from '@/lib/portal-api';
import '@/styles/subpages.css';

export const metadata: Metadata = {
  title: 'POST terbaru | mhmdilham.my.id',
  description:
    'Catatan ngoding, tutorial, update proyek, dan tulisan terbaru dari Muhammad Ilham.',
};

type PageProps = {
  searchParams: Promise<{
    page?: string;
    category?: string;
    tag?: string;
    q?: string;
  }>;
};

export default async function NewsPage({ searchParams }: PageProps) {
  const resolved = await searchParams;
  const page = Math.max(1, Number(resolved.page) || 1);
  const category = (resolved.category || '').trim();
  const tag = (resolved.tag || '').trim();
  const q = (resolved.q || '').trim();

  const { items, currentPage, lastPage, total, categories } =
    await fetchPostsList({
      page,
      category,
      tag,
      search: q,
      perPage: 9,
    });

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
                  src="/images/POST.webp"
                  alt="POST terbaru"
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
                  <Link className="sp-breadcrumb-link" href="/news">
                    Post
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
                Semua tulisan, dokumentasi ngoding, dan update terbaru yang
                diunggah di mhmdilham.my.id.
              </p>

              <div className="sp-divider" />

              <div className="sp-toolbar">
                <form className="sp-search-form" method="GET" action="/news">
                  {category && (
                    <input type="hidden" name="category" value={category} />
                  )}
                  {tag && <input type="hidden" name="tag" value={tag} />}
                  <input
                    type="text"
                    name="q"
                    defaultValue={q}
                    placeholder="Cari judul atau topik..."
                    className="sp-search-input"
                    aria-label="Cari artikel"
                  />
                  <button type="submit" className="sp-search-btn">
                    CARI
                  </button>
                </form>

                <div className="sp-filter-row">
                  <Link
                    href={buildQueryHref('/news', { q })}
                    className={`sp-chip${!category && !tag ? ' sp-chip--active' : ''}`}
                  >
                    Semua
                  </Link>

                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={buildQueryHref('/news', {
                        category: cat.slug,
                        q,
                      })}
                      className={`sp-chip${category === cat.slug ? ' sp-chip--active' : ''}`}
                    >
                      {cat.name}
                    </Link>
                  ))}

                  {tag && (
                    <span className="sp-active-tag">
                      #{tag}
                      <Link
                        href={buildQueryHref('/news', { category, q })}
                        className="sp-active-tag-clear"
                        aria-label="Hapus filter tag"
                      >
                        x
                      </Link>
                    </span>
                  )}

                  <p className="sp-result-count">{total} post</p>
                </div>
              </div>

              {items.length === 0 ? (
                <div className="sp-empty">
                  <h2 className="sp-empty-title">Postingan tidak ditemukan</h2>
                  <p className="sp-empty-desc">
                    Coba kata kunci lain atau hapus filter aktif untuk melihat
                    semua tulisan.
                  </p>
                  <Link href="/news" className="sp-empty-link">
                    Reset Filter
                  </Link>
                </div>
              ) : (
                <>
                  <div className="sp-post-grid">
                    {items.map((post) => (
                      <Link
                        key={post.id}
                        href={`/posts/${post.slug}`}
                        className="sp-post-card"
                      >
                        <div className="sp-post-thumb">
                          {post.isPickup && (
                            <img
                              src="/images/PINNED.webp"
                              alt="Pinned"
                              className="sp-pinned-sticker"
                            />
                          )}
                          <img
                            src={post.thumbnail}
                            alt={post.title}
                            className="sp-post-thumb-img"
                            loading="lazy"
                          />
                        </div>

                        <div className="sp-post-body">
                          <div className="sp-post-title-row">
                            <h2 className="sp-post-title">{post.title}</h2>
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

                          {post.excerpt && (
                            <p className="sp-post-excerpt">{post.excerpt}</p>
                          )}

                          <div className="sp-post-meta">
                            <div className="sp-badge-group">
                              {post.isNew && (
                                <span className="sp-badge-new">BARU</span>
                              )}
                              <span className="sp-badge-cat">
                                {post.category}
                              </span>
                            </div>
                            {post.date && (
                              <p className="sp-post-date">{post.date}</p>
                            )}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  {lastPage > 1 && (
                    <nav className="sp-pagination" aria-label="Halaman post">
                      <Link
                        href={buildQueryHref('/news', {
                          category,
                          tag,
                          q,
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
                            href={buildQueryHref('/news', {
                              category,
                              tag,
                              q,
                              page: num,
                            })}
                            className={`sp-page-btn${num === currentPage ? ' sp-page-btn--active' : ''}`}
                          >
                            {num}
                          </Link>
                        )
                      )}
                      <Link
                        href={buildQueryHref('/news', {
                          category,
                          tag,
                          q,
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
