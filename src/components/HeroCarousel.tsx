'use client';

import { useEffect, useRef, useState } from 'react';

export interface HeroSlideData {
  label: string;
  href: string;
  desktopImage: string;
  mobileImage?: string;
}

const DEFAULT_SLIDES: HeroSlideData[] = [
  {
    label: 'NARUTO Card Game bakal rilis serentak sedunia Juni 2027!',
    href: 'https://www.naruto-cardgame.com/jp/',
    mobileImage:
      'https://cmsapi-frontend.naruto-official.com/site/api/naruto/Image/get?path=/naruto/jp/topspecialbanner/2026/10/11/crAewY2B4zmrQQIu/6UxDNKBflnP1O7J9SsvDrvR54zIJNUiu.jpeg',
    desktopImage:
      'https://cmsapi-frontend.naruto-official.com/site/api/naruto/Image/get?path=/naruto/jp/topspecialbanner/2026/10/11/IeXIEn4rOfnG2LbE/XZrPYpLDBBPsMuEORaPnyMeFEtAKHVLL.jpeg',
  },
  {
    label: 'PROJECT_RASENGAN',
    href: 'https://naruto-official.com/special/rasengan',
    mobileImage:
      'https://cmsapi-frontend.naruto-official.com/site/api/naruto/Image/get?path=/naruto/jp/topspecialbanner/2026/11/05/rySa8WIDatOAd6qb/bOaGszzzOiIiEkO372YcFDC8785KmUoq.jpeg',
    desktopImage:
      'https://cmsapi-frontend.naruto-official.com/site/api/naruto/Image/get?path=/naruto/jp/topspecialbanner/2026/11/05/iZghmKEw3C9jfLcI/L0Bt0mRfzOTUXVAK8djRm3F6xkqE6ght.jpeg',
  },
  {
    label: 'Anime baru nih: NARUTO x NINKU!',
    href: 'https://naruto-official.com/special/naruto-ninku',
    mobileImage:
      'https://cmsapi-frontend.naruto-official.com/site/api/naruto/Image/get?path=/naruto/jp/topspecialbanner/2026/10/11/NcI17uOcwDioajtj/hQkfu2oCGGd7TYmCGGW3eRfMwr3usPXh.jpeg',
    desktopImage:
      'https://cmsapi-frontend.naruto-official.com/site/api/naruto/Image/get?path=/naruto/jp/topspecialbanner/2026/10/11/lIQSlBS7vlKO8nwC/wrLcvcUKXNPfv7Ipclh4I4UDRAysvLSg.jpeg',
  },
];

const SLIDE_DURATION = 5000;
const DOT_COLOR = '#000000';

