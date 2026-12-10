import { forwardRef, ImgHTMLAttributes, useCallback, useEffect, useRef, useState } from "react";

interface ResponsiveImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Fallback src (1x / default) imported from Vite. */
  src: string;
  /** Optional 400px-wide source. */
  srcSmall?: string;
  /** Optional full-size source, conservatively advertised as 800px. */
  srcLarge?: string;
  /** Approximate display width in CSS pixels. */
  displayWidth?: number;
  alt: string;
}

export const ResponsiveImage = forwardRef<HTMLImageElement, ResponsiveImageProps>(
  ({ src, srcSmall, srcLarge, displayWidth, alt, loading, fetchPriority, onLoad, ...props }, ref) => {
    const imageRef = useRef<HTMLImageElement | null>(null);
    const [slotWidth, setSlotWidth] = useState(displayWidth);
    const measure = useCallback(() => {
      const image = imageRef.current;
      if (!image) return;
      const { width, height } = image.getBoundingClientRect();
      const ratio = image.naturalHeight ? image.naturalWidth / image.naturalHeight : 1;
      const coverWidth = getComputedStyle(image).objectFit === "cover" ? height * ratio : 0;
      if (width > 0) setSlotWidth(Math.ceil(Math.max(width, coverWidth)));
    }, []);

    useEffect(() => {
      const image = imageRef.current;
      if (!image) return;
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(image);
      return () => observer.disconnect();
    }, [measure, src]);

    const srcSet =
      srcSmall && srcLarge
        ? `${srcSmall} 400w, ${srcLarge} 800w`
        : srcLarge && srcLarge !== src
          ? `${src} 400w, ${srcLarge} 800w`
          : undefined;

    const sizes = slotWidth ? `${slotWidth}px` : "100vw";

    return (
      <img
        ref={(image) => {
          imageRef.current = image;
          if (typeof ref === "function") ref(image);
          else if (ref) ref.current = image;
        }}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        onLoad={(event) => {
          measure();
          onLoad?.(event);
        }}
        {...props}
      />
    );
  }
);

ResponsiveImage.displayName = "ResponsiveImage";

