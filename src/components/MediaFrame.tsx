import {useState} from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  fit?: 'cover' | 'contain';
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function MediaFrame({
  src,
  alt,
  fit = 'cover',
  className = '',
  fallbackTitle = 'PaKNetFiX',
  fallbackSubtitle = 'Business Growth Systems',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#064E3B] text-[#F8F7F4] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-mono text-xs tracking-wider text-[#F59E0B] uppercase">
          {fallbackTitle}
        </span>
        <span className="mt-1 text-sm font-medium text-white/85">
          {fallbackSubtitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={`${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
    />
  );
}
