import {
  PHOTO_BY_SLUG,
  downloadFilename,
  r2OriginalUrl,
} from "../../photos";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const photo = PHOTO_BY_SLUG[slug];
  if (!photo) {
    return new Response("Not found", { status: 404 });
  }

  // Fetch the untouched full-resolution original JPEG straight from Cloudflare R2
  // (explicitly bypassing /cdn-cgi/image/ so guests always receive the full master file).
  const sourceUrl = r2OriginalUrl(photo.file);
  const upstream = await fetch(sourceUrl, { cache: "force-cache" });

  if (!upstream.ok || !upstream.body) {
    return new Response("Original image unavailable", { status: 502 });
  }

  const filename = downloadFilename(photo);
  const headers = new Headers({
    "Content-Type": upstream.headers.get("content-type") || "image/jpeg",
    "Content-Disposition": `attachment; filename="${filename}"`,
    "Cache-Control": "public, max-age=3600, s-maxage=86400",
    "X-Content-Type-Options": "nosniff",
  });
  const contentLength = upstream.headers.get("content-length");
  if (contentLength) {
    headers.set("Content-Length", contentLength);
  }

  return new Response(upstream.body, { headers });
}
