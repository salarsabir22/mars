"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { unsplashUrl, type PhotoSource } from "@/config/photos";
import { cn } from "@/lib/utils";

type Props = {
  photo: PhotoSource;
  /** The rendered width at each breakpoint, so the browser picks a small file. */
  sizes: string;
  preload?: boolean;
  className?: string;
  /** Decorative photos carry an empty alt so screen readers skip them. */
  decorative?: boolean;
};

/**
 * A full-cover photograph from the Unsplash CDN. Unsplash resizes and
 * compresses on its side, so Next.js does not proxy the image.
 */
export function Photo({ photo, sizes, preload, className, decorative }: Props) {
  return (
    <Image
      src={photo.id}
      loader={({ src, width, quality }: ImageLoaderProps) =>
        unsplashUrl(src, width, quality ?? 72)
      }
      alt={decorative ? "" : photo.alt}
      fill
      sizes={sizes}
      preload={preload}
      className={cn("object-cover", className)}
    />
  );
}
