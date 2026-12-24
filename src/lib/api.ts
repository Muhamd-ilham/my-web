export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface PostItem {
  id: number;
  section: 'news' | 'goods';
  title: string;
  slug: string;
  image_url: string | null;
  excerpt: string | null;
  content: string;
  is_pickup: boolean;
  views: number;
  published_at: string;
  category: Category | null;
}

export interface BannerItem {
  id: number;
  placement: 'hero' | 'related';
  title: string;
  desktop_url: string | null;
  mobile_url: string | null;
  target_url: string | null;
  open_new_tab: boolean;
}

export interface HomeResponse {
  hero_banners: BannerItem[];
  news: PostItem[];
  ranking: PostItem[];
  goods: PostItem[];
  related_banners: BannerItem[];
  settings: Record<string, string>;
}

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8000/api/v1';

// src/lib/api.ts
export async function getHomeData(): Promise<HomeResponse> {
  const res = await fetch(`${API_BASE}/home`, {
    cache: 'no-store', // biar pas dev langsung update tiap refresh
    // Nanti kalau udah live di hosting, ganti ke: next: { revalidate: 60 }
  });
  if (!res.ok) {
    throw new Error('Gagal ambil data beranda dari API');
  }
  return res.json();
}


export async function getPostBySlug(
  slug: string
): Promise<{ post: PostItem; related: PostItem[] }> {
  const res = await fetch(`${API_BASE}/posts/${slug}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error('Artikel tidak ditemukan');
  }
  return res.json();
}

export function formatDateId(isoDate: string): string {
  const d = new Date(isoDate);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}/${m}/${day}`;
}
