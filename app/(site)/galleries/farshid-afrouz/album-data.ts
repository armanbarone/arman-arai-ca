import { PHOTO_BY_SLUG, type AlbumPhoto } from "./photos";

export type ChapterMeta = {
  index: number;
  numeral: string;
  orderWord: string;
  shortLabel: string;
  title: string;
  timeRange: string;
  poem: string;
};

export type CuratedFrame = {
  photo: AlbumPhoto;
  alt: string;
  caption?: string;
};

export type AlbumSpread =
  | {
      id: string;
      kind: "prelude";
      chapterIndex: number;
      kicker: string;
      heading: string;
      poem: string;
      plate: CuratedFrame;
    }
  | {
      id: string;
      kind: "chapter";
      chapterIndex: number;
      plate: CuratedFrame;
    }
  | {
      id: string;
      kind: "diptych";
      chapterIndex: number;
      right: CuratedFrame;
      left: CuratedFrame;
    }
  | {
      id: string;
      kind: "staggered";
      chapterIndex: number;
      right: CuratedFrame;
      left: CuratedFrame;
    }
  | {
      id: string;
      kind: "mixed";
      chapterIndex: number;
      right: CuratedFrame;
      left: CuratedFrame;
      couplet?: string;
    }
  | {
      id: string;
      kind: "trio";
      chapterIndex: number;
      anchor: CuratedFrame;
      top: CuratedFrame;
      bottom: CuratedFrame;
    }
  | {
      id: string;
      kind: "feature-verse";
      chapterIndex: number;
      couplet: string;
      kicker: string;
      plate: CuratedFrame;
    }
  | {
      id: string;
      kind: "colophon";
      chapterIndex: number;
      plate: CuratedFrame;
      poem: string;
    };

function frame(slug: string, alt: string, caption?: string): CuratedFrame {
  const photo = PHOTO_BY_SLUG[slug];
  if (!photo) {
    throw new Error(`Missing photo metadata for slug "${slug}"`);
  }
  return { photo, alt, caption };
}

export const COVER_PHOTO = frame(
  "extra-edit-0",
  "فرشید و افروز در پرتوِ گرمِ شمع‌های نیمه‌شب",
  "در پرتوِ شمع",
);

