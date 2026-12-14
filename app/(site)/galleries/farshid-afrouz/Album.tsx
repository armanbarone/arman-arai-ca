"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./album.module.css";

type Photo = { id: number; w: number; h: number; alt: string };
type Chapter = { number: string; title: string; verse: string; photos: Photo[] };
type Slide = { kind: "chapter"; chapter: Chapter; photos: Photo[] } | { kind: "spread"; chapter: Chapter; photos: Photo[] };

const ROOT = "/albums/farshid-afrouz/";
const photo = (id: number, w: number, h: number, alt: string): Photo => ({ id, w, h, alt });

const chapters: Chapter[] = [
  {
    number: "۰۱", title: "پیش از آمدنِ شما",
    verse: "مخملِ سرخ گسترده بود،\nو شمع‌ها، پیش از همه،\nرازِ این شب را می‌دانستند.",
    photos: [
      photo(600, 2000, 1356, "چیدمان سرخ و شمعدان‌های مراسم"),
      photo(599, 1329, 2000, "گل‌ها و شعله‌های روشن روی میز"),
      photo(595, 2000, 1329, "حلقه‌ها میان گل‌ها و پارچهٔ سرخ"),
      photo(594, 2000, 1480, "دو حلقه در قاب طلایی"),
    ],
  },
  {
    number: "۰۲", title: "پیش از «بله»",
    verse: "دکمه‌ای بسته شد،\nدامنی بر زمین لغزید؛\nدل‌ها آرام نبودند، اما لحظه آرام بود.",
    photos: [
      photo(555, 1200, 2000, "فرشید در حال آماده شدن"),
      photo(585, 1329, 2000, "آماده شدن فرشید در کنار خانواده"),
      photo(525, 1329, 2000, "لحظه‌ای از آماده شدن مهمان"),
      photo(547, 2000, 1329, "افروز با لباس عروسی از نمای بالا"),
      photo(546, 1069, 2000, "افروز در آستانهٔ در"),
    ],
  },
  {
    number: "۰۳", title: "آغوشِ خانه",
    verse: "پیش از آن‌که دو دست به هم برسند،\nدست‌های دیگری سال‌ها\nنگه‌شان داشته بودند.",
    photos: [
      photo(592, 1430, 2000, "افروز در کنار یکی از عزیزانش"),
      photo(561, 1482, 2000, "فرشید در کنار خانواده و نور شمع"),
      photo(557, 2000, 1329, "فرشید و افروز در کنار خانواده"),
      photo(563, 2000, 1329, "عکس یادگاری با خانواده پیش از مراسم"),
    ],
  },
  {
    number: "۰۴", title: "پیمان در آتشِ شمع",
    verse: "نامِ یکدیگر را میانِ شعله‌ها گفتند؛\nحلقه‌ها کوچک بودند،\nاما تمامِ جهان در آن‌ها جا شد.",
    photos: [
      photo(476, 2000, 1329, "فرشید و افروز کنار سفرهٔ شمع‌روشن"),
      photo(487, 2000, 1329, "گواهی و امضا کنار سفرهٔ عقد"),
      photo(491, 2000, 1329, "امضای افروز در مراسم"),
      photo(495, 2000, 1329, "بوسهٔ فرشید و افروز"),
      photo(499, 2000, 1329, "رد و بدل کردن حلقه در نور شمع"),
      photo(507, 2000, 1453, "نگاه فرشید و افروز در لحظهٔ پیمان"),
      photo(512, 2000, 1350, "فرشید و افروز پس از مراسم"),
    ],
  },
  {
    number: "۰۵", title: "شب به رقص درآمد",
    verse: "بعد از آن، موسیقی از دیوارها گذشت؛\nهر خنده، شعله‌ای دیگر\nبه خانه افزود.",
    photos: [
      photo(474, 2000, 1683, "رقص فرشید و افروز در میان مهمانان"),
      photo(468, 2000, 1329, "حلقهٔ رقص و شادی مهمانان"),
      photo(463, 2000, 1646, "آغوش و شادی روی زمین رقص"),
      photo(446, 2000, 1329, "به سلامتیِ شب و همراهان"),
      photo(391, 2000, 1642, "رقص افروز با دوستان"),
      photo(358, 1226, 2000, "رقص و خنده در جشن"),
      photo(353, 1329, 2000, "رقص افروز در نور گرم"),
      photo(338, 1477, 2000, "شادی کنار کیک عروسی"),
      photo(331, 1508, 2000, "کیک با جزئیات سرخ و سفید"),
    ],
  },
  {
    number: "۰۶", title: "آنان که شاهد بودند",
    verse: "آهنگ که آهسته شد،\nخانه هنوز با چهره‌های آشنا\nروشن مانده بود.",
    photos: [
      photo(387, 2000, 1338, "فرشید و افروز با اعضای خانواده"),
      photo(363, 2000, 1151, "عکس گروهی خانواده دور سفره"),
      photo(325, 2000, 1329, "عکس یادگاری همهٔ مهمانان"),
      photo(318, 1403, 2000, "آغوش گرم در پایان جشن"),
    ],
  },
  {
    number: "۰۷", title: "وقتی شب، تنها ماند",
    verse: "و آن‌گاه که همه‌چیز به سکوت برگشت،\nآن دو ماندند؛\nو نوری که از نگاهِ هم می‌گرفتند.",
    photos: [
      photo(315, 2000, 1329, "پرترهٔ شبانهٔ فرشید و افروز کنار شمع‌ها"),
      photo(307, 2000, 1329, "دست‌ها و حلقه‌ها در نور شمع"),
      photo(305, 1754, 2000, "نگاه فرشید و افروز در تاریکی"),
      photo(303, 1329, 2000, "پرترهٔ نزدیک فرشید و افروز"),
      photo(301, 1329, 2000, "فرشید و افروز در آخرین قابِ شمع‌روشن"),
    ],
  },
];

