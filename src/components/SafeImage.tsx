import React, { useState } from 'react';
import { RoyalCrownEmblem } from './RoyalMotifs';

interface SafeImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1611] via-[#120F0B] to-[#231C12] text-[#E4C275] p-6 text-center"
      >
        <RoyalCrownEmblem className="w-9 h-9 mb-2.5 text-[#C99A3E]/80" />
        <p className="font-display text-lg font-semibold tracking-wide text-[#FAF6EE]">
          {title || alt}
        </p>
        <p className="text-xs text-[#C99A3E]/80 mt-1">Darbari Decoration · Indore</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