export const CHAPTERS: readonly ChapterMeta[] = [
  {
    index: 0,
    numeral: "۰۱",
    orderWord: "پردهٔ نخست",
    shortLabel: "آیینِ شمع",
    title: "آیینِ شمع و مخمل",
    timeRange: "۱۵:۴۱ تا ۱۶:۱۲",
    poem:
      "مخملِ سرخ گستردند و شمعِ شب برافروختند،\n" +
      "در سکوتِ آینه، عطرِ انار و گل دوختند؛\n" +
      "دو حلقه در قابِ زر، آرام و بی‌صدا،\n" +
      "پیش از آمدنِ عاشقان، عهدِ عشق آموختند.",
  },
  {
    index: 1,
    numeral: "۰۲",
    orderWord: "پردهٔ دوم",
    shortLabel: "پیش از دیدار",
    title: "پیش از دیدار",
    timeRange: "۱۶:۲۷ تا ۱۸:۰۸",
    poem:
      "دکمه‌ای بسته شد و دامنِ سپید بر پله لغزید،\n" +
      "در هیاهویِ نفس‌ها، لحظه‌ای آرام و شکیب رسید؛\n" +
      "نگاهی از پشتِ شاخهٔ باران‌خورده، لبخندی در سیاه‌وسفید،\n" +
      "دل می‌تپید، اما شب از همین نگاه، جان گرفت و دمید.",
  },
  {
    index: 2,
    numeral: "۰۳",
    orderWord: "پردهٔ سوم",
    shortLabel: "سایهٔ خانه",
    title: "سایهٔ خانه",
    timeRange: "۱۶:۴۶ تا ۱۷:۱۸",
    poem:
      "پیش از آن‌که دو دست به یکدیگر سپرده شوند،\n" +
      "دست‌هایِ مادر و پدر، عمری چراغِ این راه بودند؛\n" +
      "در پناهِ شمع و لبخندِ آشنایانِ جان،\n" +
      "دعایِ خیرِ خانه را بر شانهٔ آن دو نشاندند.",
  },
  {
    index: 3,
    numeral: "۰۴",
    orderWord: "پردهٔ چهارم",
    shortLabel: "پیمانِ شمع",
    title: "پیمان در آتشِ شمع",
    timeRange: "۱۸:۲۵ تا ۱۸:۳۶",
    poem:
      "میانِ شعله‌هایِ لرزان، نامِ یکدیگر را صدا زدند،\n" +
      "به حکمِ عشق، حلقه بر انگشتِ وفا زدند؛\n" +
      "قلم بر صفحهٔ پیمان چرخید و بوسه‌ای در نورِ شمع نشست،\n" +
      "دو جانِ منتظر، سرانجام، گره به بختِ هم زدند.",
  },
  {
    index: 4,
    numeral: "۰۵",
    orderWord: "پردهٔ پنجم",
    shortLabel: "رقص و جام",
    title: "رقص، جام و شراره",
    timeRange: "۱۸:۳۹ تا ۲۲:۴۴",
    poem:
      "ساز برخاست و دیوارهایِ خانه از خنده لرزید،\n" +
      "جام‌ها به هم خورد و شامپاین در شبِ شهر بارید؛\n" +
      "میانِ دود و نورِ گرم و رقصِ چاقو بر گردِ کیکِ سپید،\n" +
      "هر چرخشِ دامن، شعله‌ای تازه در جانِ این شب دمید.",
  },
  {
    index: 5,
    numeral: "۰۶",
    orderWord: "پردهٔ ششم",
    shortLabel: "همراهان",
    title: "یادگارِ همراهان",
    timeRange: "۲۲:۵۹ تا ۲۳:۱۶",
    poem:
      "چون هیاهو آرام گرفت و شب به نیمه نشست،\n" +
      "یاران و خانواده‌ها، حلقه زدند دست در دست؛\n" +
      "در پرتوِ شمع‌هایِ نیمه‌سوخته، چهره‌به‌چهره ماندگار شدند،\n" +
      "تا این شبِ بی‌تکرار، در حافظهٔ سال‌ها نرود از دست.",
  },
  {
    index: 6,
    numeral: "۰۷",
    orderWord: "پردهٔ هفتم",
    shortLabel: "پس از نیمه‌شب",
    title: "پس از نیمه‌شب",
    timeRange: "۲۳:۳۱ تا ۲۳:۴۸",
    poem:
      "و آن‌گاه که همه رفتند و خانه در سکوتِ مخملی فرو رفت،\n" +
      "تنها دو سایه ماندند و شعله‌هایی که آهسته می‌سوختند؛\n" +
      "نفس به نفس، دست در دست، میانِ تاریکی و زرِ شمع،\n" +
      "شب به نامِ فرشید و افروز، تا سپیده بیدار ماند.",
  },
];

