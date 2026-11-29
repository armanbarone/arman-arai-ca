import { pricingMarket } from "@/lib/ads/pricing-request";
import SimpleWeddingLanding, { simpleWeddingMetadata } from "../vancouver-simple/SimpleWeddingLanding";
import { TORONTO_SIMPLE_GALLERY } from "./gallery";

const city = "Toronto";
const path = "/wedding-photography/toronto-simple";
const market = pricingMarket("toronto")!;

export const metadata = simpleWeddingMetadata(city, path);

export default function TorontoSimplePage() {
  return <SimpleWeddingLanding city={city} market={market} path={path} photos={TORONTO_SIMPLE_GALLERY} />;
}
