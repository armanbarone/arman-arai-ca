import type { Metadata } from "next";
import ChristmasExperience from "@/components/christmas/ChristmasExperience";
export const metadata: Metadata = {
  title: "Christmas with Santa · North Vancouver · Design preview",
  description: "Christmas session design preview. North Vancouver family and Santa photography, November 9–December 20. Mon–Fri 9–5, Saturday 10–4, Sunday noon–3. Sample bookings only.",
  robots: { index: false, follow: false }, alternates: { canonical: "/christmas" },
  openGraph: { title: "Christmas with Santa · North Vancouver", description: "$150 with Santa included, plus $7.50 GST ($157.50 total). Private design preview.", images: [{ url: "https://cdn.armanarai.ca/christmas/2026/real-sessions-dec10/family-christmas-1600.webp", alt: "A family together beside a snowy forest window" }] },
};
export default function ChristmasPreviewPage() { return <ChristmasExperience preview simple />; }