export const SPREADS: readonly AlbumSpread[] = [
  // 00 — Flyleaf Prelude
  {
    id: "prelude",
    kind: "prelude",
    chapterIndex: 0,
    kicker: "دفترِ شبِ وصال · بیست‌ویکمِ نوامبر",
    heading: "به نامِ شمع و تاریکی",
    poem:
      "در شبی که نورِ شمع، جامهٔ تاریکی را زرین کرد،\n" +
      "و مخملِ سرخ، آغوش برایِ پیمان گشود؛\n" +
      "این دفتر، روایتِ نفس‌به‌نفسِ آن شب است—\n" +
      "از نخستین شعله تا آخرین نگاهِ پس از نیمه‌شب.",
    plate: frame(
      "extra-edit-0",
      "پرترهٔ شمع‌روشنِ فرشید و افروز در دلِ شب",
      "فرشید و افروز · در پرتوِ شمع",
    ),
  },

  // ── CHAPTER 1: Setup & Details ──
  {
    id: "ch1-open",
    kind: "chapter",
    chapterIndex: 0,
    plate: frame(
      "600",
      "سفرهٔ مخملِ سرخ، شمعدان‌های برنجی و شمع‌های افروخته پیش از آغاز مراسم",
      "نخستین شعله‌ها بر مخملِ سرخ",
    ),
  },
  {
    id: "ch1-details-1",
    kind: "diptych",
    chapterIndex: 0,
    right: frame(
      "599",
      "چیدمانِ گل‌های سرخ و شمع‌های روشن از نمای بالا",
      "خوشهٔ آتش در میانِ گلِ سرخ",
    ),
    left: frame(
      "597",
      "جام‌های بلورینِ انار و میوه‌های پاییزی روی میز جشن",
      "انار و جام در سکوتِ پیش از جشن",
    ),
  },
  {
    id: "ch1-rings-trio",
    kind: "trio",
    chapterIndex: 0,
    anchor: frame(
      "598",
      "قابِ طلاییِ حلقه‌ها بر بسترِ مخملِ سرخ در میانِ درخششِ شمع‌ها",
      "دو حلقه در انتظارِ دو دست",
    ),
    top: frame(
      "595",
      "میزِ شمع‌روشن و حلقه‌های پیمان در نورِ گرم",
      "نورِ شمع بر حریرِ سرخ",
    ),
    bottom: frame(
      "594",
      "نمای نزدیکِ دو حلقهٔ ازدواج در قابِ زرین",
      "عهدِ زرینِ دو دل",
    ),
  },

  // ── CHAPTER 2: Getting Ready & Quiet Before ──
  {
    id: "ch2-open",
    kind: "chapter",
    chapterIndex: 1,
    plate: frame(
      "555",
      "پرترهٔ سیاه‌وسفیدِ فرشید در حال بستنِ دکمهٔ سرآستین پیش از مراسم",
      "آرامشِ پیش از دیدار",
    ),
  },
  {
    id: "ch2-prep-1",
    kind: "diptych",
    chapterIndex: 1,
    right: frame(
      "586",
      "فرشید در حال مرتب کردنِ کراواتِ همراهش کنار پنجره",
      "دست‌هایِ مهربان در تدارکِ شب",
    ),
    left: frame(
      "585",
      "لحظهٔ آماده شدن در کنارِ لبخندِ افروز",
      "لبخندی در آستانهٔ نور",
    ),
  },
  {
    id: "ch2-stairs",
    kind: "mixed",
    chapterIndex: 1,
    right: frame(
      "546",
      "افروز در آستانهٔ در با لباسِ سپیدِ عروسی زیر نورِ گرم",
      "سپیدیِ پیراهن در قابِ تاریک",
    ),
    left: frame(
      "547",
      "نمای بالا از افروز و فرشید که بر پله‌ها دست در دستِ هم می‌گذارند",
      "دو دست بر پله‌هایِ انتظار",
    ),
    couplet: "دامنِ سپیدِ تو بر پله‌ها نشست / و دستِ من به گرمیِ دستِ تو پیوست",
  },
  {
    id: "ch2-gazes",
    kind: "staggered",
    chapterIndex: 1,
    right: frame(
      "581",
      "نگاهِ گرم و عاشقانهٔ افروز به فرشید در نورِ ملایم",
      "نگاهی که تمامِ حرف‌ها را گفت",
    ),
    left: frame(
      "579",
      "پرترهٔ سیاه‌وسفیدِ لبخندِ فرشید و افروز پیش از مراسم",
      "خنده‌ای بی‌صدا در سیاه‌وسفید",
    ),
  },
  {
    id: "ch2-garden",
    kind: "diptych",
    chapterIndex: 1,
    right: frame(
      "550",
      "فرشید و افروز در قابِ برگ‌های سبز و باران‌خوردهٔ بیرون",
      "پشتِ شاخه‌هایِ باران‌خورده",
    ),
    left: frame(
      "549",
      "بوسهٔ آرامِ فرشید و افروز میانِ برگ‌های سبز",
      "بوسه‌ای پنهان پیش از هیاهو",
    ),
  },
  {
    id: "ch2-bw-grain",
    kind: "diptych",
    chapterIndex: 1,
    right: frame(
      "525",
      "نمای سیاه‌وسفیدِ آماده کردنِ نوشیدنی در نورِ کم",
      "ضرب‌آهنگِ جام‌ها پیش از آغاز",
    ),
    left: frame(
      "524",
      "جزئیاتِ سیاه‌وسفیدِ تورِ دامن و کفشِ سپیدِ عروس روی فرشِ ایرانی",
      "تورِ سپید بر نقشِ فرشِ ایرانی",
    ),
  },

  // ── CHAPTER 3: Bride & Groom with Mother & Father ──
  {
    id: "ch3-open",
    kind: "chapter",
    chapterIndex: 2,
    plate: frame(
      "563",
      "فرشید و افروز در کنارِ مادر و پدر پشتِ سفرهٔ شمع‌روشن",
      "سایهٔ مهرِ خانواده بر سرِ عهد",
    ),
  },
  {
    id: "ch3-parents-1",
    kind: "diptych",
    chapterIndex: 2,
    right: frame(
      "562",
      "افروز در کنارِ پدر پشتِ شعله‌هایِ بلندِ شمع",
      "دستِ پدر، تکیه‌گاهِ سال‌ها",
    ),
    left: frame(
      "560",
      "افروز در آغوشِ مادر در نورِ طلاییِ شمع‌ها",
      "مهرِ مادر در روشنایِ شمع",
    ),
  },
  {
    id: "ch3-parents-2",
    kind: "mixed",
    chapterIndex: 2,
    right: frame(
      "561",
      "فرشید در کنارِ مادر میانِ درخششِ شمع‌های افروخته",
      "لبخندِ مادر کنارِ داماد",
    ),
    left: frame(
      "587",
      "فرشید در کنارِ پدر و برادر پیش از آغاز مراسم",
      "پدر، برادر و گرمایِ ریشه‌ها",
    ),
    couplet: "خانه از مهرِ شما روشن بود / پیش از آن‌که شمعِ این شب افروخته شود",
  },
  {
    id: "ch3-parents-3",
    kind: "staggered",
    chapterIndex: 2,
    right: frame(
      "575",
      "آغوش و خندهٔ گرمِ پدر و مادر در کنارِ شمع‌های روشن",
      "عشقی که سال‌هاست هنوز می‌خندد",
    ),
    left: frame(
      "557",
      "فرشید و افروز در کنارِ والدین کنارِ سفرهٔ عقد",
      "دعایِ خیرِ خانه در قابِ شب",
    ),
  },

  // ── CHAPTER 4: Ring & Vow Exchange ──
  {
    id: "ch4-open",
    kind: "chapter",
    chapterIndex: 3,
    plate: frame(
      "512",
      "فرشید و افروز کنارِ سفرهٔ عقد و شمع‌های افروخته در آغازِ مراسم پیمان",
      "ایستاده در آستانهٔ پیمان",
    ),
  },
  {
    id: "ch4-vows-rings",
    kind: "staggered",
    chapterIndex: 3,
    right: frame(
      "507",
      "دست در دست و چشم در چشم هنگامِ خواندنِ پیمان در نورِ شمع",
      "سوگندِ عشق در چشمِ یکدیگر",
    ),
    left: frame(
      "499",
      "رد و بدل کردنِ حلقهٔ ازدواج در میانِ شعله‌هایِ شمع",
      "حلقهٔ وفا بر انگشتِ یار",
    ),
  },
  {
    id: "ch4-kiss-hero",
    kind: "feature-verse",
    chapterIndex: 3,
    kicker: "لحظهٔ وصال",
    couplet:
      "در پناهِ شمع و گل، بوسه‌ای آرام نشست،\n" +
      "هر چه تردیدِ جهان بود، در آن لحظه شکست.",
    plate: frame(
      "495",
      "بوسهٔ فرشید و افروز میانِ شمع‌ها و گل‌هایِ سرخِ سفرهٔ عقد",
      "بوسهٔ پیمان در آتشِ شمع",
    ),
  },
  {
    id: "ch4-signing",
    kind: "staggered",
    chapterIndex: 3,
    right: frame(
      "491",
      "افروز در حالِ امضایِ سندِ ازدواج در نورِ گرمِ شمع‌ها",
      "امضایِ عروس بر دفترِ بخت",
    ),
    left: frame(
      "490",
      "فرشید در حالِ امضا در حالی که افروز با لبخند به او می‌نگرد",
      "امضایِ داماد زیر نگاهِ لبخند",
    ),
  },
  {
    id: "ch4-witness",
    kind: "staggered",
    chapterIndex: 3,
    right: frame(
      "487",
      "امضایِ شاهدِ مراسم کنارِ سفرهٔ شمع‌روشن",
      "گواهانِ یک شبِ ماندگار",
    ),
    left: frame(
      "478",
      "افروز و فرشید کنارِ شمع‌های افروخته پس از پایانِ عقد",
      "نورِ تازه بر سفرهٔ پیمان",
    ),
  },

  // ── CHAPTER 5: Dance Floor, Champagne, Noir & Cake ──
  {
    id: "ch5-open",
    kind: "chapter",
    chapterIndex: 4,
    plate: frame(
      "474",
      "رقصِ نخستِ فرشید و افروز با دست‌های گشوده به سویِ هم",
      "نخستین گامِ رقص پس از پیمان",
    ),
  },
  {
    id: "ch5-dance-circle",
    kind: "mixed",
    chapterIndex: 4,
    right: frame(
      "458",
      "پرترهٔ سیاه‌وسفیدِ دانه-دار از نگاهِ افروز از روی شانهٔ فرشید روی زمینِ رقص",
      "نگاهی در هیاهویِ رقص",
    ),
    left: frame(
      "468",
      "حلقهٔ شادی و رقصِ مهمانان گرداگردِ فرشید و افروز",
      "حلقهٔ یاران و گردشِ نغمه",
    ),
    couplet: "در میانِ جمع هم، چشمِ من تنها تو را می‌جست",
  },
  {
    id: "ch5-cheers",
    kind: "staggered",
    chapterIndex: 4,
    right: frame(
      "463",
      "شادی و آغوشِ گرم روی زمینِ رقص در نورِ کم",
      "خنده‌هایِ بی‌دریغِ شب",
    ),
    left: frame(
      "446",
      "به هم خوردنِ جام‌ها به سلامتیِ فرشید و افروز",
      "به سلامتیِ عشق و سال‌هایِ پیشِ رو",
    ),
  },
  {
    id: "ch5-toasts",
    kind: "staggered",
    chapterIndex: 4,
    right: frame(
      "438",
      "ریختنِ شامپاین در ردیفِ جام‌های بلورین",
      "طلایِ جام در نورِ کم",
    ),
    left: frame(
      "429",
      "مهمانان با جام‌های برافراشته به افتخارِ عروس و داماد",
      "جامِ همه به نامِ آن دو بالا رفت",
    ),
  },
  {
    id: "ch5-balcony-champagne",
    kind: "staggered",
    chapterIndex: 4,
    right: frame(
      "422",
      "فرشید و افروز در آغوشِ هم روی ایوانِ شبانه پیش از گشودنِ شامپاین",
      "آغوشِ شب بر ایوانِ شهر",
    ),
    left: frame(
      "407",
      "فورانِ شامپاین در شبِ تاریک با چراغ‌هایِ دوردستِ شهر",
      "فوارهٔ شادی در تاریکیِ شب",
    ),
  },
  {
    id: "ch5-noir-smoke",
    kind: "diptych",
    chapterIndex: 4,
    right: frame(
      "367",
      "پرترهٔ سیاه‌وسفید و دانه-دارِ فرشید در مکثی آرام با دودِ سیگار",
      "مکثی از دود و سکوت در سیاه‌وسفید",
    ),
    left: frame(
      "366",
      "پرترهٔ سینماییِ افروز هنگامِ روشن کردنِ شعله در تاریکیِ شب",
      "شعله‌ای کوچک در عمقِ تاریکی",
    ),
  },
  {
    id: "ch5-tender-dance",
    kind: "diptych",
    chapterIndex: 4,
    right: frame(
      "361",
      "آغوشِ سیاه‌وسفید و لبخندِ آرامِ افروز بر شانهٔ فرشید",
      "پناهِ آرامش بر شانهٔ تو",
    ),
    left: frame(
      "354",
      "رقصِ پرمهرِ افروز با پدر در نورِ گرمِ مهمانی",
      "رقصِ دختر و پدر زیر نورِ گرم",
    ),
  },
  {
    id: "ch5-knife-dance",
    kind: "mixed",
    chapterIndex: 4,
    right: frame(
      "338",
      "رقصِ چاقو با شادی و خنده گرداگردِ کیکِ عروسی",
      "آیینِ رقصِ چاقو و خندهٔ یاران",
    ),
    left: frame(
      "348",
      "آغوشِ صمیمانه در جشن با شعلهٔ شمع در پیش‌زمینه",
      "در پناهِ شعله و آغوش",
    ),
    couplet: "هر خنده، شمعی دیگر در این خانه افروخت",
  },
  {
    id: "ch5-cake",
    kind: "diptych",
    chapterIndex: 4,
    right: frame(
      "335",
      "فرشید و افروز هنگامِ بریدنِ کیکِ عروسی با روبان‌های مخملِ سرخ",
      "شیرینیِ آغاز در دو دست",
    ),
    left: frame(
      "331",
      "کیکِ سپیدِ عروسی با روبان‌های سرخ روی میز چوبی و فرشِ ایرانی",
      "سپید و سرخ بر نقشِ قالی",
    ),
  },

  // ── CHAPTER 6: End-of-Night Family Portraits ──
  {
    id: "ch6-open",
    kind: "chapter",
    chapterIndex: 5,
    plate: frame(
      "325",
      "عکسِ یادگاریِ همهٔ مهمانان و خانواده‌ها گرداگردِ فرشید و افروز",
      "تمامِ آنان که شاهدِ این شب بودند",
    ),
  },
  {
    id: "ch6-family-1",
    kind: "diptych",
    chapterIndex: 5,
    right: frame(
      "324",
      "پرترهٔ خانوادگی در نورِ گرمِ شمع‌های پایانِ شب",
      "چهره‌هایِ آشنا در قابِ زرین",
    ),
    left: frame(
      "323",
      "پرترهٔ کلاسیک در کنارِ میزِ سرخ و شمع‌های افروخته",
      "ایستاده کنارِ آخرین شعله‌ها",
    ),
  },
  {
    id: "ch6-family-2",
    kind: "diptych",
    chapterIndex: 5,
    right: frame(
      "322",
      "یادگاریِ خانواده در سایه‌روشنِ شمع‌ها",
      "گرمایِ جمع در سکوتِ شب",
    ),
    left: frame(
      "321",
      "پرترهٔ دو نفره در نورِ ملایمِ شمع کنارِ سفرهٔ سرخ",
      "تاریکی و زر، همراهِ مهر",
    ),
  },
  {
    id: "ch6-family-3",
    kind: "diptych",
    chapterIndex: 5,
    right: frame(
      "320",
      "پرترهٔ خانوادگی در قابِ تاریک و گرمِ شمع",
      "یادگاری در روشنایِ آرام",
    ),
    left: frame(
      "319",
      "پدر و مادر در پرتره‌ای نقاشی‌گونه کنارِ شمع‌های روشن",
      "ستون‌هایِ خانه در نورِ شمع",
    ),
  },
  {
    id: "ch6-family-4",
    kind: "diptych",
    chapterIndex: 5,
    right: frame(
      "318",
      "آغوشِ گرمِ پدر و مادر کنارِ شمعدان‌های روشن در پایانِ شب",
      "آغوشی که هنوز بویِ جوانی دارد",
    ),
    left: frame(
      "316",
      "پرترهٔ شبانه کنارِ سفرهٔ مخملِ سرخ",
      "آخرین یادگارِ همراهان",
    ),
  },

  // ── CHAPTER 7: Dark Romance After Midnight ──
  {
    id: "ch7-open",
    kind: "chapter",
    chapterIndex: 6,
    plate: frame(
      "315",
      "فرشید و افروز نشسته بر زمینِ تاریک کنارِ خوشهٔ شمع‌های روشن",
      "وقتی شب تنها برایِ آن دو ماند",
    ),
  },
  {
    id: "ch7-midnight-1",
    kind: "mixed",
    chapterIndex: 6,
    right: frame(
      "311",
      "فرشید با کراواتِ گشوده خم‌شده به سویِ افروز در نورِ کهربایی",
      "پس از نیمه‌شب، بی‌هیاهو",
    ),
    left: frame(
      "314",
      "فرشید و افروز نشسته کنارِ پنجره با انعکاسِ شمع‌ها در شیشهٔ تاریک",
      "دو سایه و انعکاسِ شمع در آینهٔ شب",
    ),
    couplet: "تاریکی را با ما کاری نیست / تا نگاهِ تو چراغِ این خانه است",
  },
  {
    id: "ch7-midnight-2",
    kind: "staggered",
    chapterIndex: 6,
    right: frame(
      "309",
      "فرشید و افروز پشتِ شعله‌هایِ بلندِ شمع در سکوتِ نیمه‌شب",
      "شعله‌ها میانِ دو دل می‌لرزند",
    ),
    left: frame(
      "310",
      "نگاهِ نزدیکِ فرشید و افروز در سایه‌روشنِ کهربایی",
      "گفت‌وگویِ بی‌کلامِ دو نگاه",
    ),
  },
  {
    id: "ch7-kiss-midnight",
    kind: "feature-verse",
    chapterIndex: 6,
    kicker: "رازِ نیمه‌شب",
    couplet:
      "نفس به نفس، زیرِ نورِ لرزانِ شمع،\n" +
      "جهان به خواب رفت و عشق بیدار ماند.",
    plate: frame(
      "308",
      "نمای نزدیک و عاشقانهٔ فرشید و افروز در آستانهٔ بوسه زیر نورِ شمع",
      "در آستانهٔ بوسه و تاریکی",
    ),
  },
  {
    id: "ch7-hands-velvet",
    kind: "mixed",
    chapterIndex: 6,
    right: frame(
      "305",
      "پرترهٔ شمع‌روشنِ افروز و فرشید با نگاهی عمیق در تاریکی",
      "نگاهی از جنسِ مخمل و نور",
    ),
    left: frame(
      "307",
      "دست‌هایِ حلقه‌به‌دستِ فرشید و افروز بر مخملِ سرخ کنارِ شمعدانِ برنجی",
      "دو دست و دو حلقه بر مخملِ سرخ",
    ),
    couplet: "دستِ تو در دستِ من، خلاصهٔ تمامِ این شب است",
  },
  {
    id: "ch7-climax-portraits",
    kind: "diptych",
    chapterIndex: 6,
    right: frame(
      "306",
      "افروز تکیه‌داده به فرشید در پرتوِ گرمِ شمعِ نیمه‌شب",
      "آرامشِ تکیه بر شانه‌ای آشنا",
    ),
    left: frame(
      "extra-edit-0",
      "پرترهٔ نهاییِ فرشید و افروز در نورِ طلاییِ شمع و بافتِ فیلم",
      "جاودانه در نورِ شمع",
    ),
  },
  {
    id: "ch7-colophon",
    kind: "colophon",
    chapterIndex: 6,
    plate: frame(
      "301",
      "آخرین پرترهٔ تمام‌قدِ فرشید و افروز کنارِ سفرهٔ شمع‌روشن",
      "آخرین قابِ یک شبِ بی‌تکرار",
    ),
    poem:
      "شمع‌ها تا آخرین قطره سوختند،\n" +
      "اما نوری که از نگاهِ آن دو برخاست،\n" +
      "هنوز در تاریکیِ این قاب‌ها روشن است.",
  },
];

export function firstSpreadIndexForChapter(chapterIndex: number): number {
  const idx = SPREADS.findIndex(
    (s) => s.kind === "chapter" && s.chapterIndex === chapterIndex,
  );
  return idx >= 0 ? idx : 0;
}
