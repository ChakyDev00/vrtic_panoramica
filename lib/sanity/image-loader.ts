import type { ImageLoaderProps } from "next/image";

export function sanityImageLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);
  const originalWidth = Number(url.searchParams.get("w"));
  const originalHeight = Number(url.searchParams.get("h"));
  url.searchParams.set("w", String(width));
  if (originalWidth > 0 && originalHeight > 0) url.searchParams.set("h", String(Math.round(width * originalHeight / originalWidth)));
  url.searchParams.set("auto", "format");
  url.searchParams.set("q", String(quality || 85));
  return url.href;
}
