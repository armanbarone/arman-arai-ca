import type { Metadata } from "next";
import Album from "./Album";

export const metadata: Metadata = {
  title: "فرشید و افروز | آلبوم یک شبِ شمع‌روشن",
  description: "روایت تصویریِ شبِ فرشید و افروز؛ از نخستین شمع تا آخرین نگاه.",
  alternates: { canonical: "/galleries/farshid-afrouz" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "فرشید و افروز | Arman Arai",
    description: "شبی با نورِ شمع، پیمان، رقص و عشق.",
    images: [{ url: "/albums/farshid-afrouz/301.webp", width: 1329, height: 2000 }],
  },
};

export default function FarshidAfrouzPage() {
  return <Album />;
}
