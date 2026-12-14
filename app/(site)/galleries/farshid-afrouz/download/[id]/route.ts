import { chapters } from "../../album-data";

const allowed = new Set(chapters.flatMap((chapter) => chapter.photos.map((photo) => photo.id)));

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const number = Number(id);
  if (!Number.isInteger(number) || !allowed.has(number)) {
    return new Response("Not found", { status: 404 });
  }

  // This is the original JPEG object, with no /cdn-cgi/image/ transform.
  const source = `https://cdn.armanarai.ca/galleries/farshid-afrouz/originals/Wedding%20Pic-${number}.jpg`;
  const upstream = await fetch(source, { cache: "force-cache" });
  if (!upstream.ok || !upstream.body) {
    return new Response("Original image unavailable", { status: 502 });
  }

  return new Response(upstream.body, {
    headers: {
      "Content-Type": "image/jpeg",
      "Content-Disposition": `attachment; filename="Farshid-Afrouz-${number}.jpg"`,
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
