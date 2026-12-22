import { useEffect, useRef, useState } from 'react';

interface ShimmerImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  containerClassName?: string;
  shimmerTone?: 'light' | 'dark';
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
}

export function ShimmerImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  className = '',
  containerClassName = '',
  shimmerTone = 'light',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  referrerPolicy,
}: ShimmerImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const skeletonBg =
    shimmerTone === 'dark'
      ? 'skeleton-shimmer-dark bg-[#0F3559]'
      : 'skeleton-shimmer-light bg-[#E3ECF5]';

  return (
    <div className={`relative h-full w-full overflow-hidden ${containerClassName}`}>
      {!loaded && !failed && (
        <div
          className={`pointer-events-none absolute inset-0 ${skeletonBg}`}
          aria-hidden="true"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        referrerPolicy={referrerPolicy}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full transition-opacity duration-500 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
