import { useEffect, useState } from 'react';
import { Car } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

function deployedImageUrl(src: string): string {
  const cleanSrc = src.split(/[?#]/)[0];
  const filenameMatch = cleanSrc.match(/([^/]+\.(?:jpe?g|png|webp|avif|svg))$/i);
  if (filenameMatch && (cleanSrc.startsWith('/src/assets/') || cleanSrc.includes('/src/assets/'))) {
    return `/images/${filenameMatch[1]}`;
  }
  return src;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = deployedImageUrl(src);

  useEffect(() => {
    setFailed(false);
  }, [resolvedSrc]);

  if (failed || !resolvedSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C2026] via-[#262C35] to-[#121417] text-[#9AA3AE] p-6 text-center ${className}`}
      >
        <Car className="w-8 h-8 mb-2 opacity-70" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide text-white/80">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
