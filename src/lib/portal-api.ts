export const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1'
).replace(/\/$/, '');

export const BACKEND_ORIGIN = API_BASE.replace(/\/api(\/v\d+)?$/, '');

export const FALLBACK_THUMB =
  'https://placehold.co/800x450/111111/2eb6f5?text=POST';

export interface PostListItem {
  id: number | string;
  slug: string;
  title: string;
  excerpt: string;
  thumbnail: string;
  category: string;
  categorySlug: string;
  date: string;
  isNew: boolean;
  isPickup: boolean;
  tags: string[];
}

export interface CategoryOption {
  slug: string;
  name: string;
}

export interface PostListResult {
  items: PostListItem[];
  currentPage: number;
  lastPage: number;
  total: number;
  categories: CategoryOption[];
}

export function resolveAssetUrl(rawUrl?: string | null): string {
  if (!rawUrl) return '';
  if (/^https?:\/\//i.test(rawUrl)) return rawUrl;
  if (rawUrl.startsWith('/')) return `${BACKEND_ORIGIN}${rawUrl}`;
  if (rawUrl.startsWith('storage/')) return `${BACKEND_ORIGIN}/${rawUrl}`;
  return `${BACKEND_ORIGIN}/storage/${rawUrl}`;
}

export function formatDateID(dateStr?: string | null): string {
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
  const diff = Date.now() - d.getTime();
  return diff >= 0 && diff <= days * 24 * 60 * 60 * 1000;
}

function parseCategory(raw: unknown): CategoryOption {
  if (!raw) return { slug: 'post', name: 'POST' };
  if (typeof raw === 'string') {
    return { slug: raw.toLowerCase(), name: raw };
  }
  if (typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    const name = String(obj.name ?? obj.title ?? obj.label ?? obj.slug ?? 'POST');
    const slug = String(obj.slug ?? name).toLowerCase();
    return { slug, name };
  }
  return { slug: 'post', name: 'POST' };
}

function parseTags(raw: unknown): string[] {
  if (!raw) return [];
  if (typeof raw === 'string') {
    return raw
      .split(',')
      .map((s) => s.replace(/^#/, '').trim())
      .filter(Boolean);
  }
  if (Array.isArray(raw)) {
    return raw
      .map((entry) => {
        if (typeof entry === 'string') return entry.replace(/^#/, '').trim();
        if (entry && typeof entry === 'object') {
          const obj = entry as Record<string, unknown>;
          return String(obj.slug ?? obj.name ?? obj.label ?? '').replace(/^#/, '').trim();
        }
        return '';
      })
      .filter(Boolean);
  }
  return [];
}

function stripHtml(text: string): string {
  return text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function normalizeItem(entry: unknown): PostListItem | null {
  if (!entry || typeof entry !== 'object') return null;
  const obj = entry as Record<string, unknown>;
  const slug = String(obj.slug ?? '').trim();
  if (!slug) return null;

  const dateRaw = String(obj.published_at ?? obj.created_at ?? '');
  const thumbRaw =
    (obj.thumbnail_url as string) ||
    (obj.thumbnail as string) ||
    (obj.image_url as string) ||
    (obj.image as string) ||
    (obj.cover as string) ||
    '';
  const cat = parseCategory(obj.category);
  const rawExcerpt = String(obj.excerpt ?? obj.summary ?? obj.content ?? '');

  return {
    id: (obj.id as number | string) ?? slug,
    slug,
    title: String(obj.title ?? 'Tanpa judul'),
    excerpt: stripHtml(rawExcerpt).slice(0, 160),
    thumbnail: resolveAssetUrl(thumbRaw) || FALLBACK_THUMB,
    category: cat.name,
    categorySlug: cat.slug,
    date: formatDateID(dateRaw),
    isNew:
      typeof obj.is_new === 'boolean' ? obj.is_new : isWithinDays(dateRaw, 7),
    isPickup: Boolean(obj.is_pickup),
    tags: parseTags(obj.tags),
  };
}

export async function fetchPostsList(params: {
  page?: number;
  category?: string;
  tag?: string;
  search?: string;
  perPage?: number;
}): Promise<PostListResult> {
  const query = new URLSearchParams();
  if (params.page && params.page > 1) query.set('page', String(params.page));
  if (params.category) query.set('category', params.category);
  if (params.tag) query.set('tag', params.tag);
  if (params.search) query.set('search', params.search);
  if (params.perPage) query.set('per_page', String(params.perPage));

  try {
    const qs = query.toString();
    const res = await fetch(`${API_BASE}/posts${qs ? `?${qs}` : ''}`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      return { items: [], currentPage: 1, lastPage: 1, total: 0, categories: [] };
    }

    const json = (await res.json()) as Record<string, unknown>;
    let rawList: unknown[] = [];
    let meta: Record<string, unknown> = {};

    if (Array.isArray(json)) {
      rawList = json;
    } else if (Array.isArray(json.data)) {
      rawList = json.data;
      meta = (json.meta as Record<string, unknown>) ?? json;
    } else if (json.data && typeof json.data === 'object') {
      const nested = json.data as Record<string, unknown>;
      if (Array.isArray(nested.data)) {
        rawList = nested.data;
        meta = nested;
      } else if (Array.isArray(nested.posts)) {
        rawList = nested.posts;
        meta = (nested.meta as Record<string, unknown>) ?? nested;
      }
    }

    const items = rawList
      .map(normalizeItem)
      .filter((x): x is PostListItem => Boolean(x));

    const catMap = new Map<string, string>();
    for (const item of items) {
      if (item.categorySlug && !catMap.has(item.categorySlug)) {
        catMap.set(item.categorySlug, item.category);
      }
    }

    const currentPage = Number(meta.current_page ?? params.page ?? 1) || 1;
    const lastPage = Number(meta.last_page ?? 1) || 1;
    const total = Number(meta.total ?? items.length) || items.length;

    return {
      items,
      currentPage,
      lastPage,
      total,
      categories: Array.from(catMap.entries()).map(([slug, name]) => ({
        slug,
        name,
      })),
    };
  } catch {
    return { items: [], currentPage: 1, lastPage: 1, total: 0, categories: [] };
  }
}

export function buildQueryHref(
  basePath: string,
  values: Record<string, string | number | undefined>
): string {
  const sp = new URLSearchParams();
  Object.entries(values).forEach(([k, v]) => {
    if (v !== undefined && v !== '' && !(k === 'page' && Number(v) <= 1)) {
      sp.set(k, String(v));
    }
  });
  const qs = sp.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}
