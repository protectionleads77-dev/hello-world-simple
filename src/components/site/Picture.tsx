import type { ImgHTMLAttributes } from "react";

// Structure produced by vite-imagetools `?as=picture`
export type PictureData = {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
};

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  data: PictureData;
  alt: string;
  sizes?: string;
};

/**
 * Responsive <picture> with WebP + JPEG fallback, correct width/height (no CLS),
 * and native lazy loading unless explicitly overridden.
 */
export function Picture({ data, alt, sizes = "(max-width: 768px) 100vw, 50vw", loading = "lazy", decoding = "async", className, ...rest }: Props) {
  return (
    <picture>
      {Object.entries(data.sources).map(([type, srcSet]) => (
        <source key={type} type={`image/${type}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={data.img.src}
        width={data.img.w}
        height={data.img.h}
        alt={alt}
        loading={loading}
        decoding={decoding}
        className={className}
        {...rest}
      />
    </picture>
  );
}
