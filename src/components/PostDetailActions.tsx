'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export interface RelatedPostItem {
  id: number | string;
  slug: string;
  title: string;
  thumbnail: string;
  category: string;
  date: string;
  isNew: boolean;
}

export function RelatedPostsSlider({ items }: { items: RelatedPostItem[] }) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > 1);

  const syncButtons = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    syncButtons();
    window.addEventListener('resize', syncButtons);
    return () => window.removeEventListener('resize', syncButtons);
  }, [items.length]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * Math.max(280, Math.round(el.clientWidth * 0.8)),
      behavior: 'smooth',
    });
  };

  if (items.length === 0) return null;

  return (
    <section className="pd-related" aria-label="Artikel terkait">
      <h2 className="pd-related-heading">Artikel terkait</h2>

      <div
        className="pd-related-viewport"
        ref={scrollerRef}
        onScroll={syncButtons}
      >
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/posts/${item.slug}`}
            className="pd-related-card"
          >
            <div className="pd-related-thumb">
              <img src={item.thumbnail} alt={item.title} loading="lazy" />
            </div>

            <div className="pd-related-title-row">
              <p className="pd-related-title">{item.title}</p>
              <svg
                width="26"
                height="7"
                viewBox="0 0 26 7"
                className="pd-related-arrow"
                aria-hidden="true"
              >
                <path d="M16.172,7,26,3.412,16.213,0l-4,2.66H5.692A2.913,2.913,0,0,0,2.912.527,2.942,2.942,0,0,0,0,3.5,2.942,2.942,0,0,0,2.912,6.473,2.913,2.913,0,0,0,5.692,4.34h6.431ZM2.912,4.792a1.293,1.293,0,0,1,0-2.584,1.293,1.293,0,0,1,0,2.584" />
              </svg>
            </div>

            <div className="pd-related-meta">
              <div className="pd-related-badges">
                {item.isNew && <p className="pd-related-new">BARU</p>}
                {item.category && (
                  <p className="pd-related-cat">{item.category}</p>
                )}
              </div>
              {item.date && <p className="pd-related-date">{item.date}</p>}
            </div>
          </Link>
        ))}
      </div>

      <div className="pd-related-nav">
        <button
          type="button"
          className="pd-nav-btn"
          aria-label="Sebelumnya"
          disabled={!canPrev}
          onClick={() => scrollByStep(-1)}
        >
          <svg width="12" height="16" strokeWidth="2" fill="none">
            <polyline points="11 1, 1 8, 11 15" />
          </svg>
        </button>
        <button
          type="button"
          className="pd-nav-btn"
          aria-label="Selanjutnya"
          disabled={!canNext}
          onClick={() => scrollByStep(1)}
        >
          <svg width="12" height="16" strokeWidth="2" fill="none">
            <polyline points="1 1, 11 8, 1 15" />
          </svg>
        </button>
      </div>
    </section>
  );
}

export function PostShareButtons({
  title,
  initialUrl,
}: {
  title: string;
  initialUrl: string;
}) {
  const [shareUrl, setShareUrl] = useState(initialUrl);

  useEffect(() => {
    setShareUrl(window.location.href);
  }, []);

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedWaText = encodeURIComponent(`${title}\n${shareUrl}`);

  return (
    <div className="pd-share-box">
      <div className="pd-share-label">
        <span className="pd-share-label-sub">Artikel ini</span>
        <span className="pd-share-label-main">BAGIKAN</span>
      </div>

      <div className="pd-share-list">
        {/* WhatsApp */}
        <a
          aria-label="Bagikan ke WhatsApp"
          href={`https://wa.me/?text=${encodedWaText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="pd-share-circle"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.28z" />
          </svg>
        </a>

        {/* Facebook */}
        <a
          aria-label="Bagikan ke Facebook"
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="pd-share-circle"
        >
          <svg viewBox="0 0 28 28" aria-hidden="true">
            <path d="M28 14.075a13.926 13.926 0 1 0-16.1 13.752v-9.727H8.363v-4.024H11.9v-3.068c0-3.489 2.079-5.417 5.259-5.417a21.455 21.455 0 0 1 3.118.271v3.428h-1.756a2.012 2.012 0 0 0-2.27 2.173v2.612h3.863l-.618 4.024h-3.246v9.729A13.928 13.928 0 0 0 28 14.075Z" />
          </svg>
        </a>

        {/* X */}
        <a
          aria-label="Bagikan ke X"
          href={`https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="pd-share-circle"
        >
          <svg viewBox="0 0 1200 1227" aria-hidden="true">
            <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
