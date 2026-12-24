import Link from 'next/link';
import HeroCarousel from '@/components/HeroCarousel';
import { formatDateId, getHomeData, type PostItem } from '@/lib/api';

export const dynamic = 'force-dynamic';

function ArrowIcon({ className }: { className: string }) {
  return (
    <svg
      width="26"
      height="7"
      viewBox="0 0 26 7"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.172,7,26,3.412,16.213,0l-4,2.66H5.692A2.913,2.913,0,0,0,2.912.527,2.942,2.942,0,0,0,0,3.5,2.942,2.942,0,0,0,2.912,6.473,2.913,2.913,0,0,0,5.692,4.34h6.431ZM2.912,4.792a1.293,1.293,0,0,1,0-2.584,1.293,1.293,0,0,1,0,2.584" />
    </svg>
  );
}

function getCardVariant(idx: number, total: number): string {
  if (idx === 0) return 'news-card--lg-left';
  if (idx === 1) return 'news-card--lg-right';
  if (idx === total - 1) return 'news-card--sm news-card--sm-last';
  return 'news-card--sm';
}

function PostGridCard({
  post,
  variantClass,
}: {
  post: PostItem;
  variantClass: string;
}) {
  return (
    <Link className={`news-card ${variantClass}`} href={`/posts/${post.slug}`}>
      <div className="news-card__inner">
        {post.is_pickup && (
          <img
            alt="Artikel Pilihan"
            className="news-card__pickup"
            src="/images/PINNED.webp"
          />
        )}
        <div className="news-card__thumb">
          {post.image_url && (
            <img
              className="news-card__img"
              alt={post.title}
              src={post.image_url}
            />
          )}
        </div>
        <div className="news-card__info">
          <div className="news-card__head">
            <p className="news-card__title">{post.title}</p>
            <ArrowIcon className="icon news-card__arrow" />
          </div>
          <div className="news-card__meta">
            <div className="news-card__cat-wrap">
              {post.category && (
                <p className="news-card__cat">{post.category.name}</p>
              )}
            </div>
            <p className="news-card__date">{formatDateId(post.published_at)}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default async function HomePage() {
  const { hero_banners, news, ranking, goods, related_banners, settings } =
    await getHomeData();

  const heroSlides = hero_banners.map((b) => ({
    label: b.title,
    href: b.target_url ?? '#',
    desktopImage: b.desktop_url ?? '',
    mobileImage: b.mobile_url ?? undefined,
  }));

  const [rank1, rank2, rank3, rank4, rank5] = ranking;
  const midRanks = [
    { item: rank2, num: 2 },
    { item: rank3, num: 3 },
  ].filter((entry): entry is { item: PostItem; num: number } =>
    Boolean(entry.item)
  );
  const listRanks = [
    { item: rank4, num: 4 },
    { item: rank5, num: 5 },
  ].filter((entry): entry is { item: PostItem; num: number } =>
    Boolean(entry.item)
  );

  return (
    <main>
      {/* HERO BANNER CAROUSEL (dari tabel banners placement = hero) */}
      {heroSlides.length > 0 && <HeroCarousel slides={heroSlides} />}

      {/* BAGIAN BERITA & SPESIAL (dari tabel posts section = news) */}
      <section className="news-section" id="news">
        <div className="news-container">
          <div className="news-inner">
            <img
              alt=""
              className="news-ornament news-ornament--1"
              src="images/ornament1.webp"
            />
            <img
              alt=""
              className="news-ornament news-ornament--2"
              src="images/ornament3.webp"
            />

            <Link className="special-card" href="/story">
              <div className="special-card__inner">
                <p className="special-card__title">CERITA</p>
                <div className="special-card__cta">
                  <p className="special-card__label">
                    Cek halaman cerita gw di sini
                  </p>
                  <ArrowIcon className="icon special-card__arrow" />
                </div>
                <img
                  alt=""
                  className="special-card__thumb"
                  src="/images/story.jpg"
                />
              </div>
            </Link>

            <h2 className="visually-hidden">BERITA</h2>
            <figure role="img" aria-label="BERITA" className="news-heading">
              <img
                className="news-heading__img"
                src="/images/POST.webp"
                alt="BERITA"
              />
              <figcaption hidden>BERITA</figcaption>
            </figure>

            <div className="news-grid">
              {news.map((post, idx) => (
                <PostGridCard
                  key={post.id}
                  post={post}
                  variantClass={getCardVariant(idx, news.length)}
                />
              ))}
            </div>

            <div className="news-more-wrap">
              <Link className="news-more-btn" href="/news">
                <div className="news-more-btn__text">Lihat semua</div>
                <ArrowIcon className="icon news-more-btn__arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BAGIAN RANKING MINGGUAN (urut otomatis dari kolom views tertinggi) */}
      <section className="ranking-section" id="ranking">
        <div className="ranking-ornament-wrap" aria-hidden="true">
          <img
            alt=""
            className="ranking-ornament"
            src="/images/ilham.webp"
          />
        </div>

        <div className="ranking-band">
          <picture className="ranking-scroll-pic" aria-hidden="true">
            <source
              srcSet="https://naruto-official.com/index/section/ranking_scroll_sp.webp"
              media="screen and (max-width: 767px)"
            />
            <img
              alt=""
              className="ranking-scroll-bg"
              src="https://naruto-official.com/index/section/ranking_scroll.webp"
            />
          </picture>

          <div className="ranking-rod" aria-hidden="true">
            <span className="ranking-rod__knob" />
            <span className="ranking-rod__cap ranking-rod__cap--top" />
            <span className="ranking-rod__body" />
            <span className="ranking-rod__cap ranking-rod__cap--bottom" />
          </div>

          <div className="ranking-scroll-frame">
            <div className="ranking-container">
              <h2 className="ranking-heading">
                <span className="ranking-heading__en">WAH RAME NIH</span>
                <span className="ranking-heading__ja">
                  Artikel paling rame dibaca 
                </span>
              </h2>

              <div className="ranking-grid">
                {/* RANK 1 */}
                {rank1 && (
                  <Link
                    className="ranking-card ranking-card--first"
                    href={`/posts/${rank1.slug}`}
                  >
                    <div className="ranking-card__media">
                      <img
                        alt="Juara 1"
                        className="ranking-badge ranking-badge--lg"
                        src="/images/ranking_1.svg"
                      />
                      <div className="ranking-card__thumb">
                        {rank1.image_url && (
                          <img
                            className="ranking-card__img"
                            alt={rank1.title}
                            src={rank1.image_url}
                          />
                        )}
                      </div>
                    </div>
                    <div className="ranking-card__info ranking-card__info--first">
                      <div className="ranking-card__head">
                        <p className="ranking-card__title">{rank1.title}</p>
                        <ArrowIcon className="icon ranking-card__arrow" />
                      </div>
                      <div className="ranking-card__meta">
                        {rank1.category && (
                          <span className="ranking-card__cat">
                            {rank1.category.name}
                          </span>
                        )}
                        <p className="ranking-card__date">
                          {formatDateId(rank1.published_at)}
                        </p>
                      </div>
                    </div>
                  </Link>
                )}

                {/* RANK 2 - 5 */}
                <div className="ranking-side">
                  {midRanks.length > 0 && (
                    <div className="ranking-mid-row">
                      {midRanks.map(({ item, num }) => (
                        <Link
                          key={item.id}
                          className="ranking-card ranking-card--mid"
                          href={`/posts/${item.slug}`}
                        >
                          <div className="ranking-card__media">
                            <img
                              alt={`Peringkat ${num}`}
                              className="ranking-badge ranking-badge--md"
                              src={`/images//ranking_${num}.svg`}
                            />
                            <div className="ranking-card__thumb">
                              {item.image_url && (
                                <img
                                  className="ranking-card__img"
                                  alt={item.title}
                                  src={item.image_url}
                                />
                              )}
                            </div>
                          </div>
                          <div className="ranking-card__info ranking-card__info--mid">
                            <div className="ranking-card__head">
                              <p className="ranking-card__title ranking-card__title--mid">
                                {item.title}
                              </p>
                              <ArrowIcon className="icon ranking-card__arrow" />
                            </div>
                            <div className="ranking-card__meta">
                              {item.category && (
                                <span className="ranking-card__cat">
                                  {item.category.name}
                                </span>
                              )}
                              <p className="ranking-card__date">
                                {formatDateId(item.published_at)}
                              </p>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}

                  {listRanks.length > 0 && (
                    <div className="ranking-list-row">
                      {listRanks.map(({ item, num }) => (
                        <Link
                          key={item.id}
                          className="ranking-card ranking-card--list"
                          href={`/posts/${item.slug}`}
                        >
                          <div className="ranking-card__media ranking-card__media--sm">
                            <img
                              alt={`Peringkat ${num}`}
                              className="ranking-badge ranking-badge--sm"
                              src={`/images/ranking_${num}.svg`}
                            />
                            <div className="ranking-card__thumb ranking-card__thumb--sm">
                              {item.image_url && (
                                <img
                                  className="ranking-card__img"
                                  alt={item.title}
                                  src={item.image_url}
                                />
                              )}
                            </div>
                          </div>
                          <div className="ranking-card__info ranking-card__info--sm">
                            <div className="ranking-card__head">
                              <p className="ranking-card__title ranking-card__title--sm">
                                {item.title}
                              </p>
                              <ArrowIcon className="icon ranking-card__arrow" />
                            </div>
                            <div className="ranking-card__meta">
                              {item.category && (
                                <span className="ranking-card__cat">
                                  {item.category.name}
                                </span>
                              )}
                              <p className="ranking-card__date">
                                {formatDateId(item.published_at)}
                              </p>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAGIAN MERCH & KOLEKSI (dari tabel posts section = goods) */}
      <section className="goods-section" id="goods">
        <div className="news-container">
          <img
            src="images/cat.webp"
            alt=""
            className="goods-ornament goods-ornament--5"
          />

          <div className="goods-inner">
            <h2 className="visually-hidden">Merch</h2>
            <figure role="img" aria-label="Merch" className="goods-heading">
              <img
                src="/images/CERITA.webp"
                alt="Merch"
                className="goods-heading__img"
              />
              <figcaption hidden>Merch</figcaption>
            </figure>

            <img
              src="images/ornament2.webp"
              alt=""
              className="goods-ornament goods-ornament--3"
            />

            <div className="news-grid">
              {goods.map((post, idx) => (
                <PostGridCard
                  key={post.id}
                  post={post}
                  variantClass={getCardVariant(idx, goods.length)}
                />
              ))}
            </div>

            <div className="news-more-wrap">
              <Link className="news-more-btn" href="/story">
                <div className="news-more-btn__text">Lihat semua</div>
                <ArrowIcon className="icon news-more-btn__arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BANNER KOMIK & ANIME */}
      <section className="portal-links-section" id="comics-anime">
        <div className="news-container">
          <div className="portal-links">
            <Link className="portal-link" href="/comics">
              <div className="portal-link__thumb">
                <img
                  src="https://down-id.img.susercontent.com/file/fd438f5b0a0c1aacc2ee5edf9f8f0877"
                  alt=""
                  className="portal-link__img"
                />
              </div>
              <div className="portal-link__info">
                <p className="portal-link__title">BUKU</p>
                <div className="portal-link__cta">
                  <p className="portal-link__label">
                    Buku yang ngubah gw cara mandang dunia
                  </p>
                  <ArrowIcon className="portal-link__arrow" />
                </div>
              </div>
            </Link>

            <Link className="portal-link" href="/anime">
              <div className="portal-link__thumb">
                <img
                  src="https://naruto-official.com/index/section/link_anime.webp"
                  alt=""
                  className="portal-link__img"
                />
              </div>
              <div className="portal-link__info">
                <p className="portal-link__title">ANIME</p>
                <div className="portal-link__cta">
                  <p className="portal-link__label">Deretan anime yang gw suka</p>
                  <ArrowIcon className="portal-link__arrow" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* BANNER CERITA ILHAM & BORUTO TBV */}
      <section
        className="portal-links-section portal-links-section--dark"
        id="story-boruto"
      >
        <div className="news-container">
          <div className="portal-links">
            <Link className="portal-link" href="/about">
              <div className="portal-link__thumb">
                <img
                  src="/images/story.jpg"
                  alt=""
                  className="portal-link__img"
                />
              </div>
              <div className="portal-link__info story-info">
                <p className="story-info__title">PEN TAU</p>
                <div className="story-info__row">
                  <p className="story-info__sub">JEJAK</p>
                  <p className="story-info__ja">
                    Hidup
                    <br />
                    Gw?
                  </p>
                </div>
                <span className="story-info__years">
                  {settings.story_years ?? '2004-2026'}
                </span>
              </div>
            </Link>

            <a
  className="portal-link"
  href="https://yoredaze.com"
  target="_blank"
  rel="noreferrer noopener"
>
  <div className="portal-link__thumb">
    <img
      src="https://wallpapers.com/images/hd/kimi-no-na-wa-wonderful-couple-t7h3cvzw8vxbd43h.jpg"
      alt=""
      className="portal-link__img"
    />
  </div>
  <div className="portal-link__info boruto-info">
    <p className="boruto-info__title">HALAMAN NONTON ANIME</p>
    <p className="boruto-info__desc">
      Update terbaru seputar ANIME ONGOING ada di sini!!
    </p>
  </div>
</a>

          </div>
        </div>
      </section>

      {/* BANNER SOSMED (X & IG dari tabel site_settings) */}
      <section className="x-banner-section" id="follow-x">
        <div className="x-banner-inner">
          <p className="x-banner-label">Follow Sosial media gw!</p>

          <div className="x-banner-list">
            

            <a
              aria-label={`Follow akun Instagram ${settings.ig_handle ?? '@Ilhamz24_'}`}
              rel="noreferrer noopener"
              target="_blank"
              href={settings.ig_url ?? 'https://www.instagram.com/ilhamz24_/'}
              className="x-banner-link"
            >
              <div className="x-banner-btn">
                <img
                  src="/images/avatar.webp"
                  alt="Instagram"
                  className="x-banner-avatar"
                />
                <div className="x-banner-icon-wrap x-banner-icon-wrap--ig">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <circle cx="12" cy="12" r="4.5" />
                    <circle cx="17.5" cy="6.5" r="1" fill="#ffffff" stroke="none" />
                  </svg>
                </div>
                <p className="x-banner-text">
                  <span className="x-banner-brand" /> Follow di IG
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* BANNER TERKAIT (dari tabel banners placement = related) */}
      {related_banners.length > 0 && (
        <section className="banners-section" id="related-banners">
          <div className="news-container">
            <div className="banners-grid">
              {related_banners.map((banner) => (
                <div className="banners-item" key={banner.id}>
                  <a
                    target={banner.open_new_tab ? '_blank' : undefined}
                    rel={banner.open_new_tab ? 'noopener noreferrer' : undefined}
                    href={banner.target_url ?? '#'}
                    className="banners-link"
                  >
                    <div className="banners-thumb">
                      <picture>
                        {banner.mobile_url && (
                          <source
                            srcSet={banner.mobile_url}
                            media="screen and (max-width: 1023px)"
                          />
                        )}
                        <img
                          className="banners-img"
                          src={banner.desktop_url ?? ''}
                          alt={banner.title}
                        />
                      </picture>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
