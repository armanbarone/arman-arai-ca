"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CHAPTERS,
  COVER_PHOTO,
  SPREADS,
  firstSpreadIndexForChapter,
  type AlbumSpread,
  type CuratedFrame,
} from "./album-data";
import {
  ALL_PHOTOS,
  downloadFilename,
  downloadRouteUrl,
  r2OriginalUrl,
  type AlbumPhoto,
} from "./photos";
import styles from "./book.module.css";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

function toPersianNumber(n: number): string {
  return String(n)
    .padStart(2, "0")
    .replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

function Plate({
  frame,
  priority = false,
  sizes = "(max-width: 860px) 92vw, 44vw",
  stagger,
  couplet,
  onDownload,
}: {
  frame: CuratedFrame;
  priority?: boolean;
  sizes?: string;
  stagger?: "high" | "low";
  couplet?: string;
  onDownload: (photo: AlbumPhoto) => void;
}) {
  const { photo, alt, caption } = frame;
  const href = downloadRouteUrl(photo.slug);
  const filename = downloadFilename(photo);

  const staggerClass =
    stagger === "high"
      ? styles.staggerHigh
      : stagger === "low"
        ? styles.staggerLow
        : "";

  return (
    <div className={`${styles.plateWrap} ${staggerClass}`}>
      <div className={styles.plateSlot}>
        <a
          href={href}
          download={filename}
          className={styles.plateLink}
          aria-label={`دریافت نسخهٔ اصلی عکس: ${alt}`}
          title="برای دریافت فایل اصلی با کیفیت کامل کلیک کنید"
          onClick={() => onDownload(photo)}
        >
          <Image
            src={r2OriginalUrl(photo.file)}
            alt={alt}
            width={photo.w}
            height={photo.h}
            sizes={sizes}
            quality={88}
            priority={priority}
            className={styles.plateImg}
          />
          <span className={styles.downloadBadge} aria-hidden="true">
            <span>↓</span>
            <span>دریافت نسخهٔ اصلی</span>
          </span>
        </a>
      </div>
      {caption && (
        <div className={styles.plateCaption}>
          <span>{caption}</span>
          <span className={styles.plateCaptionBtn} aria-hidden="true">
            · ↓ اصلی
          </span>
        </div>
      )}
      {couplet && <p className={styles.inlineCouplet}>{couplet}</p>}
    </div>
  );
}

function renderRightPage(
  spread: AlbumSpread,
  spreadIndex: number,
  onDownload: (photo: AlbumPhoto) => void,
) {
  const chapter = CHAPTERS[spread.chapterIndex];

  switch (spread.kind) {
    case "prelude":
      return (
        <div className={styles.poemFolio}>
          <span className={styles.folioOrder}>{spread.kicker}</span>
          <span className={styles.folioOrnament} aria-hidden="true">
            <i />✦<i />
          </span>
          <h2 className={styles.poemHeading}>{spread.heading}</h2>
          <p className={styles.poemVerse}>{spread.poem}</p>
          <span className={styles.folioSignature} dir="ltr">
            FARSHID &amp; AFROUZ · 21 NOVEMBER
          </span>
        </div>
      );

    case "chapter":
      return (
        <div className={styles.poemFolio}>
          <span className={styles.folioOrder}>
            {chapter.orderWord} · {chapter.numeral}
          </span>
          <span className={styles.folioOrnament} aria-hidden="true">
            <i />✦<i />
          </span>
          <h2 className={styles.poemHeading}>{chapter.title}</h2>
          <p className={styles.poemVerse}>{chapter.poem}</p>
          <span className={styles.folioTime}>{chapter.timeRange}</span>
        </div>
      );

    case "feature-verse":
      return (
        <div className={styles.poemFolio}>
          <span className={styles.folioOrder}>{spread.kicker}</span>
          <span className={styles.folioOrnament} aria-hidden="true">
            <i />✦<i />
          </span>
          <p className={styles.poemVerse}>{spread.couplet}</p>
          <span className={styles.folioSignature} dir="ltr">
            CANDLELIGHT ARCHIVE
          </span>
        </div>
      );

    case "diptych":
      return (
        <Plate
          frame={spread.right}
          priority={spreadIndex <= 1}
          onDownload={onDownload}
        />
      );

    case "staggered":
      return (
        <Plate
          frame={spread.right}
          stagger="high"
          onDownload={onDownload}
        />
      );

    case "mixed":
      return <Plate frame={spread.right} onDownload={onDownload} />;

    case "trio":
      return <Plate frame={spread.anchor} onDownload={onDownload} />;

    case "colophon":
      return <Plate frame={spread.plate} onDownload={onDownload} />;
  }
}

function renderLeftPage(
  spread: AlbumSpread,
  spreadIndex: number,
  onDownload: (photo: AlbumPhoto) => void,
) {
  switch (spread.kind) {
    case "prelude":
      return (
        <Plate
          frame={spread.plate}
          priority={spreadIndex === 0}
          onDownload={onDownload}
        />
      );

    case "chapter":
      return (
        <Plate
          frame={spread.plate}
          priority={spreadIndex <= 1}
          onDownload={onDownload}
        />
      );

    case "feature-verse":
      return <Plate frame={spread.plate} onDownload={onDownload} />;

    case "diptych":
      return <Plate frame={spread.left} onDownload={onDownload} />;

    case "staggered":
      return (
        <Plate
          frame={spread.left}
          stagger="low"
          onDownload={onDownload}
        />
      );

    case "mixed":
      return (
        <Plate
          frame={spread.left}
          couplet={spread.couplet}
          onDownload={onDownload}
        />
      );

    case "trio":
      return (
        <div className={styles.trioStack}>
          <Plate
            frame={spread.top}
            sizes="(max-width: 860px) 88vw, 34vw"
            onDownload={onDownload}
          />
          <Plate
            frame={spread.bottom}
            sizes="(max-width: 860px) 88vw, 34vw"
            onDownload={onDownload}
          />
        </div>
      );

    case "colophon":
      return (
        <div className={styles.poemFolio}>
          <span className={styles.folioOrder}>پایانِ دفتر</span>
          <span className={styles.folioOrnament} aria-hidden="true">
            <i />✦<i />
          </span>
          <p className={styles.poemVerse}>{spread.poem}</p>
          <span className={styles.folioSignature} dir="ltr">
            PHOTOGRAPHED BY ARMAN ARAI
          </span>
        </div>
      );
  }
}

function spreadPhotos(spread: AlbumSpread): AlbumPhoto[] {
  switch (spread.kind) {
    case "prelude":
    case "chapter":
    case "feature-verse":
    case "colophon":
      return [spread.plate.photo];
    case "diptych":
    case "staggered":
    case "mixed":
      return [spread.right.photo, spread.left.photo];
    case "trio":
      return [spread.anchor.photo, spread.top.photo, spread.bottom.photo];
  }
}

export default function WeddingBook() {
  // Single unified page index (0 .. SPREADS.length*2 - 1):
  // Desktop steps by 2 (one full 2-page spread); mobile steps by 1 (right folio, then left folio).
  const [pageIdx, setPageIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [turning, setTurning] = useState<"next" | "prev" | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [archiveChapter, setArchiveChapter] = useState<number | "all">("all");

  const bookRef = useRef<HTMLElement>(null);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const suppressNextClick = useRef(false);
  const turnTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const sync = () => {
      setIsMobile(mq.matches);
      if (!mq.matches) {
        setPageIdx((p) => Math.floor(p / 2) * 2);
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    return () => {
      if (turnTimer.current) clearTimeout(turnTimer.current);
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const showDownloadToast = useCallback((photo: AlbumPhoto) => {
    const label = downloadFilename(photo);
    setToast(`در حال دریافت نسخهٔ اصلی (${label})`);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const jumpToPage = useCallback(
    (targetPage: number, direction: "next" | "prev") => {
      if (turning) return;
      const maxPage = SPREADS.length * 2 - (isMobile ? 1 : 2);
      const clamped = Math.max(0, Math.min(maxPage, targetPage));
      const normalized = isMobile ? clamped : Math.floor(clamped / 2) * 2;
      if (normalized === pageIdx) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setPageIdx(normalized);
        return;
      }

      setTurning(direction);
      turnTimer.current = setTimeout(() => {
        setPageIdx(normalized);
        setTurning(null);
      }, 270);
    },
    [isMobile, pageIdx, turning],
  );

  const stepPage = useCallback(
    (delta: 1 | -1) => {
      const step = isMobile ? 1 : 2;
      jumpToPage(pageIdx + delta * step, delta === 1 ? "next" : "prev");
    },
    [isMobile, jumpToPage, pageIdx],
  );

  // Keyboard navigation in natural Persian RTL direction:
  // ArrowLeft advances forward through the Persian book; ArrowRight turns back.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const el = bookRef.current;
      if (!el || event.altKey || event.ctrlKey || event.metaKey) return;
      if (
        (event.target as HTMLElement)?.closest(
          "input, textarea, select, [contenteditable=true]",
        )
      ) {
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.72 || rect.bottom < window.innerHeight * 0.25) {
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepPage(1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepPage(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stepPage]);

  const spreadIndex = Math.floor(pageIdx / 2);
  const spread = SPREADS[spreadIndex];
  const activeChapter = CHAPTERS[spread.chapterIndex];
  const mobileSide = pageIdx % 2 === 0 ? "right" : "left";

  // Preload adjacent spread images through Cloudflare Image Transformations so page turns feel instantaneous.
  useEffect(() => {
    const upcoming = [SPREADS[spreadIndex + 1], SPREADS[spreadIndex + 2]].filter(Boolean);
    for (const nextSpread of upcoming) {
      for (const photo of spreadPhotos(nextSpread)) {
        const img = new window.Image();
        img.src = `https://cdn.armanarai.ca/cdn-cgi/image/format=auto,quality=88,width=1200,fit=scale-down/galleries/farshid-afrouz/originals/${encodeURIComponent(photo.file)}`;
      }
    }
  }, [spreadIndex]);

  const currentStep = isMobile ? pageIdx + 1 : spreadIndex + 1;
  const totalSteps = isMobile ? SPREADS.length * 2 : SPREADS.length;
  const progressRatio = (currentStep - 1) / Math.max(1, totalSteps - 1);

  // Dynamic stacked page thickness on the outer edges of the open physical book
  const rightStackPx = Math.round(4 + progressRatio * 14);
  const leftStackPx = Math.round(18 - progressRatio * 14);

  const archivePhotos = useMemo(() => {
    if (archiveChapter === "all") return ALL_PHOTOS;
    return ALL_PHOTOS.filter((p) => p.ch === archiveChapter);
  }, [archiveChapter]);

  function onPointerDown(event: React.PointerEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("button")) return;
    dragStart.current = { x: event.clientX, y: event.clientY };
  }

  function onPointerUp(event: React.PointerEvent<HTMLElement>) {
    if (!dragStart.current) return;
    const dx = event.clientX - dragStart.current.x;
    const dy = event.clientY - dragStart.current.y;
    dragStart.current = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.25) return;

    suppressNextClick.current = true;
    // In RTL book reading: swiping right-to-left (dx < 0) or left-to-right (dx > 0):
    // Swiping left (dx < 0) advances forward, swiping right (dx > 0) turns back.
    stepPage(dx < 0 ? 1 : -1);
    window.setTimeout(() => {
      suppressNextClick.current = false;
    }, 180);
  }

  return (
    <div
      className={styles.albumRoot}
      lang="fa"
      dir="rtl"
      data-allow-download="true"
    >
      {/* ── HARDCOVER CLOSED BOOK HERO ── */}
      <section
        className={styles.coverStage}
        aria-label="جلد آلبوم عروسی فرشید و افروز"
      >
        <div className={styles.studioMark} dir="ltr">
          ARMAN ARAI <span>/</span> HEIRLOOM ALBUM
        </div>

        <div className={styles.closedBookWrap}>
          <div className={styles.closedBook}>
            <p className={styles.coverKicker}>شبِ وصال · بیست‌ویکمِ نوامبر</p>

            <a
              href={downloadRouteUrl(COVER_PHOTO.photo.slug)}
              download={downloadFilename(COVER_PHOTO.photo)}
              className={styles.coverCameo}
              aria-label="دریافت نسخهٔ اصلی عکسِ جلد آلبوم"
              title="برای دریافت فایل اصلی با کیفیت کامل کلیک کنید"
              onClick={() => showDownloadToast(COVER_PHOTO.photo)}
            >
              <Image
                src={r2OriginalUrl(COVER_PHOTO.photo.file)}
                alt={COVER_PHOTO.alt}
                width={COVER_PHOTO.photo.w}
                height={COVER_PHOTO.photo.h}
                sizes="(max-width: 860px) 220px, 260px"
                quality={90}
                priority
                className={styles.coverCameoImg}
              />
              <span className={styles.downloadBadge} aria-hidden="true">
                ↓ اصل
              </span>
            </a>

            <h1 className={styles.coverTitle}>
              فرشید <span>و</span> افروز
            </h1>

            <p className={styles.coverEpigraph}>
              {"شمع‌ها را برفروزید که شب، بویِ وصالِ یار دارد\nاین دو دل را زیرِ این سقف، آسمان هم یادگار دارد"}
            </p>

            <span className={styles.coverRule} aria-hidden="true" />
            <span className={styles.coverDateLatin} dir="ltr">
              A CANDLELIT LOVE STORY · SEVEN ACTS
            </span>
          </div>
        </div>

        <div className={styles.coverActions}>
          <a href="#heirloom-book" className={styles.openAlbumBtn}>
            <span>گشودنِ آلبوم</span>
            <span aria-hidden="true">↓</span>
          </a>
          <p className={styles.coverHint}>
            برای دریافت نسخهٔ اصلی و بدون کاهش کیفیت، روی هر عکس کلیک کنید
          </p>
        </div>
      </section>

      {/* ── OPEN LAY-FLAT HEIRLOOM WEDDING ALBUM ── */}
      <section
        id="heirloom-book"
        ref={bookRef}
        className={styles.bookSection}
        aria-label="آلبوم ورق‌زدنی فرشید و افروز"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          dragStart.current = null;
        }}
        onClickCapture={(event) => {
          if (
            suppressNextClick.current &&
            (event.target as HTMLElement).closest("a")
          ) {
            event.preventDefault();
          }
        }}
      >
        {/* Chapter Bookmark Ribbon */}
        <nav className={styles.chapterRibbon} aria-label="فهرست پرده‌های آلبوم">
          {CHAPTERS.map((ch) => {
            const targetSpread = firstSpreadIndexForChapter(ch.index);
            const isActive =
              spread.kind !== "prelude" && spread.chapterIndex === ch.index;
            return (
              <button
                key={ch.index}
                type="button"
                className={`${styles.chapterTab} ${isActive ? styles.chapterTabActive : ""}`}
                onClick={() =>
                  jumpToPage(
                    targetSpread * 2,
                    targetSpread >= spreadIndex ? "next" : "prev",
                  )
                }
              >
                <span className={styles.chapterTabNum}>{ch.numeral}</span>
                <span>{ch.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Physical Hardcover Overhang + Open Spread */}
        <div className={styles.bookCase}>
          <div className={styles.openSpreadShell}>
            {/* Right stacked paper edge (RTL: pages already read) */}
            <div
              className={styles.pageEdgeRight}
              style={{ width: `${rightStackPx}px` }}
              aria-hidden="true"
            />

            <div
              className={styles.bookStage}
              data-mobile-side={mobileSide}
              aria-live="polite"
            >
              {/* RIGHT PAGE (Read first in Persian RTL) */}
              <div
                className={`${styles.page} ${styles.rightPage} ${styles.spreadFade}`}
                key={`r-${spread.id}`}
              >
                <div className={styles.pageHead}>
                  <span>فرشید و افروز</span>
                  <span className={styles.pageHeadLatin} dir="ltr">
                    21 NOV · CANDLELIGHT
                  </span>
                </div>
                {renderRightPage(spread, spreadIndex, showDownloadToast)}
                <span className={styles.folioNum}>
                  {toPersianNumber(spreadIndex * 2 + 1)}
                </span>
              </div>

              {/* LEFT PAGE (Read second in Persian RTL) */}
              <div
                className={`${styles.page} ${styles.leftPage} ${styles.spreadFade}`}
                key={`l-${spread.id}`}
              >
                <div className={styles.pageHead}>
                  <span>
                    {spread.kind === "prelude"
                      ? "پیش‌درآمد"
                      : `${activeChapter.orderWord} · ${activeChapter.title}`}
                  </span>
                  <span className={styles.pageHeadLatin} dir="ltr">
                    ARMAN ARAI
                  </span>
                </div>
                {renderLeftPage(spread, spreadIndex, showDownloadToast)}
                <span className={styles.folioNum}>
                  {toPersianNumber(spreadIndex * 2 + 2)}
                </span>
              </div>

              {/* Lay-flat center bookbinding gutter */}
              <div className={styles.spineGutter} aria-hidden="true" />

              {/* 3D Turning Page Leaf */}
              {turning && (
                <div
                  className={`${styles.turnLeaf} ${turning === "next" ? styles.turnLeafNext : styles.turnLeafPrev}`}
                  aria-hidden="true"
                />
              )}
            </div>

            {/* Left stacked paper edge (RTL: pages remaining) */}
            <div
              className={styles.pageEdgeLeft}
              style={{ width: `${leftStackPx}px` }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Navigation Controls */}
        <div className={styles.controlsBar}>
          <button
            type="button"
            className={styles.turnBtn}
            onClick={() => stepPage(-1)}
            disabled={currentStep <= 1 || Boolean(turning)}
            aria-label="صفحهٔ پیشین"
          >
            <span aria-hidden="true">→</span>
            <span className={styles.turnBtnText}>صفحهٔ پیشین</span>
          </button>

          <div className={styles.turnCounter}>
            <span className={styles.turnNumbers} dir="ltr">
              {String(currentStep).padStart(2, "0")} /{" "}
              {String(totalSteps).padStart(2, "0")}
            </span>
            <span className={styles.turnChapterTitle}>
              {spread.kind === "prelude" ? "پیش‌درآمدِ شب" : activeChapter.title}
            </span>
          </div>

          <button
            type="button"
            className={styles.turnBtn}
            onClick={() => stepPage(1)}
            disabled={currentStep >= totalSteps || Boolean(turning)}
            aria-label="صفحهٔ بعدی"
          >
            <span className={styles.turnBtnText}>صفحهٔ بعدی</span>
            <span aria-hidden="true">←</span>
          </button>
        </div>

        <div className={styles.progressTrack} aria-hidden="true">
          <div
            className={styles.progressFill}
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>

        <p className={styles.bookInstruction}>
          ورق بزنید (با کلیدهای جهت‌نما یا کشیدن صفحه) · روی هر تصویر کلیک کنید تا نسخهٔ اصلی با کیفیت کامل ذخیره شود
        </p>
      </section>

      {/* ── FULL NIGHT ARCHIVE (ALL 301 UNCROPPED ORIGINALS ON R2) ── */}
      <section
        className={styles.archiveSection}
        aria-label="گنجینهٔ کامل عکس‌های شب"
      >
        <div className={styles.archiveHeader}>
          <p className={styles.archiveEyebrow}>
            بایگانی کاملِ شب · ۳۰۱ فایلِ اصلی
          </p>
          <h2 className={styles.archiveHeading}>گنجینهٔ کاملِ فرشید و افروز</h2>
          <p className={styles.archiveLead}>
            علاوه بر برگ‌های برگزیدهٔ آلبوم، تمام ۳۰۱ عکسِ این شب به ترتیبِ
            زمانیِ مراسم در این بخش در دسترس است. هر عکس را بدون هیچ برش یا
            کاهشِ کیفیت، مستقیماً با کلیک ذخیره کنید.
          </p>
          <button
            type="button"
            className={styles.archiveToggleBtn}
            onClick={() => setArchiveOpen((open) => !open)}
            aria-expanded={archiveOpen}
          >
            <span>
              {archiveOpen
                ? "بستنِ گنجینهٔ کامل"
                : "گشودنِ همهٔ ۳۰۱ عکس با کیفیت اصلی"}
            </span>
            <span aria-hidden="true">{archiveOpen ? "↑" : "↓"}</span>
          </button>
        </div>

        {archiveOpen && (
          <>
            <div
              className={styles.archiveFilters}
              role="tablist"
              aria-label="فیلتر بر اساس پرده"
            >
              <button
                type="button"
                role="tab"
                aria-selected={archiveChapter === "all"}
                className={`${styles.chapterTab} ${archiveChapter === "all" ? styles.chapterTabActive : ""}`}
                onClick={() => setArchiveChapter("all")}
              >
                همه ({toPersianNumber(ALL_PHOTOS.length)})
              </button>
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.index}
                  type="button"
                  role="tab"
                  aria-selected={archiveChapter === ch.index}
                  className={`${styles.chapterTab} ${archiveChapter === ch.index ? styles.chapterTabActive : ""}`}
                  onClick={() => setArchiveChapter(ch.index)}
                >
                  <span className={styles.chapterTabNum}>{ch.numeral}</span>
                  <span>{ch.shortLabel}</span>
                </button>
              ))}
            </div>

            <div className={styles.archiveGrid}>
              {archivePhotos.map((photo) => {
                const ch = CHAPTERS[photo.ch];
                return (
                  <a
                    key={photo.slug}
                    href={downloadRouteUrl(photo.slug)}
                    download={downloadFilename(photo)}
                    className={styles.archiveCard}
                    aria-label={`دریافت نسخهٔ اصلی قاب ${photo.slug}`}
                    onClick={() => showDownloadToast(photo)}
                  >
                    <Image
                      src={r2OriginalUrl(photo.file)}
                      alt={`فرشید و افروز — ${ch.title} — قاب ${photo.slug}`}
                      width={photo.w}
                      height={photo.h}
                      sizes="(max-width: 720px) 46vw, 24vw"
                      quality={84}
                      loading="lazy"
                      className={styles.archiveImg}
                    />
                    <div className={styles.archiveCardMeta}>
                      <span>{ch.shortLabel}</span>
                      <span>↓ دریافت اصلی</span>
                    </div>
                  </a>
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* ── CLOSING EPILOGUE ── */}
      <footer className={styles.footerVerse}>
        <span className={styles.folioOrnament} aria-hidden="true">
          <i />✦<i />
        </span>
        <p>
          شمع‌ها تا آخرین قطره سوختند؛
          <br />
          اما شب، هنوز به نامِ فرشید و افروز روشن است.
        </p>
        <small dir="ltr">ARMAN ARAI · CANDLELIT WEDDING ARCHIVE</small>
      </footer>

      {toast && (
        <div className={styles.toast} role="status" aria-live="polite">
          <span aria-hidden="true">↓</span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
