// Real studio photographs, optimized in three sizes under a dedicated R2 prefix.
export const CHRISTMAS_PHOTO_BASE = "https://cdn.armanarai.ca/christmas/2026/real-sessions-dec10";
export const CHRISTMAS_PHOTOS = [
  { name: "snowman-portrait", width: 5465, height: 5636, alt: "A child in a Santa hat discovering a soft Christmas feather" },
  { name: "santa-letter", width: 6349, height: 9415, alt: "Two sisters posting a letter for Santa beside a sparkling Christmas snowman" },
  { name: "baby-santa-hat", width: 3557, height: 4800, alt: "A baby in a Santa hat surrounded by Christmas snow and presents" },
  { name: "santa-and-baby", width: 3712, height: 4269, alt: "Santa and a baby discovering a golden Christmas bell" },
  { name: "christmas-wonder", width: 5056, height: 3177, alt: "A baby gazing at Santa beside the glowing Christmas tree" },
  { name: "snowy-presents", width: 3712, height: 4258, alt: "A child in a festive plaid shawl sitting among snowy Christmas presents" },
  { name: "family-christmas", width: 5056, height: 3361, alt: "A family gathered around a plush reindeer in the Christmas studio" },
] as const;
export function christmasPhoto(index: number) {
  const p = CHRISTMAS_PHOTOS[index];
  return { src: `${CHRISTMAS_PHOTO_BASE}/${p.name}-1000.webp`, srcSet: [640, 1000, 1600].map(w => `${CHRISTMAS_PHOTO_BASE}/${p.name}-${w}.webp ${w}w`).join(", "), alt: p.alt, width: p.width, height: p.height };
}