const slides: Slide[] = chapters.flatMap((chapter) => {
  const result: Slide[] = [{ kind: "chapter", chapter, photos: [chapter.photos[0]] }];
  for (let i = 1; i < chapter.photos.length; i += 2) {
    result.push({ kind: "spread", chapter, photos: chapter.photos.slice(i, i + 2) });
  }
  return result;
});

export default function Album() {
  const [current, setCurrent] = useState(0);
  const book = useRef<HTMLElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const go = useCallback((step: number) => setCurrent((i) => Math.max(0, Math.min(slides.length - 1, i + step))), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!book.current || event.altKey || event.ctrlKey || event.metaKey) return;
      if ((event.target as HTMLElement).closest("input, textarea, select, [contenteditable=true]")) return;
      const rect = book.current.getBoundingClientRect();
      if (rect.top > innerHeight * .65 || rect.bottom < innerHeight * .35) return;
      if (event.key === "ArrowLeft") { event.preventDefault(); go(1); }
      if (event.key === "ArrowRight") { event.preventDefault(); go(-1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  function onPointerDown(event: React.PointerEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("button, a")) return;
    start.current = { x: event.clientX, y: event.clientY };
  }
  function onPointerUp(event: React.PointerEvent<HTMLElement>) {
    if (!start.current) return;
    const dx = event.clientX - start.current.x;
    const dy = event.clientY - start.current.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) go(dx < 0 ? 1 : -1);
    start.current = null;
  }

  const slide = slides[current];
  return (
    <div className={styles.album} lang="fa" dir="rtl">
      <section className={styles.cover} aria-label="آلبوم فرشید و افروز">
        <Image src={`${ROOT}301.webp`} alt="فرشید و افروز در میان شمع‌ها" fill sizes="100vw" priority className={styles.coverImage} />
        <div className={styles.coverShade} />
        <div className={styles.coverInner}>
          <div className={styles.coverMark}>ARMAN ARAI <span> / </span> WEDDING STORIES</div>
          <span className={styles.fineRule} aria-hidden="true" />
          <p className={styles.kicker}>روایتِ یک شبِ شمع‌روشن</p>
          <h1>فرشید <span>و</span> افروز</h1>
          <p className={styles.coverPoem}>شب از نامِ آن دو روشن شد.</p>
          <a href="#album" className={styles.openBook}>ورق بزنید <span aria-hidden="true">↓</span></a>
        </div>
        <span className={styles.coverIndex} dir="ltr">A LOVE STORY / 21 NOVEMBER</span>
      </section>

      <section
        id="album" ref={book} className={styles.book}
        aria-label="آلبوم ورق‌زدنی"
        onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => { start.current = null; }}
      >
        <div className={styles.bookTop}>
          <span className={styles.bookLabel}>فرشید و افروز <span aria-hidden="true">✦</span> ۲۱ نوامبر</span>
          <span className={styles.bookBrand} dir="ltr">ARMAN ARAI / 001</span>
        </div>

        <div className={styles.stage} key={current} aria-live="polite" aria-atomic="true">
          {slide.kind === "chapter" ? (
            <div className={styles.chapterSlide}>
              <Image src={`${ROOT}${slide.photos[0].id}.webp`} alt={slide.photos[0].alt} fill sizes="100vw" className={styles.chapterImage} priority={current === 0} />
              <div className={styles.chapterShade} />
              <div className={styles.chapterCopy}>
                <span className={styles.chapterNo}>فصل {slide.chapter.number} <i /> یک شب، هفت پرده</span>
                <h2>{slide.chapter.title}</h2>
                <p>{slide.chapter.verse}</p>
              </div>
              <span className={styles.chapterCorner} aria-hidden="true">{slide.chapter.number}</span>
            </div>
          ) : (
            <div className={`${styles.spread} ${slide.photos.length === 1 ? styles.single : ""}`}>
              {slide.photos.map((p, i) => (
                <figure className={styles.photoFrame} key={p.id}>
                  <Image src={`${ROOT}${p.id}.webp`} alt={p.alt} width={p.w} height={p.h} sizes={slide.photos.length === 1 ? "(max-width: 800px) 96vw, 80vw" : "(max-width: 800px) 92vw, 45vw"} className={styles.photo} />
                  <figcaption dir="ltr">F & A <span>·</span> {String(p.id).padStart(3, "0")}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>

        <div className={styles.controls}>
          <button type="button" className={styles.arrow} onClick={() => go(-1)} disabled={current === 0} aria-label="صفحهٔ قبل">→</button>
          <div className={styles.progress}>
            <span className={styles.progressLine} aria-hidden="true"><span style={{ width: `${((current + 1) / slides.length) * 100}%` }} /></span>
            <span className={styles.progressNumber} dir="ltr">{String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
            <span className={styles.progressChapter}>{slide.chapter.title}</span>
          </div>
          <button type="button" className={styles.arrow} onClick={() => go(1)} disabled={current === slides.length - 1} aria-label="صفحهٔ بعد">←</button>
        </div>
        <p className={styles.hint}>برای ورق زدن، بکشید یا از پیکان‌ها استفاده کنید.</p>
      </section>

      <div className={styles.lastLine}>
        <span aria-hidden="true">✦</span>
        <p>شمع‌ها تمام شدند؛<br />اما شب، هنوز به نامِ آن دو می‌سوخت.</p>
        <small dir="ltr">PHOTOGRAPHED BY ARMAN ARAI</small>
      </div>
    </div>
  );
}
