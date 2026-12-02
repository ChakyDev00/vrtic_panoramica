import { createImageUrlBuilder } from "@sanity/image-url";
import { projectId, dataset } from "./config";

export type SanityImage = {
  asset?: { _ref: string };
  alt?: string;
  caption?: string;
  crop?: { top: number; bottom: number; left: number; right: number };
  hotspot?: { x: number; y: number; width: number; height: number };
};

const builder = createImageUrlBuilder({ projectId, dataset });

export function imageUrl(image: SanityImage | undefined, width = 1200, height?: number): string | undefined {
  if (!image?.asset?._ref) return undefined;
  try {
    let url = builder.image(image).width(width).auto("format").quality(85);
    if (height) url = url.height(height).fit("crop");
    return url.url();
  } catch {
    return undefined;
  }
}
