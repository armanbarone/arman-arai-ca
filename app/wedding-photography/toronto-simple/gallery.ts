import type { WorkPhoto } from "@/lib/ads/hub-work";

const CDN = "https://cdn.armanarai.com/Ontario";

const photo = (path: string, alt: string, width: number, height: number): WorkPhoto => ({
  src: `${CDN}/${path}`,
  alt,
  width,
  height,
});

export const TORONTO_SIMPLE_GALLERY: WorkPhoto[] = [
  photo("pec/cover/01.webp", "A couple close together in a sunlit field in Prince Edward County", 1200, 800),
  photo("muskoka/killbear-provincial-park-parry-sound/02.webp", "A wedding couple beneath a windswept pine on the Georgian Bay shore, in black and white", 1200, 675),
  photo("niagara/floral-showhouse/02.webp", "A couple leaning close amid lush greenery in the Niagara Floral Showhouse", 1200, 800),
  photo("muskoka/limberlost-forest-and-wildlife-reserve-huntsville/01.webp", "A wedding couple together at the edge of a quiet lake", 1200, 675),
  photo("niagara/ramblers-rest/01.webp", "A bride framed by a stone arch, her gown’s train spread across the floor", 1200, 800),
  photo("niagara/mother-arch-park/03.webp", "A bride with a pink bouquet walking beside the groom on a tree-lined path", 1200, 800),
  photo("niagara/ramblers-rest/04.webp", "Two brides holding bouquets beside a waterfall", 1200, 800),
  photo("muskoka/trillium-resort-and-spa-port-sydney/01.webp", "A couple walking along a garden path beside a brick lodge", 1200, 800),
];
