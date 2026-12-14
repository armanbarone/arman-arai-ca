"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { chapters, type Chapter, type Photo } from "./album-data";
import styles from "./book.module.css";

type Spread =
  | { kind: "chapter"; chapter: Chapter; photos: [Photo] }
  | { kind: "photographs"; chapter: Chapter; photos: Photo[] };

const CDN = "https://cdn.armanarai.ca/galleries/farshid-afrouz/originals";
const original = (id: number) => `${CDN}/Wedding%20Pic-${id}.jpg`;
const preview = (id: number) => `/albums/farshid-afrouz/${id}.webp`;
const download = (id: number) => `/galleries/farshid-afrouz/download/${id}`;

const spreads: Spread[] = chapters.flatMap((chapter) => {
  const result: Spread[] = [{ kind: "chapter", chapter, photos: [chapter.photos[0]] }];
  for (let i = 1; i < chapter.photos.length; i += 2) {
    result.push({ kind: "photographs", chapter, photos: chapter.photos.slice(i, i + 2) });
  }
  return result;
});

// The branch preview can use the old web assets until the original JPEGs are
// uploaded to R2. In production, the R2 request succeeds and this is unused.
function AlbumImage({ photo, fill = false, priority = false, sizes, className }: {
  photo: Photo; fill?: boolean; priority?: boolean; sizes: string; className: string;
}) {
  const [usePreview, setUsePreview] = useState(false);
  return fill ? (
    <Image src={usePreview ? preview(photo.id) : original(photo.id)} alt={photo.alt} fill
      sizes={sizes} quality={90} priority={priority} className={className}
      onError={() => setUsePreview(true)} />
  ) : (
    <Image src={usePreview ? preview(photo.id) : original(photo.id)} alt={photo.alt}
      width={photo.w} height={photo.h} sizes={sizes} quality={90} className={className}
      onError={() => setUsePreview(true)} />
  );
}

function Print({ photo, chapter, priority = false }: { photo: Photo; chapter: Chapter; priority?: boolean }) {
  return (
    <a className={styles.print} href={download(photo.id)} aria-label={`دریافت عکس اصلی: ${photo.alt}`} title="دریافت عکس با کیفیت اصلی">
      <span className={styles.printMat}>
        <AlbumImage photo={photo} sizes="(max-width: 760px) 94vw, 48vw" className={styles.printImage} priority={priority} />
      </span>
      <span className={styles.printFooter}>
        <span>{chapter.number} / فرشید و افروز</span>
        <span className={styles.download}>دریافت عکس اصلی ↓</span>
      </span>
    </a>
  );
}

