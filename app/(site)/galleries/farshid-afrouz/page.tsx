import type { Metadata } from "next";
import Book from "./Book";

export const metadata: Metadata = {
  title: "فرشید و افروز | آلبوم یک شبِ شمع‌روشن",
  description: "روایت تصویریِ شبِ فرشید و افروز؛ از نخستین شمع تا آخرین نگاه.",
  alternates: { canonical: "/galleries/farshid-afrouz" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "فرشید و افروز | Arman Arai",
    description: "شبی با نورِ شمع، پیمان، رقص و عشق.",
    images: [{ url: "https://cdn.armanarai.ca/galleries/farshid-afrouz/originals/Wedding%20Pic-301.jpg", width: 1361, height: 2048 }],
  },
};

export default function FarshidAfrouzPage() {
  return <Book />;
}
