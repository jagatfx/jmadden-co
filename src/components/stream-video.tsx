import { STREAM_HOST } from "@/content/last-signal-stream";

/**
 * A Cloudflare Stream video in Stream's own player, which handles adaptive
 * bitrate, captions and fullscreen. Lazy-loaded; the poster is a frame from
 * `posterAt` seconds in.
 */
export function StreamVideo({
  id,
  title,
  posterAt = 0,
  aspect = "16 / 9",
}: {
  id: string;
  title: string;
  posterAt?: number;
  aspect?: string;
}) {
  const poster = `https://${STREAM_HOST}/${id}/thumbnails/thumbnail.jpg?time=${posterAt}s&height=720`;
  const src = `https://${STREAM_HOST}/${id}/iframe?preload=metadata&poster=${encodeURIComponent(poster)}`;
  return (
    <div className="relative w-full" style={{ aspectRatio: aspect }}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  );
}
