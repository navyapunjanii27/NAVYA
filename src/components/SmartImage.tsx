import React, { useState } from 'react';
import { Sprout } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#233653] via-[#1C2D47] to-[#2E4263] text-[#E9E4DF] p-6 text-center ${className}`}
      >
        <Sprout className="w-7 h-7 text-[#D6A078] mb-2.5" aria-hidden="true" />
        <span className="font-display text-sm font-medium tracking-wide text-[#E9E4DF]/90 max-w-xs">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