const DOT_PT = [
  [2.87, -6.93],
  [6.93, -2.87],
  [6.93, 2.87],
  [2.87, 6.93],
  [-2.87, 6.93],
  [-6.93, 2.87],
  [-6.93, -2.87],
  [-2.87, -6.93],
];
const DOT_CP = [
  [5.74, -5.74],
  [8.12, 0],
  [5.74, 5.74],
  [0, 8.12],
  [-5.74, 5.74],
  [-8.12, 0],
  [-5.74, -5.74],
  [0, -8.12],
];
const STAR_PT = [
  [11.5, -13.5],
  [13.5, -11.5],
  [13.5, 11.5],
  [11.5, 13.5],
  [-11.5, 13.5],
  [-13.5, 11.5],
  [-13.5, -11.5],
  [-11.5, -13.5],
];
const STAR_CP = [
  [14.2, -14.2],
  [4.5, 0],
  [14.2, 14.2],
  [0, 4.5],
  [-14.2, 14.2],
  [-4.5, 0],
  [-14.2, -14.2],
  [0, -4.5],
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function drawDotCanvas(ctx: CanvasRenderingContext2D, t: number) {
  ctx.clearRect(0, 0, 40, 40);
  const cx = 20;
  const cy = 20;

  ctx.beginPath();
  ctx.moveTo(
    cx + lerp(DOT_PT[0][0], STAR_PT[0][0], t),
    cy + lerp(DOT_PT[0][1], STAR_PT[0][1], t)
  );
  for (let i = 0; i < 8; i++) {
    const next = (i + 1) % 8;
    ctx.quadraticCurveTo(
      cx + lerp(DOT_CP[i][0], STAR_CP[i][0], t),
      cy + lerp(DOT_CP[i][1], STAR_CP[i][1], t),
      cx + lerp(DOT_PT[next][0], STAR_PT[next][0], t),
      cy + lerp(DOT_PT[next][1], STAR_PT[next][1], t)
    );
  }
  ctx.closePath();
  ctx.fillStyle = DOT_COLOR;
  ctx.fill();
}

export default function HeroCarousel({
  slides = DEFAULT_SLIDES,
}: {
  slides?: HeroSlideData[];
}) {
  const initialIndex = slides.length > 1 ? 1 : 0;
  const [heroIndex, setHeroIndex] = useState(initialIndex);
  const [loadingHidden, setLoadingHidden] = useState(false);
  const [loadingIconBroken, setLoadingIconBroken] = useState(false);
  const [prevArrowBroken, setPrevArrowBroken] = useState(false);
  const [nextArrowBroken, setNextArrowBroken] = useState(false);
  const [readyTransition, setReadyTransition] = useState(false);

  const indexRef = useRef(initialIndex);
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const dotStatesRef = useRef<number[]>(
    slides.map((_, idx) => (idx === initialIndex ? 1 : 0))
  );
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const initialImgRef = useRef<HTMLImageElement | null>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const pointerDraggedRef = useRef(false);

  const goToHeroSlide = (targetIndex: number) => {
    if (!slides.length) return;
    const next = (targetIndex + slides.length) % slides.length;
    indexRef.current = next;
    elapsedRef.current = 0;
    lastFrameRef.current = null;
    setHeroIndex(next);
  };

  useEffect(() => {
    if (initialImgRef.current?.complete) {
      setLoadingHidden(true);
    }

    let rafId = 0;
    let initRaf1 = 0;
    let initRaf2 = 0;

    const tick = (timestamp: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = timestamp;
      const delta = Math.min(timestamp - lastFrameRef.current, 100);
      lastFrameRef.current = timestamp;

      if (!pausedRef.current && slides.length > 1) {
        elapsedRef.current += delta;
        if (elapsedRef.current >= SLIDE_DURATION) {
          goToHeroSlide(indexRef.current + 1);
        }
      }

      const step = Math.min(1, delta / 75);
      slides.forEach((_, idx) => {
        const target = idx === indexRef.current ? 1 : 0;
        const val = dotStatesRef.current[idx] ?? 0;
        const next =
          Math.abs(target - val) < 0.004 ? target : val + (target - val) * step;
        dotStatesRef.current[idx] = next;
        const ctx = canvasRefs.current[idx]?.getContext('2d');
        if (ctx) drawDotCanvas(ctx, next);
      });

      rafId = requestAnimationFrame(tick);
    };

    initRaf1 = requestAnimationFrame(() => {
      initRaf2 = requestAnimationFrame(() => {
        setReadyTransition(true);
        rafId = requestAnimationFrame(tick);
      });
    });

    return () => {
      cancelAnimationFrame(initRaf1);
      cancelAnimationFrame(initRaf2);
      cancelAnimationFrame(rafId);
    };
  }, [slides.length]);

  return (
    <section className="hero-section" aria-label="Banner Pilihan">
      <div
        className="hero-carousel"
        id="hero-carousel"
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
          lastFrameRef.current = null;
        }}
      >
        <div
          className="hero-viewport"
          id="hero-viewport"
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest('.hero-arrow')) return;
            pointerStartXRef.current = e.clientX;
            pointerDraggedRef.current = false;
          }}
          onPointerMove={(e) => {
            if (pointerStartXRef.current === null) return;
            if (Math.abs(e.clientX - pointerStartXRef.current) > 10) {
              pointerDraggedRef.current = true;
            }
          }}
          onPointerUp={(e) => {
            if (pointerStartXRef.current === null) return;
            const diff = e.clientX - pointerStartXRef.current;
            if (Math.abs(diff) >= 45) {
              goToHeroSlide(diff < 0 ? heroIndex + 1 : heroIndex - 1);
            }
            pointerStartXRef.current = null;
          }}
          onPointerCancel={() => {
            pointerStartXRef.current = null;
            pointerDraggedRef.current = false;
          }}
        >
          {/* Tampilan loading awal */}
          <div
            className={`hero-loading${loadingHidden ? ' is-hidden' : ''}`}
            id="hero-loading"
            aria-hidden="true"
          >
            {!loadingIconBroken && (
              <img
                src="https://naruto-official.com/about/story/loading.svg"
                width={70}
                height={72.436}
                alt=""
                className="hero-loading__icon"
                onError={() => setLoadingIconBroken(true)}
              />
            )}
            <span className="hero-loading__text">LAGI LOADING ...</span>
          </div>

          {/* Track Slide */}
          <div
            className="hero-track"
            id="hero-track"
            style={{
              transform: `translateX(-${heroIndex * 100}%)`,
              transition: readyTransition ? undefined : 'none',
            }}
            onClick={(e) => {
              if (pointerDraggedRef.current) {
                e.preventDefault();
                pointerDraggedRef.current = false;
              }
            }}
          >
            {slides.map((slide, idx) => {
              const active = idx === heroIndex;
              return (
                <div
                  key={slide.href}
                  className="hero-slide"
                  aria-hidden={!active}
                  inert={!active ? true : undefined}
                >
                  <a
                    className="hero-slide__link"
                    aria-label={slide.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    href={slide.href}
                  >
                    <h2 className="hero-slide__heading">
                      <picture>
                        {slide.mobileImage && (
                          <source
                            srcSet={slide.mobileImage}
                            media="screen and (max-width: 767px)"
                          />
                        )}
                        <img
                          ref={idx === initialIndex ? initialImgRef : undefined}
                          alt={slide.label}
                          className="hero-slide__img"
                          src={slide.desktopImage}
                          onLoad={
                            idx === initialIndex
                              ? () => setLoadingHidden(true)
                              : undefined
                          }
                          onError={
                            idx === initialIndex
                              ? () => setLoadingHidden(true)
                              : undefined
                          }
                        />
                      </picture>
                    </h2>
                  </a>
                </div>
              );
            })}
          </div>

          {/* Tombol Panah */}
          <div className="hero-arrows">
            <button
              type="button"
              className="hero-arrow hero-arrow--prev"
              id="hero-prev"
              aria-label="Balik ke banner sebelumnya"
              onClick={() => goToHeroSlide(heroIndex - 1)}
            >
              {!prevArrowBroken && (
                <img
                  src="https://naruto-official.com/common/banner_arrow_left.svg"
                  alt=""
                  width="100%"
                  height="100%"
                  onError={() => setPrevArrowBroken(true)}
                />
              )}
              <span
                className="hero-arrow__fallback"
                aria-hidden="true"
                style={{ display: prevArrowBroken ? 'block' : 'none' }}
              >
                ‹
              </span>
            </button>

            <button
              type="button"
              className="hero-arrow hero-arrow--next"
              id="hero-next"
              aria-label="Lanjut ke banner berikutnya"
              onClick={() => goToHeroSlide(heroIndex + 1)}
            >
              {!nextArrowBroken && (
                <img
                  src="https://naruto-official.com/common/banner_arrow_right.svg"
                  alt=""
                  width="100%"
                  height="100%"
                  onError={() => setNextArrowBroken(true)}
                />
              )}
              <span
                className="hero-arrow__fallback"
                aria-hidden="true"
                style={{ display: nextArrowBroken ? 'block' : 'none' }}
              >
                ›
              </span>
            </button>
          </div>
        </div>

        {/* Titik Indikator Canvas */}
        <div
          className="hero-dots"
          id="hero-dots"
          role="tablist"
          aria-label="Indikator banner"
        >
          {slides.map((slide, idx) => (
            <button
              key={slide.href}
              type="button"
              className="hero-dot"
              role="tab"
              aria-selected={idx === heroIndex}
              aria-label={`Lihat banner ${slide.label}`}
              onClick={() => goToHeroSlide(idx)}
            >
              <canvas
                width={40}
                height={40}
                aria-hidden="true"
                ref={(el) => {
                  canvasRefs.current[idx] = el;
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
