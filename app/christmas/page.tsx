import type { Metadata } from "next";
import ChristmasExperience from "@/components/christmas/ChristmasExperience";
export const metadata: Metadata = {
  referrer: "no-referrer",
  title: "Christmas Family & Santa Photography in North Vancouver · 2026",
  description: "Christmas photos with Santa for families with kids in North Vancouver. $150 plus GST ($157.50 total), 60 minutes, three Christmas sets and at least 10 edited digital photos. Only 25 family sessions, December 1–14, 2026. Reserve with a $50 deposit; Arman personally arranges your appointment. Optional printed albums available.",
  alternates: { canonical: "/christmas" },
  openGraph: { title: "Christmas photos with Santa · North Vancouver | Arman Arai", description: "For families with kids. 60 minutes, three Christmas sets and at least 10 edited digital photos. $150 + GST ($157.50 total). Only 25 family sessions, December 1–14. Reserve with $50; schedule personally with Arman.", url: "/christmas", images: [{ url: "https://cdn.armanarai.ca/christmas/2026/real-sessions-dec10/family-christmas-1600.webp", width: 1600, height: 1064, alt: "A family gathered around a plush reindeer in the Christmas studio" }] },
};
export default function ChristmasPage() { return <ChristmasExperience simple />; }
