import type { Metadata } from "next";
import { Amiri, Gulzar, Vazirmatn } from "next/font/google";
import WeddingBook from "./WeddingBook";
import { COVER_PHOTO } from "./album-data";
import { r2OriginalUrl } from "./photos";

const gulzar = Gulzar({
  subsets: ["arabic"],
  weight: ["400"],
  variable: "--font-fa-display",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-fa-poem",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["300", "400", "500"],
  variable: "--font-fa-ui",
  display: "swap",
});

const ogImageUrl = `https://cdn.armanarai.ca/cdn-cgi/image/format=auto,quality=86,width=1200,fit=scale-down/galleries/farshid-afrouz/originals/${encodeURIComponent(COVER_PHOTO.photo.file)}`;

export const metadata: Metadata = {
  title: "فرشید و افروز | آلبومِ شبِ شمع‌روشن",
  description:
    "روایتِ شاعرانه و تصویریِ شبِ عروسیِ فرشید و افروز در نورِ شمع؛ از نخستین شعله تا آخرین نگاهِ پس از نیمه‌شب.",
  alternates: { canonical: "/galleries/farshid-afrouz" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "فرشید و افروز | آلبومِ شبِ شمع‌روشن",
    description:
      "روایتِ شاعرانه و تصویریِ شبِ عروسیِ فرشید و افروز در نورِ شمع.",
    images: [
      {
        url: ogImageUrl || r2OriginalUrl(COVER_PHOTO.photo.file),
        width: 1200,
        height: 1808,
        alt: COVER_PHOTO.alt,
      },
    ],
  },
};

export default function FarshidAfrouzPage() {
  return (
    <div className={`${gulzar.variable} ${amiri.variable} ${vazirmatn.variable}`}>
      <WeddingBook />
    </div>
  );
}
