import { EDMONTON_SIMPLE_GALLERY } from "./gallery";
import { pricingMarket } from "@/lib/ads/pricing-request";
import SimpleWeddingLanding, { simpleWeddingMetadata } from "../vancouver-simple/SimpleWeddingLanding";

const city = "Edmonton";
const path = "/wedding-photography/edmonton-simple";
const market = pricingMarket("edmonton")!;

export const metadata = simpleWeddingMetadata(city, path);

export default function EdmontonSimplePage() {
  return <SimpleWeddingLanding city={city} market={market} path={path} photos={EDMONTON_SIMPLE_GALLERY} />;
}
