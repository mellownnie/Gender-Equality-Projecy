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
        className={`${aspectClass} w-full rounded-2xl bg-gradient-to-br from-[#FFF4D6] via-[#CBB8F5]/40 to-[#FF9F91]/35 dark:from-[#2B243D] dark:to-[#1F1A2C] border border-[#25212E]/15 dark:border-white/15 flex items-center justify-center p-6 ${className}`}
      >
        <svg viewBox="0 0 120 90" className="w-28 h-20 opacity-85" fill="none" aria-hidden="true">
          <circle cx="42" cy="45" r="24" fill="#6C4AB6" fillOpacity="0.85" />
          <circle cx="78" cy="45" r="24" fill="#FF9F91" fillOpacity="0.85" />
          <rect x="34" y="62" width="52" height="8" rx="4" fill="#25212E" />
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
      className={`${aspectClass} w-full object-cover rounded-2xl border border-[#25212E]/15 dark:border-white/15 ${className}`}
    />
  );
}
