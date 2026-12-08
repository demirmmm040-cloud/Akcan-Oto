import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#161920] via-[#111318] to-[#0E1014] text-neutral-300 p-6 text-center ${className}`}
      >
        <Wrench className="w-8 h-8 text-[#9E1B1B] mb-3" aria-hidden="true" />
        <p className="font-display text-sm font-semibold text-white">
          {fallbackTitle || 'AKCAN OTO TAMİR'}
        </p>
        <p className="text-xs text-neutral-400 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