export default function Book() {
  const [page, setPage] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [turn, setTurn] = useState<"next" | "previous" | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bookRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const update = () => {
      setMobile(mq.matches);
      if (!mq.matches) setPage((p) => Math.floor(p / 2) * 2);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const advance = useCallback((direction: 1 | -1) => {
    if (turn) return;
    const step = mobile ? 1 : 2;
    const max = spreads.length * 2 - (mobile ? 1 : 2);
    const next = Math.max(0, Math.min(max, page + step * direction));
    if (next === page) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPage(next);
      return;
    }
    setTurn(direction === 1 ? "next" : "previous");
    timer.current = setTimeout(() => { setPage(next); setTurn(null); }, 350);
  }, [mobile, page, turn]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const el = bookRef.current;
      if (!el || (event.target as HTMLElement).closest("input, textarea, select, [contenteditable=true]")) return;
      const box = el.getBoundingClientRect();
      if (box.top > innerHeight * .7 || box.bottom < innerHeight * .3) return;
      if (event.key === "ArrowLeft") { event.preventDefault(); advance(1); }
      if (event.key === "ArrowRight") { event.preventDefault(); advance(-1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance]);

  const spreadIndex = Math.floor(page / 2);
  const spread = spreads[spreadIndex];
  const side = page % 2 === 0 ? "right" : "left";
  const pageNumber = mobile ? page + 1 : spreadIndex + 1;
  const total = mobile ? spreads.length * 2 : spreads.length;

  function onPointerUp(event: React.PointerEvent<HTMLElement>) {
    if (!start.current) return;
    const dx = event.clientX - start.current.x;
    const dy = event.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
    suppressClick.current = true;
    advance(dx < 0 ? 1 : -1);
    window.setTimeout(() => { suppressClick.current = false; }, 150);
  }

  return (
    <div className={styles.album} lang="fa" dir="rtl">
      <section className={styles.intro} aria-label="جلد آلبوم فرشید و افروز">
        <div className={styles.introTop}>ARMAN ARAI <span>✦</span> WEDDING STORIES</div>
        <a className={styles.closedBook} href={download(301)} aria-label="دریافت عکس اصلیِ جلد آلبوم" title="دریافت عکس اصلی">
          <div className={styles.coverPhoto}>
            <AlbumImage photo={chapters[6].photos[4]} fill priority sizes="(max-width: 760px) 82vw, 440px" className={styles.coverImage} />
          </div>
          <div className={styles.coverText}>
            <span>یک شب، هفت پرده</span>
            <h1>فرشید<br /><i>و</i> افروز</h1>
            <small dir="ltr">21 NOVEMBER · A CANDLELIT WEDDING</small>
          </div>
          <div className={styles.coverEdge} aria-hidden="true" />
        </a>
        <a className={styles.open} href="#book">ورق زدنِ آلبوم <span aria-hidden="true">↓</span></a>
      </section>

      <section className={styles.bookSection} id="book" ref={bookRef}
        aria-label="آلبوم ورق‌زدنی فرشید و افروز"
        onPointerDown={(e) => { start.current = { x: e.clientX, y: e.clientY }; }}
        onPointerUp={onPointerUp} onPointerCancel={() => { start.current = null; }}
        onClickCapture={(e) => { if (suppressClick.current && (e.target as HTMLElement).closest("a")) e.preventDefault(); }}>
        <div className={styles.bookHeader}><span>فرشید و افروز</span><span>۲۱ نوامبر <b>✦</b> {spread.chapter.title}</span></div>
        <div className={`${styles.bookBody} ${turn ? styles[turn] : ""}`} data-side={side} key={spreadIndex}>
          <div className={`${styles.page} ${styles.leftPage}`}>
            {spread.kind === "chapter" ? (
              <Print photo={spread.photos[0]} chapter={spread.chapter} priority={spreadIndex === 0} />
            ) : spread.photos.length > 1 ? (
              <Print photo={spread.photos[1]} chapter={spread.chapter} />
            ) : spread.photos[0].w > spread.photos[0].h ? (
              <div className={styles.paperAside}><span>✦</span><p>هر قاب، تکه‌ای از آن شب.</p></div>
            ) : (
              <div className={styles.paperAside}><span>✦</span><p>آن‌چه از شب ماند،<br />در نگاهِ آنان بود.</p></div>
            )}
            <span className={styles.folio} dir="ltr">{String(spreadIndex * 2 + 2).padStart(2, "0")}</span>
          </div>
          <div className={`${styles.page} ${styles.rightPage}`}>
            {spread.kind === "chapter" ? (
              <div className={styles.poemPage}>
                <span className={styles.chapterNumber}>پردهٔ {spread.chapter.number}</span>
                <span className={styles.ornament}>✦</span>
                <h2>{spread.chapter.title}</h2>
                <p>{spread.chapter.verse}</p>
                <span className={styles.signature}>FARSHID &amp; AFROUZ</span>
              </div>
            ) : (
              <Print photo={spread.photos[0]} chapter={spread.chapter} />
            )}
            <span className={styles.folio} dir="ltr">{String(spreadIndex * 2 + 1).padStart(2, "0")}</span>
          </div>
          <div className={styles.spine} aria-hidden="true" />
        </div>
        <div className={styles.controls}>
          <button type="button" onClick={() => advance(-1)} disabled={pageNumber === 1 || !!turn} aria-label="صفحهٔ پیشین">→ <span>پیشین</span></button>
          <div className={styles.counter} aria-live="polite"><span dir="ltr">{String(pageNumber).padStart(2, "0")} / {String(total).padStart(2, "0")}</span><i /><small>{spread.chapter.title}</small></div>
          <button type="button" onClick={() => advance(1)} disabled={pageNumber === total || !!turn} aria-label="صفحهٔ بعدی"><span>بعدی</span> ←</button>
        </div>
        <p className={styles.instruction}>صفحه را ورق بزنید؛ برای دریافت نسخهٔ اصلی، روی هر عکس بزنید.</p>
      </section>
      <footer className={styles.epilogue}><span>✦</span><p>شمع‌ها تمام شدند؛<br />اما شب، هنوز به نامِ آن دو می‌سوخت.</p><small dir="ltr">PHOTOGRAPHED BY ARMAN ARAI</small></footer>
    </div>
  );
}
