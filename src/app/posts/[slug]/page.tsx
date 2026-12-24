import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  PostShareButtons,
  RelatedPostsSlider,
  type RelatedPostItem,
} from '@/components/PostDetailActions';
import '@/styles/post-detail.css';

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1'
).replace(/\/$/, '');

const BACKEND_ORIGIN = API_BASE.replace(/\/api(\/v\d+)?$/, '');

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://mhmdilham.my.id'
).replace(/\/$/, '');

const FALLBACK_THUMB = 'https://placehold.co/800x450/111111/fa9427?text=POST';

interface NormalizedTag {
  label: string;
  slug: string;
}

interface NormalizedPost {
  id: number | string;
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  thumbnail: string;
  category: string;
  date: string;
  isNew: boolean;
  isPickup: boolean;
  tags: NormalizedTag[];
  copyright: string;
  note: string;
  related: RelatedPostItem[];
  categorySlug: string;
  section: string;

}

function resolveAssetUrl(rawUrl?: string | null): string {
  if (!rawUrl) return '';
  if (/^https?:\/\//i.test(rawUrl)) return rawUrl;
  if (rawUrl.startsWith('/')) return `${BACKEND_ORIGIN}${rawUrl}`;
  if (rawUrl.startsWith('storage/')) return `${BACKEND_ORIGIN}/${rawUrl}`;
  return `${BACKEND_ORIGIN}/storage/${rawUrl}`;
}

function normalizeContentImages(html: string): string {
  if (!html) return '';
  return html.replace(
    /src=(["'])\/(storage\/[^"']+)\1/gi,
    (_match, quote: string, path: string) =>
      `src=${quote}${BACKEND_ORIGIN}/${path}${quote}`
  );
}

function formatDateID(dateStr?: string | null): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return String(dateStr);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function isWithinDays(dateStr?: string | null, days = 7): boolean {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return false;
  const diffMs = Date.now() - d.getTime();
  return diffMs >= 0 && diffMs <= days * 24 * 60 * 60 * 1000;
}

function parseTags(rawTags: unknown): NormalizedTag[] {
  if (!rawTags) return [];
  if (typeof rawTags === 'string') {
    return rawTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .map((t) => ({ label: t.replace(/^#/, ''), slug: t.replace(/^#/, '') }));
  }
  if (Array.isArray(rawTags)) {
    return rawTags
      .map((item) => {
        if (typeof item === 'string') {
          const clean = item.replace(/^#/, '').trim();
          return clean ? { label: clean, slug: clean } : null;
        }
        if (item && typeof item === 'object') {
          const obj = item as Record<string, unknown>;
          const label = String(obj.name ?? obj.label ?? obj.title ?? obj.slug ?? '').trim();
          const slug = String(obj.slug ?? label).trim();
          return label ? { label: label.replace(/^#/, ''), slug } : null;
        }
        return null;
      })
      .filter((x): x is NormalizedTag => Boolean(x));
  }
  return [];
}

function getCategoryLabel(rawCat: unknown): string {
  if (!rawCat) return 'POST';
  if (typeof rawCat === 'string') return rawCat;
  if (typeof rawCat === 'object') {
    const obj = rawCat as Record<string, unknown>;
    return String(obj.name ?? obj.title ?? obj.label ?? obj.slug ?? 'POST');
  }
  return 'POST';
}

function getCategorySlug(rawCat: unknown): string {
  if (!rawCat) return '';
  if (typeof rawCat === 'string') return rawCat.toLowerCase();
  if (typeof rawCat === 'object') {
    const obj = rawCat as Record<string, unknown>;
    return String(obj.slug ?? obj.name ?? obj.title ?? '').toLowerCase();
  }
  return '';
}


function normalizeRelated(rawList: unknown): RelatedPostItem[] {
  if (!Array.isArray(rawList)) return [];
  return rawList
    .map((entry) => {
      if (!entry || typeof entry !== 'object') return null;
      const item = entry as Record<string, unknown>;
      const slug = String(item.slug ?? '').trim();
      if (!slug) return null;
      const dateRaw = String(item.published_at ?? item.created_at ?? '');
      const thumbRaw =
        (item.thumbnail_url as string) ||
        (item.thumbnail as string) ||
        (item.image_url as string) ||
        (item.image as string) ||
        (item.cover as string) ||
        '';
      return {
        id: (item.id as number | string) ?? slug,
        slug,
        title: String(item.title ?? 'Tanpa judul'),
        thumbnail: resolveAssetUrl(thumbRaw) || FALLBACK_THUMB,
        category: getCategoryLabel(item.category),
        date: formatDateID(dateRaw),
        isNew:
          typeof item.is_new === 'boolean'
            ? item.is_new
            : isWithinDays(dateRaw, 7),
      };
    })
    .filter((x): x is RelatedPostItem => Boolean(x));
}

async function fetchPost(slug: string): Promise<NormalizedPost | null> {
  try {
    const res = await fetch(`${API_BASE}/posts/${encodeURIComponent(slug)}`, {
      cache: 'no-store',
    });

    if (!res.ok) return null;
    const json = (await res.json()) as Record<string, unknown>;

    const postObj = (
      json.data && typeof json.data === 'object' && !Array.isArray(json.data)
        ? (json.data as Record<string, unknown>).post ?? json.data
        : json.post ?? json
    ) as Record<string, unknown>;

    if (!postObj || !postObj.title) return null;

    const dateRaw = String(postObj.published_at ?? postObj.created_at ?? '');
    const thumbRaw =
      (postObj.thumbnail_url as string) ||
      (postObj.thumbnail as string) ||
      (postObj.image_url as string) ||
      (postObj.image as string) ||
      (postObj.cover as string) ||
      '';
    const rawContent = String(
      postObj.content ?? postObj.body ?? postObj.description ?? ''
    );

    const relatedRaw =
      json.related ??
      json.related_posts ??
      (json.data && typeof json.data === 'object'
        ? (json.data as Record<string, unknown>).related ??
          (json.data as Record<string, unknown>).related_posts
        : null) ??
      postObj.related ??
      postObj.related_posts ??
      [];

    return {
      id: (postObj.id as number | string) ?? slug,
      slug: String(postObj.slug ?? slug),
      title: String(postObj.title),
      excerpt: String(postObj.excerpt ?? ''),
      contentHtml: normalizeContentImages(rawContent),
      thumbnail: resolveAssetUrl(thumbRaw),
      category: getCategoryLabel(postObj.category),
      categorySlug: getCategorySlug(postObj.category),
      section: String(
        postObj.section ?? postObj.type ?? postObj.category_slug ?? ''
      ).toLowerCase(),

      date: formatDateID(dateRaw),
      isNew:
        typeof postObj.is_new === 'boolean'
          ? postObj.is_new
          : isWithinDays(dateRaw, 7),
      isPickup: Boolean(postObj.is_pickup),
      tags: parseTags(postObj.tags),
      copyright: String(
        postObj.copyright ?? '© 2026 mhmdilham.my.id. All Rights Reserved.'
      ),
      note: String(
        postObj.note ??
          '• Seluruh tanggal dan waktu ditampilkan dalam Waktu Indonesia Barat (WIB, UTC+7).'
      ),
      related: normalizeRelated(relatedRaw),
    };
  } catch {
    return null;
  }
}

/* Catatan: kalau proyek ini masih Next.js 14 dan TS protes Promise, ubah params jadi { slug: string } */
type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPost(slug);

  if (!post) {
    return { title: 'Postingan tidak ditemukan | mhmdilham.my.id' };
  }

  return {
    title: `${post.title} | mhmdilham.my.id`,
    description: post.excerpt || post.title,
    openGraph: {
      title: post.title,
      description: post.excerpt || post.title,
      type: 'article',
      images: post.thumbnail ? [{ url: post.thumbnail }] : undefined,
    },
  };
}

export default async function PostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await fetchPost(slug);

  if (!post) {
    notFound();
  }

  const shareUrl = `${SITE_URL}/posts/${post.slug}`;
  const contentHasCover =
  
    Boolean(post.thumbnail) && post.contentHtml.includes(post.thumbnail);
      const isCerita = ['cerita', 'goods'].some(
    (key) =>
      post.categorySlug.includes(key) ||
      post.category.toLowerCase().includes(key) ||
      post.section.includes(key)
  );

  const headerBrush = isCerita
    ? {
        src: '/images/CERITA.webp',
        alt: 'CERITA aja sih',
        breadcrumbLabel: 'Cerita',
        breadcrumbHref: '/goods',
      }
    : {
        src: '/images/POST.webp',
        alt: 'POST terbaru',
        breadcrumbLabel: 'Post',
        breadcrumbHref: '/news',
      };


  return (
    <main className="pd-main">
      {/* Background fixed desktop & mobile */}
      <picture className="pd-bg-picture" aria-hidden="true">
        <source
          srcSet="/images/mobilee.webp"
          media="screen and (max-width: 1023px)"
        />
        <img
          src="/images/destop.webp"
          alt=""
          className="pd-bg-img"
        />
      </picture>

      {/* Brush heading & breadcrumb */}
      <div className="pd-hero-header">
        <div className="pd-container">
          <div className="pd-hero-row">
                        <header>
              <div className="pd-brush-wrap">
                <img
                  src={headerBrush.src}
                  alt={headerBrush.alt}
                  className="pd-brush-img"
                />
              </div>
            </header>

            <div className="pd-breadcrumb-wrap">
              <nav className="pd-breadcrumb" aria-label="Breadcrumb">
                <span className="pd-breadcrumb-item">
                  <Link className="pd-breadcrumb-link" href="/">
                    Beranda
                  </Link>
                </span>
                <span className="pd-breadcrumb-item">
                  <span className="pd-breadcrumb-sep"> / </span>
                  <Link
                    className="pd-breadcrumb-link"
                    href={headerBrush.breadcrumbHref}
                  >
                    {headerBrush.breadcrumbLabel}
                  </Link>
                </span>
              </nav>
            </div>

          </div>
        </div>
      </div>

      {/* Konten utama kartu putih */}
      <section className="pd-card-section">
        <div className="pd-container">
          <article className="pd-card">
            <div className="pd-card-inner">
              {/* Baris badge BARU, Kategori, PINNED, Tanggal */}
              <div className="pd-meta-row">
                {post.isNew && <div className="pd-badge-new">BARU</div>}
                <div className="pd-badge-cat">{post.category}</div>
                {post.isPickup && <div className="pd-badge-pinned">PINNED</div>}
                {post.date && <div className="pd-meta-date">{post.date}</div>}
              </div>

              {/* Garis ganda khas manga */}
              <div className="pd-divider" />

              {/* Judul */}
              <h1 className="pd-title">{post.title}</h1>

              {/* Tag */}
              {post.tags.length > 0 && (
                <div className="pd-tags">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag.slug}
                      href={`/news?tag=${encodeURIComponent(tag.slug)}`}
                      className="pd-tag-pill"
                    >
                      #{tag.label}
                    </Link>
                  ))}
                </div>
              )}

              {/* Cover utama jika belum disisipkan di isi editor */}
              {post.thumbnail && !contentHasCover && (
                <figure className="pd-cover">
                  <img src={post.thumbnail} alt={post.title} />
                </figure>
              )}

              {/* Isi postingan dari editor admin */}
              <div
                className="pd-content"
                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
              />

              {/* Copyright & catatan */}
              <div className="pd-credit-wrap">
                <p className="pd-copyright">{post.copyright}</p>
                {post.note && (
                  <div className="pd-note-wrap">
                    <p className="pd-note">{post.note}</p>
                  </div>
                )}
              </div>

              {/* Artikel Terkait */}
              <RelatedPostsSlider items={post.related} />
            </div>

            {/* Pita oranye miring bawah: CTA IG, karakter, & tombol bagikan */}
            <div className="pd-bottom-wrap">
              <div className="pd-bottom-grid">
                {/* Kiri: Follow Instagram */}
                <div className="pd-cta-box">
                  <div className="pd-cta-eyebrow">
                    <svg
                      viewBox="0 0 10.7 18.5"
                      preserveAspectRatio="none"
                      className="pd-cta-slash"
                      aria-hidden="true"
                    >
                      <line x1="0" y1="0" x2="10.7" y2="18.5" />
                    </svg>
                    <p className="pd-cta-eyebrow-text">
                      Follow instagram gua!
                    </p>
                    <svg
                      viewBox="0 0 10.7 18.5"
                      preserveAspectRatio="none"
                      className="pd-cta-slash"
                      aria-hidden="true"
                    >
                      <line x1="0" y1="18.5" x2="10.7" y2="0" />
                    </svg>
                  </div>

                  <a
                    href="https://www.instagram.com/milhm24/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pd-cta-btn"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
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
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                    <span>@milhm24 · Follow</span>
                  </a>
                </div>

                {/* Tengah: Gambar karakter (bisa diganti dengan aset custom sendiri) */}
                <div className="pd-bottom-chara">
                  <img
                    src="https://naruto-official.com/common/news/naruto/img_chara.webp"
                    alt=""
                  />
                </div>

                {/* Kanan: Bagikan WhatsApp, Facebook, X */}
                <PostShareButtons title={post.title} initialUrl={shareUrl} />
              </div>
            </div>
          </article>
        </div>
      </section>

      <div className="pd-bottom-spacer" />
    </main>
  );
}
