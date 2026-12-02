import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${aspectClass} w-full rounded-2xl bg-gradient-to-br from-[#F5EEDC] via-[#B9A5E8]/30 to-[#E98B78]/25 border border-[#6650A4]/15 flex items-center justify-center p-6 ${className}`}
      >
        <svg viewBox="0 0 120 90" className="w-28 h-20 opacity-80" fill="none" aria-hidden="true">
          <circle cx="42" cy="45" r="24" fill="#6650A4" fillOpacity="0.85" />
          <circle cx="78" cy="45" r="24" fill="#F2B85B" fillOpacity="0.85" />
          <rect x="34" y="62" width="52" height="8" rx="4" fill="#E98B78" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${aspectClass} w-full object-cover rounded-2xl border border-[#6650A4]/12 ${className}`}
    />
  );
}
